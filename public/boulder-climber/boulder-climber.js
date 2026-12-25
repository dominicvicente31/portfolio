var Pl = Object.defineProperty;
var Dl = (i, t, e) => t in i ? Pl(i, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : i[t] = e;
var Y = (i, t, e) => Dl(i, typeof t != "symbol" ? t + "" : t, e);
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
const Lo = "170", Si = { ROTATE: 0, DOLLY: 1, PAN: 2 }, xi = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 }, Ll = 0, ra = 1, Il = 2, Fc = 1, Ul = 2, mn = 3, In = 0, Ne = 1, We = 2, Dn = 0, yi = 1, oa = 2, aa = 3, ca = 4, Nl = 5, Vn = 100, Fl = 101, Ol = 102, Bl = 103, zl = 104, Hl = 200, kl = 201, Gl = 202, Vl = 203, kr = 204, Gr = 205, Wl = 206, Xl = 207, ql = 208, Yl = 209, jl = 210, Kl = 211, $l = 212, Zl = 213, Jl = 214, Vr = 0, Wr = 1, Xr = 2, wi = 3, qr = 4, Yr = 5, jr = 6, Kr = 7, Oc = 0, Ql = 1, th = 2, Ln = 0, eh = 1, nh = 2, ih = 3, sh = 4, rh = 5, oh = 6, ah = 7, Bc = 300, Ri = 301, Ci = 302, $r = 303, Zr = 304, js = 306, Jr = 1e3, Xn = 1001, Qr = 1002, ze = 1003, ch = 1004, cs = 1005, nn = 1006, er = 1007, qn = 1008, xn = 1009, zc = 1010, Hc = 1011, es = 1012, Io = 1013, Yn = 1014, sn = 1015, is = 1016, Uo = 1017, No = 1018, Pi = 1020, kc = 35902, Gc = 1021, Vc = 1022, Ze = 1023, Wc = 1024, Xc = 1025, Ei = 1026, Di = 1027, Fo = 1028, Oo = 1029, qc = 1030, Bo = 1031, zo = 1033, Ns = 33776, Fs = 33777, Os = 33778, Bs = 33779, to = 35840, eo = 35841, no = 35842, io = 35843, so = 36196, ro = 37492, oo = 37496, ao = 37808, co = 37809, lo = 37810, ho = 37811, uo = 37812, fo = 37813, po = 37814, mo = 37815, _o = 37816, go = 37817, vo = 37818, xo = 37819, Mo = 37820, So = 37821, zs = 36492, yo = 36494, Eo = 36495, Yc = 36283, bo = 36284, To = 36285, Ao = 36286, lh = 3200, hh = 3201, jc = 0, uh = 1, Cn = "", Ge = "srgb", Ui = "srgb-linear", Ks = "linear", Qt = "srgb", ei = 7680, la = 519, dh = 512, fh = 513, ph = 514, Kc = 515, mh = 516, _h = 517, gh = 518, vh = 519, ha = 35044, wo = 35048, ua = "300 es", gn = 2e3, Vs = 2001;
class Zn {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return !1;
    const n = this._listeners;
    return n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    const s = this._listeners[t];
    if (s !== void 0) {
      const r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const s = n.slice(0);
      for (let r = 0, o = s.length; r < o; r++)
        s[r].call(this, t);
      t.target = null;
    }
  }
}
const ye = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Hs = Math.PI / 180, Ro = 180 / Math.PI;
function ss() {
  const i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (ye[i & 255] + ye[i >> 8 & 255] + ye[i >> 16 & 255] + ye[i >> 24 & 255] + "-" + ye[t & 255] + ye[t >> 8 & 255] + "-" + ye[t >> 16 & 15 | 64] + ye[t >> 24 & 255] + "-" + ye[e & 63 | 128] + ye[e >> 8 & 255] + "-" + ye[e >> 16 & 255] + ye[e >> 24 & 255] + ye[n & 255] + ye[n >> 8 & 255] + ye[n >> 16 & 255] + ye[n >> 24 & 255]).toLowerCase();
}
function we(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function xh(i, t) {
  return (i % t + t) % t;
}
function nr(i, t, e) {
  return (1 - e) * i + e * t;
}
function Hi(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function Le(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const Mh = {
  DEG2RAD: Hs
};
class It {
  constructor(t = 0, e = 0) {
    It.prototype.isVector2 = !0, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6], this.y = s[1] * e + s[4] * n + s[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(we(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    const n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, o = this.y - t.y;
    return this.x = r * n - o * s + t.x, this.y = r * s + o * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class zt {
  constructor(t, e, n, s, r, o, a, c, l) {
    zt.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, o, a, c, l);
  }
  set(t, e, n, s, r, o, a, c, l) {
    const h = this.elements;
    return h[0] = t, h[1] = s, h[2] = a, h[3] = e, h[4] = r, h[5] = c, h[6] = n, h[7] = o, h[8] = l, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[4],
      e[8],
      e[1],
      e[5],
      e[9],
      e[2],
      e[6],
      e[10]
    ), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[3], c = n[6], l = n[1], h = n[4], u = n[7], p = n[2], f = n[5], _ = n[8], v = s[0], m = s[3], d = s[6], E = s[1], S = s[4], g = s[7], R = s[2], T = s[5], w = s[8];
    return r[0] = o * v + a * E + c * R, r[3] = o * m + a * S + c * T, r[6] = o * d + a * g + c * w, r[1] = l * v + h * E + u * R, r[4] = l * m + h * S + u * T, r[7] = l * d + h * g + u * w, r[2] = p * v + f * E + _ * R, r[5] = p * m + f * S + _ * T, r[8] = p * d + f * g + _ * w, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], c = t[6], l = t[7], h = t[8];
    return e * o * h - e * a * l - n * r * h + n * a * c + s * r * l - s * o * c;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], c = t[6], l = t[7], h = t[8], u = h * o - a * l, p = a * c - h * r, f = l * r - o * c, _ = e * u + n * p + s * f;
    if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const v = 1 / _;
    return t[0] = u * v, t[1] = (s * l - h * n) * v, t[2] = (a * n - s * o) * v, t[3] = p * v, t[4] = (h * e - s * c) * v, t[5] = (s * r - a * e) * v, t[6] = f * v, t[7] = (n * c - l * e) * v, t[8] = (o * e - n * r) * v, this;
  }
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, s, r, o, a) {
    const c = Math.cos(r), l = Math.sin(r);
    return this.set(
      n * c,
      n * l,
      -n * (c * o + l * a) + o + t,
      -s * l,
      s * c,
      -s * (-l * o + c * a) + a + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(ir.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(ir.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(ir.makeTranslation(t, e)), this;
  }
  // for 2D Transforms
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(
      1,
      0,
      t.x,
      0,
      1,
      t.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      t,
      0,
      1,
      e,
      0,
      0,
      1
    ), this;
  }
  makeRotation(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      n,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e) {
    return this.set(
      t,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  //
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 9; s++)
      if (e[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const ir = /* @__PURE__ */ new zt();
function $c(i) {
  for (let t = i.length - 1; t >= 0; --t)
    if (i[t] >= 65535) return !0;
  return !1;
}
function Ws(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function Sh() {
  const i = Ws("canvas");
  return i.style.display = "block", i;
}
const da = {};
function Ki(i) {
  i in da || (da[i] = !0, console.warn(i));
}
function yh(i, t, e) {
  return new Promise(function(n, s) {
    function r() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
function Eh(i) {
  const t = i.elements;
  t[2] = 0.5 * t[2] + 0.5 * t[3], t[6] = 0.5 * t[6] + 0.5 * t[7], t[10] = 0.5 * t[10] + 0.5 * t[11], t[14] = 0.5 * t[14] + 0.5 * t[15];
}
function bh(i) {
  const t = i.elements;
  t[11] === -1 ? (t[10] = -t[10] - 1, t[14] = -t[14]) : (t[10] = -t[10], t[14] = -t[14] + 1);
}
const jt = {
  enabled: !0,
  workingColorSpace: Ui,
  /**
   * Implementations of supported color spaces.
   *
   * Required:
   *	- primaries: chromaticity coordinates [ rx ry gx gy bx by ]
   *	- whitePoint: reference white [ x y ]
   *	- transfer: transfer function (pre-defined)
   *	- toXYZ: Matrix3 RGB to XYZ transform
   *	- fromXYZ: Matrix3 XYZ to RGB transform
   *	- luminanceCoefficients: RGB luminance coefficients
   *
   * Optional:
   *  - outputColorSpaceConfig: { drawingBufferColorSpace: ColorSpace }
   *  - workingColorSpaceConfig: { unpackColorSpace: ColorSpace }
   *
   * Reference:
   * - https://www.russellcottrell.com/photo/matrixCalculator.htm
   */
  spaces: {},
  convert: function(i, t, e) {
    return this.enabled === !1 || t === e || !t || !e || (this.spaces[t].transfer === Qt && (i.r = vn(i.r), i.g = vn(i.g), i.b = vn(i.b)), this.spaces[t].primaries !== this.spaces[e].primaries && (i.applyMatrix3(this.spaces[t].toXYZ), i.applyMatrix3(this.spaces[e].fromXYZ)), this.spaces[e].transfer === Qt && (i.r = bi(i.r), i.g = bi(i.g), i.b = bi(i.b))), i;
  },
  fromWorkingColorSpace: function(i, t) {
    return this.convert(i, this.workingColorSpace, t);
  },
  toWorkingColorSpace: function(i, t) {
    return this.convert(i, t, this.workingColorSpace);
  },
  getPrimaries: function(i) {
    return this.spaces[i].primaries;
  },
  getTransfer: function(i) {
    return i === Cn ? Ks : this.spaces[i].transfer;
  },
  getLuminanceCoefficients: function(i, t = this.workingColorSpace) {
    return i.fromArray(this.spaces[t].luminanceCoefficients);
  },
  define: function(i) {
    Object.assign(this.spaces, i);
  },
  // Internal APIs
  _getMatrix: function(i, t, e) {
    return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ);
  },
  _getDrawingBufferColorSpace: function(i) {
    return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace;
  },
  _getUnpackColorSpace: function(i = this.workingColorSpace) {
    return this.spaces[i].workingColorSpaceConfig.unpackColorSpace;
  }
};
function vn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function bi(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
const fa = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], pa = [0.2126, 0.7152, 0.0722], ma = [0.3127, 0.329], _a = /* @__PURE__ */ new zt().set(
  0.4123908,
  0.3575843,
  0.1804808,
  0.212639,
  0.7151687,
  0.0721923,
  0.0193308,
  0.1191948,
  0.9505322
), ga = /* @__PURE__ */ new zt().set(
  3.2409699,
  -1.5373832,
  -0.4986108,
  -0.9692436,
  1.8759675,
  0.0415551,
  0.0556301,
  -0.203977,
  1.0569715
);
jt.define({
  [Ui]: {
    primaries: fa,
    whitePoint: ma,
    transfer: Ks,
    toXYZ: _a,
    fromXYZ: ga,
    luminanceCoefficients: pa,
    workingColorSpaceConfig: { unpackColorSpace: Ge },
    outputColorSpaceConfig: { drawingBufferColorSpace: Ge }
  },
  [Ge]: {
    primaries: fa,
    whitePoint: ma,
    transfer: Qt,
    toXYZ: _a,
    fromXYZ: ga,
    luminanceCoefficients: pa,
    outputColorSpaceConfig: { drawingBufferColorSpace: Ge }
  }
});
let ni;
class Th {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      ni === void 0 && (ni = Ws("canvas")), ni.width = t.width, ni.height = t.height;
      const n = ni.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = ni;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = Ws("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let o = 0; o < r.length; o++)
        r[o] = vn(r[o] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(vn(e[n] / 255) * 255) : e[n] = vn(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let Ah = 0;
class Zc {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: Ah++ }), this.uuid = ss(), this.data = t, this.dataReady = !0, this.version = 0;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0)
      return t.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let o = 0, a = s.length; o < a; o++)
          s[o].isDataTexture ? r.push(sr(s[o].image)) : r.push(sr(s[o]));
      } else
        r = sr(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function sr(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? Th.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let wh = 0;
class be extends Zn {
  constructor(t = be.DEFAULT_IMAGE, e = be.DEFAULT_MAPPING, n = Xn, s = Xn, r = nn, o = qn, a = Ze, c = xn, l = be.DEFAULT_ANISOTROPY, h = Cn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: wh++ }), this.uuid = ss(), this.name = "", this.source = new Zc(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = o, this.anisotropy = l, this.format = a, this.internalFormat = null, this.type = c, this.offset = new It(0, 0), this.repeat = new It(1, 1), this.center = new It(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new zt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.pmremVersion = 0;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== Bc) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case Jr:
          t.x = t.x - Math.floor(t.x);
          break;
        case Xn:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case Qr:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case Jr:
          t.y = t.y - Math.floor(t.y);
          break;
        case Xn:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case Qr:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  set needsPMREMUpdate(t) {
    t === !0 && this.pmremVersion++;
  }
}
be.DEFAULT_IMAGE = null;
be.DEFAULT_MAPPING = Bc;
be.DEFAULT_ANISOTROPY = 1;
class de {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    de.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, s) {
    return this.x = t, this.y = e, this.z = n, this.w = s, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = this.w, o = t.elements;
    return this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r, this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r, this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r, this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this.w /= t.w, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, s, r;
    const c = t.elements, l = c[0], h = c[4], u = c[8], p = c[1], f = c[5], _ = c[9], v = c[2], m = c[6], d = c[10];
    if (Math.abs(h - p) < 0.01 && Math.abs(u - v) < 0.01 && Math.abs(_ - m) < 0.01) {
      if (Math.abs(h + p) < 0.1 && Math.abs(u + v) < 0.1 && Math.abs(_ + m) < 0.1 && Math.abs(l + f + d - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const S = (l + 1) / 2, g = (f + 1) / 2, R = (d + 1) / 2, T = (h + p) / 4, w = (u + v) / 4, C = (_ + m) / 4;
      return S > g && S > R ? S < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(S), s = T / n, r = w / n) : g > R ? g < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(g), n = T / s, r = C / s) : R < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(R), n = w / r, s = C / r), this.set(n, s, r, e), this;
    }
    let E = Math.sqrt((m - _) * (m - _) + (u - v) * (u - v) + (p - h) * (p - h));
    return Math.abs(E) < 1e-3 && (E = 1), this.x = (m - _) / E, this.y = (u - v) / E, this.z = (p - h) / E, this.w = Math.acos((l + f + d - 1) / 2), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this.w = e[15], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this.w = Math.max(t.w, Math.min(e.w, this.w)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this.w = Math.max(t, Math.min(e, this.w)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class Rh extends Zn {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new de(0, 0, t, e), this.scissorTest = !1, this.viewport = new de(0, 0, t, e);
    const s = { width: t, height: e, depth: 1 };
    n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: nn,
      depthBuffer: !0,
      stencilBuffer: !1,
      resolveDepthBuffer: !0,
      resolveStencilBuffer: !0,
      depthTexture: null,
      samples: 0,
      count: 1
    }, n);
    const r = new be(s, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace);
    r.flipY = !1, r.generateMipmaps = n.generateMipmaps, r.internalFormat = n.internalFormat, this.textures = [];
    const o = n.count;
    for (let a = 0; a < o; a++)
      this.textures[a] = r.clone(), this.textures[a].isRenderTargetTexture = !0;
    this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.depthTexture = n.depthTexture, this.samples = n.samples;
  }
  get texture() {
    return this.textures[0];
  }
  set texture(t) {
    this.textures[0] = t;
  }
  setSize(t, e, n = 1) {
    if (this.width !== t || this.height !== e || this.depth !== n) {
      this.width = t, this.height = e, this.depth = n;
      for (let s = 0, r = this.textures.length; s < r; s++)
        this.textures[s].image.width = t, this.textures[s].image.height = e, this.textures[s].image.depth = n;
      this.dispose();
    }
    this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.textures.length = 0;
    for (let n = 0, s = t.textures.length; n < s; n++)
      this.textures[n] = t.textures[n].clone(), this.textures[n].isRenderTargetTexture = !0;
    const e = Object.assign({}, t.texture.image);
    return this.texture.source = new Zc(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, this.resolveDepthBuffer = t.resolveDepthBuffer, this.resolveStencilBuffer = t.resolveStencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class jn extends Rh {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class Jc extends be {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = ze, this.minFilter = ze, this.wrapR = Xn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
  }
  addLayerUpdate(t) {
    this.layerUpdates.add(t);
  }
  clearLayerUpdates() {
    this.layerUpdates.clear();
  }
}
class Ch extends be {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = ze, this.minFilter = ze, this.wrapR = Xn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Kn {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, o, a) {
    let c = n[s + 0], l = n[s + 1], h = n[s + 2], u = n[s + 3];
    const p = r[o + 0], f = r[o + 1], _ = r[o + 2], v = r[o + 3];
    if (a === 0) {
      t[e + 0] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (a === 1) {
      t[e + 0] = p, t[e + 1] = f, t[e + 2] = _, t[e + 3] = v;
      return;
    }
    if (u !== v || c !== p || l !== f || h !== _) {
      let m = 1 - a;
      const d = c * p + l * f + h * _ + u * v, E = d >= 0 ? 1 : -1, S = 1 - d * d;
      if (S > Number.EPSILON) {
        const R = Math.sqrt(S), T = Math.atan2(R, d * E);
        m = Math.sin(m * T) / R, a = Math.sin(a * T) / R;
      }
      const g = a * E;
      if (c = c * m + p * g, l = l * m + f * g, h = h * m + _ * g, u = u * m + v * g, m === 1 - a) {
        const R = 1 / Math.sqrt(c * c + l * l + h * h + u * u);
        c *= R, l *= R, h *= R, u *= R;
      }
    }
    t[e] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, o) {
    const a = n[s], c = n[s + 1], l = n[s + 2], h = n[s + 3], u = r[o], p = r[o + 1], f = r[o + 2], _ = r[o + 3];
    return t[e] = a * _ + h * u + c * f - l * p, t[e + 1] = c * _ + h * p + l * u - a * f, t[e + 2] = l * _ + h * f + a * p - c * u, t[e + 3] = h * _ - a * u - c * p - l * f, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, s) {
    return this._x = t, this._y = e, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    const n = t._x, s = t._y, r = t._z, o = t._order, a = Math.cos, c = Math.sin, l = a(n / 2), h = a(s / 2), u = a(r / 2), p = c(n / 2), f = c(s / 2), _ = c(r / 2);
    switch (o) {
      case "XYZ":
        this._x = p * h * u + l * f * _, this._y = l * f * u - p * h * _, this._z = l * h * _ + p * f * u, this._w = l * h * u - p * f * _;
        break;
      case "YXZ":
        this._x = p * h * u + l * f * _, this._y = l * f * u - p * h * _, this._z = l * h * _ - p * f * u, this._w = l * h * u + p * f * _;
        break;
      case "ZXY":
        this._x = p * h * u - l * f * _, this._y = l * f * u + p * h * _, this._z = l * h * _ + p * f * u, this._w = l * h * u - p * f * _;
        break;
      case "ZYX":
        this._x = p * h * u - l * f * _, this._y = l * f * u + p * h * _, this._z = l * h * _ - p * f * u, this._w = l * h * u + p * f * _;
        break;
      case "YZX":
        this._x = p * h * u + l * f * _, this._y = l * f * u + p * h * _, this._z = l * h * _ - p * f * u, this._w = l * h * u - p * f * _;
        break;
      case "XZY":
        this._x = p * h * u - l * f * _, this._y = l * f * u - p * h * _, this._z = l * h * _ + p * f * u, this._w = l * h * u + p * f * _;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + o);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], s = e[4], r = e[8], o = e[1], a = e[5], c = e[9], l = e[2], h = e[6], u = e[10], p = n + a + u;
    if (p > 0) {
      const f = 0.5 / Math.sqrt(p + 1);
      this._w = 0.25 / f, this._x = (h - c) * f, this._y = (r - l) * f, this._z = (o - s) * f;
    } else if (n > a && n > u) {
      const f = 2 * Math.sqrt(1 + n - a - u);
      this._w = (h - c) / f, this._x = 0.25 * f, this._y = (s + o) / f, this._z = (r + l) / f;
    } else if (a > u) {
      const f = 2 * Math.sqrt(1 + a - n - u);
      this._w = (r - l) / f, this._x = (s + o) / f, this._y = 0.25 * f, this._z = (c + h) / f;
    } else {
      const f = 2 * Math.sqrt(1 + u - n - a);
      this._w = (o - s) / f, this._x = (r + l) / f, this._y = (c + h) / f, this._z = 0.25 * f;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(we(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const s = Math.min(1, e / n);
    return this.slerp(t, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const n = t._x, s = t._y, r = t._z, o = t._w, a = e._x, c = e._y, l = e._z, h = e._w;
    return this._x = n * h + o * a + s * l - r * c, this._y = s * h + o * c + r * a - n * l, this._z = r * h + o * l + n * c - s * a, this._w = o * h - n * a - s * c - r * l, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, s = this._y, r = this._z, o = this._w;
    let a = o * t._w + n * t._x + s * t._y + r * t._z;
    if (a < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, a = -a) : this.copy(t), a >= 1)
      return this._w = o, this._x = n, this._y = s, this._z = r, this;
    const c = 1 - a * a;
    if (c <= Number.EPSILON) {
      const f = 1 - e;
      return this._w = f * o + e * this._w, this._x = f * n + e * this._x, this._y = f * s + e * this._y, this._z = f * r + e * this._z, this.normalize(), this;
    }
    const l = Math.sqrt(c), h = Math.atan2(l, a), u = Math.sin((1 - e) * h) / l, p = Math.sin(e * h) / l;
    return this._w = o * u + this._w * p, this._x = n * u + this._x * p, this._y = s * u + this._y * p, this._z = r * u + this._z * p, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    const t = 2 * Math.PI * Math.random(), e = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
    return this.set(
      s * Math.sin(t),
      s * Math.cos(t),
      r * Math.sin(e),
      r * Math.cos(e)
    );
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class L {
  constructor(t = 0, e = 0, n = 0) {
    L.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(va.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(va.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements, o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, s = this.z, r = t.x, o = t.y, a = t.z, c = t.w, l = 2 * (o * s - a * n), h = 2 * (a * e - r * s), u = 2 * (r * n - o * e);
    return this.x = e + c * l + o * u - a * h, this.y = n + c * h + a * l - r * u, this.z = s + c * u + r * h - o * l, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * s, this.y = r[1] * e + r[5] * n + r[9] * s, this.z = r[2] * e + r[6] * n + r[10] * s, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const n = t.x, s = t.y, r = t.z, o = e.x, a = e.y, c = e.z;
    return this.x = s * c - r * a, this.y = r * o - n * c, this.z = n * a - s * o, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return rr.copy(this).projectOnVector(t), this.sub(rr);
  }
  reflect(t) {
    return this.sub(rr.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(we(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, s = this.z - t.z;
    return e * e + n * n + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const s = Math.sin(e) * t;
    return this.x = s * Math.sin(n), this.y = Math.cos(e) * t, this.z = s * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = s, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const t = Math.random() * Math.PI * 2, e = Math.random() * 2 - 1, n = Math.sqrt(1 - e * e);
    return this.x = n * Math.cos(t), this.y = e, this.z = n * Math.sin(t), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const rr = /* @__PURE__ */ new L(), va = /* @__PURE__ */ new Kn();
class Jn {
  constructor(t = new L(1 / 0, 1 / 0, 1 / 0), e = new L(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(Ye.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(Ye.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = Ye.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const n = t.geometry;
    if (n !== void 0) {
      const r = n.getAttribute("position");
      if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
        for (let o = 0, a = r.count; o < a; o++)
          t.isMesh === !0 ? t.getVertexPosition(o, Ye) : Ye.fromBufferAttribute(r, o), Ye.applyMatrix4(t.matrixWorld), this.expandByPoint(Ye);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), ls.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), ls.copy(n.boundingBox)), ls.applyMatrix4(t.matrixWorld), this.union(ls);
    }
    const s = t.children;
    for (let r = 0, o = s.length; r < o; r++)
      this.expandByObject(s[r], e);
    return this;
  }
  containsPoint(t) {
    return t.x >= this.min.x && t.x <= this.max.x && t.y >= this.min.y && t.y <= this.max.y && t.z >= this.min.z && t.z <= this.max.z;
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(t) {
    return t.max.x >= this.min.x && t.min.x <= this.max.x && t.max.y >= this.min.y && t.min.y <= this.max.y && t.max.z >= this.min.z && t.min.z <= this.max.z;
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, Ye), Ye.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(ki), hs.subVectors(this.max, ki), ii.subVectors(t.a, ki), si.subVectors(t.b, ki), ri.subVectors(t.c, ki), yn.subVectors(si, ii), En.subVectors(ri, si), Nn.subVectors(ii, ri);
    let e = [
      0,
      -yn.z,
      yn.y,
      0,
      -En.z,
      En.y,
      0,
      -Nn.z,
      Nn.y,
      yn.z,
      0,
      -yn.x,
      En.z,
      0,
      -En.x,
      Nn.z,
      0,
      -Nn.x,
      -yn.y,
      yn.x,
      0,
      -En.y,
      En.x,
      0,
      -Nn.y,
      Nn.x,
      0
    ];
    return !or(e, ii, si, ri, hs) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !or(e, ii, si, ri, hs)) ? !1 : (us.crossVectors(yn, En), e = [us.x, us.y, us.z], or(e, ii, si, ri, hs));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Ye).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(Ye).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (hn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), hn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), hn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), hn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), hn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), hn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), hn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), hn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(hn), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const hn = [
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L(),
  /* @__PURE__ */ new L()
], Ye = /* @__PURE__ */ new L(), ls = /* @__PURE__ */ new Jn(), ii = /* @__PURE__ */ new L(), si = /* @__PURE__ */ new L(), ri = /* @__PURE__ */ new L(), yn = /* @__PURE__ */ new L(), En = /* @__PURE__ */ new L(), Nn = /* @__PURE__ */ new L(), ki = /* @__PURE__ */ new L(), hs = /* @__PURE__ */ new L(), us = /* @__PURE__ */ new L(), Fn = /* @__PURE__ */ new L();
function or(i, t, e, n, s) {
  for (let r = 0, o = i.length - 3; r <= o; r += 3) {
    Fn.fromArray(i, r);
    const a = s.x * Math.abs(Fn.x) + s.y * Math.abs(Fn.y) + s.z * Math.abs(Fn.z), c = t.dot(Fn), l = e.dot(Fn), h = n.dot(Fn);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > a)
      return !1;
  }
  return !0;
}
const Ph = /* @__PURE__ */ new Jn(), Gi = /* @__PURE__ */ new L(), ar = /* @__PURE__ */ new L();
class Ni {
  constructor(t = new L(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Ph.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, o = t.length; r < o; r++)
      s = Math.max(s, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    Gi.subVectors(t, this.center);
    const e = Gi.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(Gi, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (ar.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Gi.copy(t.center).add(ar)), this.expandByPoint(Gi.copy(t.center).sub(ar))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const un = /* @__PURE__ */ new L(), cr = /* @__PURE__ */ new L(), ds = /* @__PURE__ */ new L(), bn = /* @__PURE__ */ new L(), lr = /* @__PURE__ */ new L(), fs = /* @__PURE__ */ new L(), hr = /* @__PURE__ */ new L();
class Ho {
  constructor(t = new L(), e = new L(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, un)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = un.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (un.copy(this.origin).addScaledVector(this.direction, e), un.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    cr.copy(t).add(e).multiplyScalar(0.5), ds.copy(e).sub(t).normalize(), bn.copy(this.origin).sub(cr);
    const r = t.distanceTo(e) * 0.5, o = -this.direction.dot(ds), a = bn.dot(this.direction), c = -bn.dot(ds), l = bn.lengthSq(), h = Math.abs(1 - o * o);
    let u, p, f, _;
    if (h > 0)
      if (u = o * c - a, p = o * a - c, _ = r * h, u >= 0)
        if (p >= -_)
          if (p <= _) {
            const v = 1 / h;
            u *= v, p *= v, f = u * (u + o * p + 2 * a) + p * (o * u + p + 2 * c) + l;
          } else
            p = r, u = Math.max(0, -(o * p + a)), f = -u * u + p * (p + 2 * c) + l;
        else
          p = -r, u = Math.max(0, -(o * p + a)), f = -u * u + p * (p + 2 * c) + l;
      else
        p <= -_ ? (u = Math.max(0, -(-o * r + a)), p = u > 0 ? -r : Math.min(Math.max(-r, -c), r), f = -u * u + p * (p + 2 * c) + l) : p <= _ ? (u = 0, p = Math.min(Math.max(-r, -c), r), f = p * (p + 2 * c) + l) : (u = Math.max(0, -(o * r + a)), p = u > 0 ? r : Math.min(Math.max(-r, -c), r), f = -u * u + p * (p + 2 * c) + l);
    else
      p = o > 0 ? -r : r, u = Math.max(0, -(o * p + a)), f = -u * u + p * (p + 2 * c) + l;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(cr).addScaledVector(ds, p), f;
  }
  intersectSphere(t, e) {
    un.subVectors(t.center, this.origin);
    const n = un.dot(this.direction), s = un.dot(un) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    const o = Math.sqrt(r - s), a = n - o, c = n + o;
    return c < 0 ? null : a < 0 ? this.at(c, e) : this.at(a, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    const n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, s, r, o, a, c;
    const l = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, p = this.origin;
    return l >= 0 ? (n = (t.min.x - p.x) * l, s = (t.max.x - p.x) * l) : (n = (t.max.x - p.x) * l, s = (t.min.x - p.x) * l), h >= 0 ? (r = (t.min.y - p.y) * h, o = (t.max.y - p.y) * h) : (r = (t.max.y - p.y) * h, o = (t.min.y - p.y) * h), n > o || r > s || ((r > n || isNaN(n)) && (n = r), (o < s || isNaN(s)) && (s = o), u >= 0 ? (a = (t.min.z - p.z) * u, c = (t.max.z - p.z) * u) : (a = (t.max.z - p.z) * u, c = (t.min.z - p.z) * u), n > c || a > s) || ((a > n || n !== n) && (n = a), (c < s || s !== s) && (s = c), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, un) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    lr.subVectors(e, t), fs.subVectors(n, t), hr.crossVectors(lr, fs);
    let o = this.direction.dot(hr), a;
    if (o > 0) {
      if (s) return null;
      a = 1;
    } else if (o < 0)
      a = -1, o = -o;
    else
      return null;
    bn.subVectors(this.origin, t);
    const c = a * this.direction.dot(fs.crossVectors(bn, fs));
    if (c < 0)
      return null;
    const l = a * this.direction.dot(lr.cross(bn));
    if (l < 0 || c + l > o)
      return null;
    const h = -a * bn.dot(hr);
    return h < 0 ? null : this.at(h / o, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class ie {
  constructor(t, e, n, s, r, o, a, c, l, h, u, p, f, _, v, m) {
    ie.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, o, a, c, l, h, u, p, f, _, v, m);
  }
  set(t, e, n, s, r, o, a, c, l, h, u, p, f, _, v, m) {
    const d = this.elements;
    return d[0] = t, d[4] = e, d[8] = n, d[12] = s, d[1] = r, d[5] = o, d[9] = a, d[13] = c, d[2] = l, d[6] = h, d[10] = u, d[14] = p, d[3] = f, d[7] = _, d[11] = v, d[15] = m, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new ie().fromArray(this.elements);
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    const e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(
      t.x,
      e.x,
      n.x,
      0,
      t.y,
      e.y,
      n.y,
      0,
      t.z,
      e.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(t) {
    const e = this.elements, n = t.elements, s = 1 / oi.setFromMatrixColumn(t, 0).length(), r = 1 / oi.setFromMatrixColumn(t, 1).length(), o = 1 / oi.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * o, e[9] = n[9] * o, e[10] = n[10] * o, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z, o = Math.cos(n), a = Math.sin(n), c = Math.cos(s), l = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const p = o * h, f = o * u, _ = a * h, v = a * u;
      e[0] = c * h, e[4] = -c * u, e[8] = l, e[1] = f + _ * l, e[5] = p - v * l, e[9] = -a * c, e[2] = v - p * l, e[6] = _ + f * l, e[10] = o * c;
    } else if (t.order === "YXZ") {
      const p = c * h, f = c * u, _ = l * h, v = l * u;
      e[0] = p + v * a, e[4] = _ * a - f, e[8] = o * l, e[1] = o * u, e[5] = o * h, e[9] = -a, e[2] = f * a - _, e[6] = v + p * a, e[10] = o * c;
    } else if (t.order === "ZXY") {
      const p = c * h, f = c * u, _ = l * h, v = l * u;
      e[0] = p - v * a, e[4] = -o * u, e[8] = _ + f * a, e[1] = f + _ * a, e[5] = o * h, e[9] = v - p * a, e[2] = -o * l, e[6] = a, e[10] = o * c;
    } else if (t.order === "ZYX") {
      const p = o * h, f = o * u, _ = a * h, v = a * u;
      e[0] = c * h, e[4] = _ * l - f, e[8] = p * l + v, e[1] = c * u, e[5] = v * l + p, e[9] = f * l - _, e[2] = -l, e[6] = a * c, e[10] = o * c;
    } else if (t.order === "YZX") {
      const p = o * c, f = o * l, _ = a * c, v = a * l;
      e[0] = c * h, e[4] = v - p * u, e[8] = _ * u + f, e[1] = u, e[5] = o * h, e[9] = -a * h, e[2] = -l * h, e[6] = f * u + _, e[10] = p - v * u;
    } else if (t.order === "XZY") {
      const p = o * c, f = o * l, _ = a * c, v = a * l;
      e[0] = c * h, e[4] = -u, e[8] = l * h, e[1] = p * u + v, e[5] = o * h, e[9] = f * u - _, e[2] = _ * u - f, e[6] = a * h, e[10] = v * u + p;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Dh, t, Lh);
  }
  lookAt(t, e, n) {
    const s = this.elements;
    return Oe.subVectors(t, e), Oe.lengthSq() === 0 && (Oe.z = 1), Oe.normalize(), Tn.crossVectors(n, Oe), Tn.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Oe.x += 1e-4 : Oe.z += 1e-4, Oe.normalize(), Tn.crossVectors(n, Oe)), Tn.normalize(), ps.crossVectors(Oe, Tn), s[0] = Tn.x, s[4] = ps.x, s[8] = Oe.x, s[1] = Tn.y, s[5] = ps.y, s[9] = Oe.y, s[2] = Tn.z, s[6] = ps.z, s[10] = Oe.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, o = n[0], a = n[4], c = n[8], l = n[12], h = n[1], u = n[5], p = n[9], f = n[13], _ = n[2], v = n[6], m = n[10], d = n[14], E = n[3], S = n[7], g = n[11], R = n[15], T = s[0], w = s[4], C = s[8], y = s[12], x = s[1], P = s[5], B = s[9], O = s[13], z = s[2], X = s[6], G = s[10], Q = s[14], V = s[3], rt = s[7], ut = s[11], vt = s[15];
    return r[0] = o * T + a * x + c * z + l * V, r[4] = o * w + a * P + c * X + l * rt, r[8] = o * C + a * B + c * G + l * ut, r[12] = o * y + a * O + c * Q + l * vt, r[1] = h * T + u * x + p * z + f * V, r[5] = h * w + u * P + p * X + f * rt, r[9] = h * C + u * B + p * G + f * ut, r[13] = h * y + u * O + p * Q + f * vt, r[2] = _ * T + v * x + m * z + d * V, r[6] = _ * w + v * P + m * X + d * rt, r[10] = _ * C + v * B + m * G + d * ut, r[14] = _ * y + v * O + m * Q + d * vt, r[3] = E * T + S * x + g * z + R * V, r[7] = E * w + S * P + g * X + R * rt, r[11] = E * C + S * B + g * G + R * ut, r[15] = E * y + S * O + g * Q + R * vt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], o = t[1], a = t[5], c = t[9], l = t[13], h = t[2], u = t[6], p = t[10], f = t[14], _ = t[3], v = t[7], m = t[11], d = t[15];
    return _ * (+r * c * u - s * l * u - r * a * p + n * l * p + s * a * f - n * c * f) + v * (+e * c * f - e * l * p + r * o * p - s * o * f + s * l * h - r * c * h) + m * (+e * l * u - e * a * f - r * o * u + n * o * f + r * a * h - n * l * h) + d * (-s * a * h - e * c * u + e * a * p + s * o * u - n * o * p + n * c * h);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    const s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = n), this;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], o = t[4], a = t[5], c = t[6], l = t[7], h = t[8], u = t[9], p = t[10], f = t[11], _ = t[12], v = t[13], m = t[14], d = t[15], E = u * m * l - v * p * l + v * c * f - a * m * f - u * c * d + a * p * d, S = _ * p * l - h * m * l - _ * c * f + o * m * f + h * c * d - o * p * d, g = h * v * l - _ * u * l + _ * a * f - o * v * f - h * a * d + o * u * d, R = _ * u * c - h * v * c - _ * a * p + o * v * p + h * a * m - o * u * m, T = e * E + n * S + s * g + r * R;
    if (T === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const w = 1 / T;
    return t[0] = E * w, t[1] = (v * p * r - u * m * r - v * s * f + n * m * f + u * s * d - n * p * d) * w, t[2] = (a * m * r - v * c * r + v * s * l - n * m * l - a * s * d + n * c * d) * w, t[3] = (u * c * r - a * p * r - u * s * l + n * p * l + a * s * f - n * c * f) * w, t[4] = S * w, t[5] = (h * m * r - _ * p * r + _ * s * f - e * m * f - h * s * d + e * p * d) * w, t[6] = (_ * c * r - o * m * r - _ * s * l + e * m * l + o * s * d - e * c * d) * w, t[7] = (o * p * r - h * c * r + h * s * l - e * p * l - o * s * f + e * c * f) * w, t[8] = g * w, t[9] = (_ * u * r - h * v * r - _ * n * f + e * v * f + h * n * d - e * u * d) * w, t[10] = (o * v * r - _ * a * r + _ * n * l - e * v * l - o * n * d + e * a * d) * w, t[11] = (h * a * r - o * u * r - h * n * l + e * u * l + o * n * f - e * a * f) * w, t[12] = R * w, t[13] = (h * v * s - _ * u * s + _ * n * p - e * v * p - h * n * m + e * u * m) * w, t[14] = (_ * a * s - o * v * s - _ * n * c + e * v * c + o * n * m - e * a * m) * w, t[15] = (o * u * s - h * a * s + h * n * c - e * u * c - o * n * p + e * a * p) * w, this;
  }
  scale(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z;
    return e[0] *= n, e[4] *= s, e[8] *= r, e[1] *= n, e[5] *= s, e[9] *= r, e[2] *= n, e[6] *= s, e[10] *= r, e[3] *= n, e[7] *= s, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, s));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(
      1,
      0,
      0,
      t.x,
      0,
      1,
      0,
      t.y,
      0,
      0,
      1,
      t.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      e,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(t, e) {
    const n = Math.cos(e), s = Math.sin(e), r = 1 - n, o = t.x, a = t.y, c = t.z, l = r * o, h = r * a;
    return this.set(
      l * o + n,
      l * a - s * c,
      l * c + s * a,
      0,
      l * a + s * c,
      h * a + n,
      h * c - s * o,
      0,
      l * c - s * a,
      h * c + s * o,
      r * c * c + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e, n) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(t, e, n, s, r, o) {
    return this.set(
      1,
      n,
      r,
      0,
      t,
      1,
      o,
      0,
      e,
      s,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, e, n) {
    const s = this.elements, r = e._x, o = e._y, a = e._z, c = e._w, l = r + r, h = o + o, u = a + a, p = r * l, f = r * h, _ = r * u, v = o * h, m = o * u, d = a * u, E = c * l, S = c * h, g = c * u, R = n.x, T = n.y, w = n.z;
    return s[0] = (1 - (v + d)) * R, s[1] = (f + g) * R, s[2] = (_ - S) * R, s[3] = 0, s[4] = (f - g) * T, s[5] = (1 - (p + d)) * T, s[6] = (m + E) * T, s[7] = 0, s[8] = (_ + S) * w, s[9] = (m - E) * w, s[10] = (1 - (p + v)) * w, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    const s = this.elements;
    let r = oi.set(s[0], s[1], s[2]).length();
    const o = oi.set(s[4], s[5], s[6]).length(), a = oi.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], je.copy(this);
    const l = 1 / r, h = 1 / o, u = 1 / a;
    return je.elements[0] *= l, je.elements[1] *= l, je.elements[2] *= l, je.elements[4] *= h, je.elements[5] *= h, je.elements[6] *= h, je.elements[8] *= u, je.elements[9] *= u, je.elements[10] *= u, e.setFromRotationMatrix(je), n.x = r, n.y = o, n.z = a, this;
  }
  makePerspective(t, e, n, s, r, o, a = gn) {
    const c = this.elements, l = 2 * r / (e - t), h = 2 * r / (n - s), u = (e + t) / (e - t), p = (n + s) / (n - s);
    let f, _;
    if (a === gn)
      f = -(o + r) / (o - r), _ = -2 * o * r / (o - r);
    else if (a === Vs)
      f = -o / (o - r), _ = -o * r / (o - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
    return c[0] = l, c[4] = 0, c[8] = u, c[12] = 0, c[1] = 0, c[5] = h, c[9] = p, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = f, c[14] = _, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, o, a = gn) {
    const c = this.elements, l = 1 / (e - t), h = 1 / (n - s), u = 1 / (o - r), p = (e + t) * l, f = (n + s) * h;
    let _, v;
    if (a === gn)
      _ = (o + r) * u, v = -2 * u;
    else if (a === Vs)
      _ = r * u, v = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
    return c[0] = 2 * l, c[4] = 0, c[8] = 0, c[12] = -p, c[1] = 0, c[5] = 2 * h, c[9] = 0, c[13] = -f, c[2] = 0, c[6] = 0, c[10] = v, c[14] = -_, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 16; s++)
      if (e[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
}
const oi = /* @__PURE__ */ new L(), je = /* @__PURE__ */ new ie(), Dh = /* @__PURE__ */ new L(0, 0, 0), Lh = /* @__PURE__ */ new L(1, 1, 1), Tn = /* @__PURE__ */ new L(), ps = /* @__PURE__ */ new L(), Oe = /* @__PURE__ */ new L(), xa = /* @__PURE__ */ new ie(), Ma = /* @__PURE__ */ new Kn();
class on {
  constructor(t = 0, e = 0, n = 0, s = on.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, s = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const s = t.elements, r = s[0], o = s[4], a = s[8], c = s[1], l = s[5], h = s[9], u = s[2], p = s[6], f = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(we(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(-h, f), this._z = Math.atan2(-o, r)) : (this._x = Math.atan2(p, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-we(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(a, f), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(we(p, -1, 1)), Math.abs(p) < 0.9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-o, l)) : (this._y = 0, this._z = Math.atan2(c, r));
        break;
      case "ZYX":
        this._y = Math.asin(-we(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(p, f), this._z = Math.atan2(c, r)) : (this._x = 0, this._z = Math.atan2(-o, l));
        break;
      case "YZX":
        this._z = Math.asin(we(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(a, f));
        break;
      case "XZY":
        this._z = Math.asin(-we(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(p, l), this._y = Math.atan2(a, r)) : (this._x = Math.atan2(-h, f), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return xa.makeRotationFromQuaternion(t), this.setFromRotationMatrix(xa, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Ma.setFromEuler(this), this.setFromQuaternion(Ma, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
on.DEFAULT_ORDER = "XYZ";
class Qc {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let Ih = 0;
const Sa = /* @__PURE__ */ new L(), ai = /* @__PURE__ */ new Kn(), dn = /* @__PURE__ */ new ie(), ms = /* @__PURE__ */ new L(), Vi = /* @__PURE__ */ new L(), Uh = /* @__PURE__ */ new L(), Nh = /* @__PURE__ */ new Kn(), ya = /* @__PURE__ */ new L(1, 0, 0), Ea = /* @__PURE__ */ new L(0, 1, 0), ba = /* @__PURE__ */ new L(0, 0, 1), Ta = { type: "added" }, Fh = { type: "removed" }, ci = { type: "childadded", child: null }, ur = { type: "childremoved", child: null };
class me extends Zn {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Ih++ }), this.uuid = ss(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = me.DEFAULT_UP.clone();
    const t = new L(), e = new on(), n = new Kn(), s = new L(1, 1, 1);
    function r() {
      n.setFromEuler(e, !1);
    }
    function o() {
      e.setFromQuaternion(n, void 0, !1);
    }
    e._onChange(r), n._onChange(o), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: s
      },
      modelViewMatrix: {
        value: new ie()
      },
      normalMatrix: {
        value: new zt()
      }
    }), this.matrix = new ie(), this.matrixWorld = new ie(), this.matrixAutoUpdate = me.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Qc(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return ai.setFromAxisAngle(t, e), this.quaternion.multiply(ai), this;
  }
  rotateOnWorldAxis(t, e) {
    return ai.setFromAxisAngle(t, e), this.quaternion.premultiply(ai), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(ya, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Ea, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(ba, t);
  }
  translateOnAxis(t, e) {
    return Sa.copy(t).applyQuaternion(this.quaternion), this.position.add(Sa.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(ya, t);
  }
  translateY(t) {
    return this.translateOnAxis(Ea, t);
  }
  translateZ(t) {
    return this.translateOnAxis(ba, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(dn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? ms.copy(t) : ms.set(t, e, n);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), Vi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? dn.lookAt(Vi, ms, this.up) : dn.lookAt(ms, Vi, this.up), this.quaternion.setFromRotationMatrix(dn), s && (dn.extractRotation(s.matrixWorld), ai.setFromRotationMatrix(dn), this.quaternion.premultiply(ai.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.removeFromParent(), t.parent = this, this.children.push(t), t.dispatchEvent(Ta), ci.child = t, this.dispatchEvent(ci), ci.child = null) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Fh), ur.child = t, this.dispatchEvent(ur), ur.child = null), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), dn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), dn.multiply(t.parent.matrixWorld)), t.applyMatrix4(dn), t.removeFromParent(), t.parent = this, this.children.push(t), t.updateWorldMatrix(!1, !0), t.dispatchEvent(Ta), ci.child = t, this.dispatchEvent(ci), ci.child = null, this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      const o = this.children[n].getObjectByProperty(t, e);
      if (o !== void 0)
        return o;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const s = this.children;
    for (let r = 0, o = s.length; r < o; r++)
      s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Vi, t, Uh), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Vi, Nh, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = !1, t = !0);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].updateMatrixWorld(t);
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.matrixWorldAutoUpdate === !0 && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), e === !0) {
      const s = this.children;
      for (let r = 0, o = s.length; r < o; r++)
        s[r].updateWorldMatrix(!1, !0);
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", n = {};
    e && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((a) => ({
      boxInitialized: a.boxInitialized,
      boxMin: a.box.min.toArray(),
      boxMax: a.box.max.toArray(),
      sphereInitialized: a.sphereInitialized,
      sphereRadius: a.sphere.radius,
      sphereCenter: a.sphere.center.toArray()
    })), s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(t), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)), this.boundingSphere !== null && (s.boundingSphere = {
      center: s.boundingSphere.center.toArray(),
      radius: s.boundingSphere.radius
    }), this.boundingBox !== null && (s.boundingBox = {
      min: s.boundingBox.min.toArray(),
      max: s.boundingBox.max.toArray()
    }));
    function r(a, c) {
      return a[c.uuid] === void 0 && (a[c.uuid] = c.toJSON(t)), c.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      const a = this.geometry.parameters;
      if (a !== void 0 && a.shapes !== void 0) {
        const c = a.shapes;
        if (Array.isArray(c))
          for (let l = 0, h = c.length; l < h; l++) {
            const u = c[l];
            r(t.shapes, u);
          }
        else
          r(t.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const a = [];
        for (let c = 0, l = this.material.length; c < l; c++)
          a.push(r(t.materials, this.material[c]));
        s.material = a;
      } else
        s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let a = 0; a < this.children.length; a++)
        s.children.push(this.children[a].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let a = 0; a < this.animations.length; a++) {
        const c = this.animations[a];
        s.animations.push(r(t.animations, c));
      }
    }
    if (e) {
      const a = o(t.geometries), c = o(t.materials), l = o(t.textures), h = o(t.images), u = o(t.shapes), p = o(t.skeletons), f = o(t.animations), _ = o(t.nodes);
      a.length > 0 && (n.geometries = a), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), p.length > 0 && (n.skeletons = p), f.length > 0 && (n.animations = f), _.length > 0 && (n.nodes = _);
    }
    return n.object = s, n;
    function o(a) {
      const c = [];
      for (const l in a) {
        const h = a[l];
        delete h.metadata, c.push(h);
      }
      return c;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
      for (let n = 0; n < t.children.length; n++) {
        const s = t.children[n];
        this.add(s.clone());
      }
    return this;
  }
}
me.DEFAULT_UP = /* @__PURE__ */ new L(0, 1, 0);
me.DEFAULT_MATRIX_AUTO_UPDATE = !0;
me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const Ke = /* @__PURE__ */ new L(), fn = /* @__PURE__ */ new L(), dr = /* @__PURE__ */ new L(), pn = /* @__PURE__ */ new L(), li = /* @__PURE__ */ new L(), hi = /* @__PURE__ */ new L(), Aa = /* @__PURE__ */ new L(), fr = /* @__PURE__ */ new L(), pr = /* @__PURE__ */ new L(), mr = /* @__PURE__ */ new L(), _r = /* @__PURE__ */ new de(), gr = /* @__PURE__ */ new de(), vr = /* @__PURE__ */ new de();
class $e {
  constructor(t = new L(), e = new L(), n = new L()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), Ke.subVectors(t, e), s.cross(Ke);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, s, r) {
    Ke.subVectors(s, e), fn.subVectors(n, e), dr.subVectors(t, e);
    const o = Ke.dot(Ke), a = Ke.dot(fn), c = Ke.dot(dr), l = fn.dot(fn), h = fn.dot(dr), u = o * l - a * a;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const p = 1 / u, f = (l * c - a * h) * p, _ = (o * h - a * c) * p;
    return r.set(1 - f - _, _, f);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, pn) === null ? !1 : pn.x >= 0 && pn.y >= 0 && pn.x + pn.y <= 1;
  }
  static getInterpolation(t, e, n, s, r, o, a, c) {
    return this.getBarycoord(t, e, n, s, pn) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(r, pn.x), c.addScaledVector(o, pn.y), c.addScaledVector(a, pn.z), c);
  }
  static getInterpolatedAttribute(t, e, n, s, r, o) {
    return _r.setScalar(0), gr.setScalar(0), vr.setScalar(0), _r.fromBufferAttribute(t, e), gr.fromBufferAttribute(t, n), vr.fromBufferAttribute(t, s), o.setScalar(0), o.addScaledVector(_r, r.x), o.addScaledVector(gr, r.y), o.addScaledVector(vr, r.z), o;
  }
  static isFrontFacing(t, e, n, s) {
    return Ke.subVectors(n, e), fn.subVectors(t, e), Ke.cross(fn).dot(s) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, s) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this;
  }
  setFromAttributeAndIndices(t, e, n, s) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return Ke.subVectors(this.c, this.b), fn.subVectors(this.a, this.b), Ke.cross(fn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return $e.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return $e.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getInterpolation(t, e, n, s, r) {
    return $e.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return $e.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return $e.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, s = this.b, r = this.c;
    let o, a;
    li.subVectors(s, n), hi.subVectors(r, n), fr.subVectors(t, n);
    const c = li.dot(fr), l = hi.dot(fr);
    if (c <= 0 && l <= 0)
      return e.copy(n);
    pr.subVectors(t, s);
    const h = li.dot(pr), u = hi.dot(pr);
    if (h >= 0 && u <= h)
      return e.copy(s);
    const p = c * u - h * l;
    if (p <= 0 && c >= 0 && h <= 0)
      return o = c / (c - h), e.copy(n).addScaledVector(li, o);
    mr.subVectors(t, r);
    const f = li.dot(mr), _ = hi.dot(mr);
    if (_ >= 0 && f <= _)
      return e.copy(r);
    const v = f * l - c * _;
    if (v <= 0 && l >= 0 && _ <= 0)
      return a = l / (l - _), e.copy(n).addScaledVector(hi, a);
    const m = h * _ - f * u;
    if (m <= 0 && u - h >= 0 && f - _ >= 0)
      return Aa.subVectors(r, s), a = (u - h) / (u - h + (f - _)), e.copy(s).addScaledVector(Aa, a);
    const d = 1 / (m + v + p);
    return o = v * d, a = p * d, e.copy(n).addScaledVector(li, o).addScaledVector(hi, a);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const tl = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, An = { h: 0, s: 0, l: 0 }, _s = { h: 0, s: 0, l: 0 };
function xr(i, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i;
}
class Wt {
  constructor(t, e, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else
      this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Ge) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, jt.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, s = jt.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, jt.toWorkingColorSpace(this, s), this;
  }
  setHSL(t, e, n, s = jt.workingColorSpace) {
    if (t = xh(t, 1), e = we(e, 0, 1), n = we(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, o = 2 * n - r;
      this.r = xr(o, r, t + 1 / 3), this.g = xr(o, r, t), this.b = xr(o, r, t - 1 / 3);
    }
    return jt.toWorkingColorSpace(this, s), this;
  }
  setStyle(t, e = Ge) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const o = s[1], a = s[2];
      switch (o) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(255, parseInt(r[1], 10)) / 255,
              Math.min(255, parseInt(r[2], 10)) / 255,
              Math.min(255, parseInt(r[3], 10)) / 255,
              e
            );
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setRGB(
              Math.min(100, parseInt(r[1], 10)) / 100,
              Math.min(100, parseInt(r[2], 10)) / 100,
              Math.min(100, parseInt(r[3], 10)) / 100,
              e
            );
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))
            return n(r[4]), this.setHSL(
              parseFloat(r[1]) / 360,
              parseFloat(r[2]) / 100,
              parseFloat(r[3]) / 100,
              e
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = s[1], o = r.length;
      if (o === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          e
        );
      if (o === 6)
        return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0)
      return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Ge) {
    const n = tl[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = vn(t.r), this.g = vn(t.g), this.b = vn(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = bi(t.r), this.g = bi(t.g), this.b = bi(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Ge) {
    return jt.fromWorkingColorSpace(Ee.copy(this), t), Math.round(we(Ee.r * 255, 0, 255)) * 65536 + Math.round(we(Ee.g * 255, 0, 255)) * 256 + Math.round(we(Ee.b * 255, 0, 255));
  }
  getHexString(t = Ge) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = jt.workingColorSpace) {
    jt.fromWorkingColorSpace(Ee.copy(this), e);
    const n = Ee.r, s = Ee.g, r = Ee.b, o = Math.max(n, s, r), a = Math.min(n, s, r);
    let c, l;
    const h = (a + o) / 2;
    if (a === o)
      c = 0, l = 0;
    else {
      const u = o - a;
      switch (l = h <= 0.5 ? u / (o + a) : u / (2 - o - a), o) {
        case n:
          c = (s - r) / u + (s < r ? 6 : 0);
          break;
        case s:
          c = (r - n) / u + 2;
          break;
        case r:
          c = (n - s) / u + 4;
          break;
      }
      c /= 6;
    }
    return t.h = c, t.s = l, t.l = h, t;
  }
  getRGB(t, e = jt.workingColorSpace) {
    return jt.fromWorkingColorSpace(Ee.copy(this), e), t.r = Ee.r, t.g = Ee.g, t.b = Ee.b, t;
  }
  getStyle(t = Ge) {
    jt.fromWorkingColorSpace(Ee.copy(this), t);
    const e = Ee.r, n = Ee.g, s = Ee.b;
    return t !== Ge ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(An), this.setHSL(An.h + t, An.s + e, An.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(An), t.getHSL(_s);
    const n = nr(An.h, _s.h, e), s = nr(An.s, _s.s, e), r = nr(An.l, _s.l, e);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, n = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * s, this.g = r[1] * e + r[4] * n + r[7] * s, this.b = r[2] * e + r[5] * n + r[8] * s, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Ee = /* @__PURE__ */ new Wt();
Wt.NAMES = tl;
let Oh = 0;
class Fi extends Zn {
  static get type() {
    return "Material";
  }
  get type() {
    return this.constructor.type;
  }
  set type(t) {
  }
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Oh++ }), this.uuid = ss(), this.name = "", this.blending = yi, this.side = In, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = kr, this.blendDst = Gr, this.blendEquation = Vn, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Wt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = wi, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = la, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = ei, this.stencilZFail = ei, this.stencilZPass = ei, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  // onBeforeRender and onBeforeCompile only supported in WebGLRenderer
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const n = t[e];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const s = this[e];
        if (s === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[e] = n;
      }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== yi && (n.blending = this.blending), this.side !== In && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== kr && (n.blendSrc = this.blendSrc), this.blendDst !== Gr && (n.blendDst = this.blendDst), this.blendEquation !== Vn && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== wi && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== la && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== ei && (n.stencilFail = this.stencilFail), this.stencilZFail !== ei && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== ei && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function s(r) {
      const o = [];
      for (const a in r) {
        const c = r[a];
        delete c.metadata, o.push(c);
      }
      return o;
    }
    if (e) {
      const r = s(t.textures), o = s(t.images);
      r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let n = null;
    if (e !== null) {
      const s = e.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r)
        n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  onBuild() {
    console.warn("Material: onBuild() has been removed.");
  }
}
class $n extends Fi {
  static get type() {
    return "MeshBasicMaterial";
  }
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.color = new Wt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new on(), this.combine = Oc, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const pe = /* @__PURE__ */ new L(), gs = /* @__PURE__ */ new It();
class Re {
  constructor(t, e, n = !1) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = ha, this.updateRanges = [], this.gpuType = sn, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        gs.fromBufferAttribute(this, e), gs.applyMatrix3(t), this.setXY(e, gs.x, gs.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        pe.fromBufferAttribute(this, e), pe.applyMatrix3(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      pe.fromBufferAttribute(this, e), pe.applyMatrix4(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      pe.fromBufferAttribute(this, e), pe.applyNormalMatrix(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      pe.fromBufferAttribute(this, e), pe.transformDirection(t), this.setXYZ(e, pe.x, pe.y, pe.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = Hi(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = Le(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = Hi(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = Le(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = Hi(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = Le(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = Hi(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = Le(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = Hi(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = Le(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = Le(e, this.array), n = Le(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = Le(e, this.array), n = Le(n, this.array), s = Le(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = Le(e, this.array), n = Le(n, this.array), s = Le(s, this.array), r = Le(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== ha && (t.usage = this.usage), t;
  }
}
class el extends Re {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class nl extends Re {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class fe extends Re {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let Bh = 0;
const ke = /* @__PURE__ */ new ie(), Mr = /* @__PURE__ */ new me(), ui = /* @__PURE__ */ new L(), Be = /* @__PURE__ */ new Jn(), Wi = /* @__PURE__ */ new Jn(), Me = /* @__PURE__ */ new L();
class Ce extends Zn {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Bh++ }), this.uuid = ss(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new ($c(t) ? nl : el)(t, 1) : this.index = t, this;
  }
  setIndirect(t) {
    return this.indirect = t, this;
  }
  getIndirect() {
    return this.indirect;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({
      start: t,
      count: e,
      materialIndex: n
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const r = new zt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return ke.makeRotationFromQuaternion(t), this.applyMatrix4(ke), this;
  }
  rotateX(t) {
    return ke.makeRotationX(t), this.applyMatrix4(ke), this;
  }
  rotateY(t) {
    return ke.makeRotationY(t), this.applyMatrix4(ke), this;
  }
  rotateZ(t) {
    return ke.makeRotationZ(t), this.applyMatrix4(ke), this;
  }
  translate(t, e, n) {
    return ke.makeTranslation(t, e, n), this.applyMatrix4(ke), this;
  }
  scale(t, e, n) {
    return ke.makeScale(t, e, n), this.applyMatrix4(ke), this;
  }
  lookAt(t) {
    return Mr.lookAt(t), Mr.updateMatrix(), this.applyMatrix4(Mr.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(ui).negate(), this.translate(ui.x, ui.y, ui.z), this;
  }
  setFromPoints(t) {
    const e = this.getAttribute("position");
    if (e === void 0) {
      const n = [];
      for (let s = 0, r = t.length; s < r; s++) {
        const o = t[s];
        n.push(o.x, o.y, o.z || 0);
      }
      this.setAttribute("position", new fe(n, 3));
    } else {
      for (let n = 0, s = e.count; n < s; n++) {
        const r = t[n];
        e.setXYZ(n, r.x, r.y, r.z || 0);
      }
      t.length > e.count && console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), e.needsUpdate = !0;
    }
    return this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Jn());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(
        new L(-1 / 0, -1 / 0, -1 / 0),
        new L(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, s = e.length; n < s; n++) {
          const r = e[n];
          Be.setFromBufferAttribute(r), this.morphTargetsRelative ? (Me.addVectors(this.boundingBox.min, Be.min), this.boundingBox.expandByPoint(Me), Me.addVectors(this.boundingBox.max, Be.max), this.boundingBox.expandByPoint(Me)) : (this.boundingBox.expandByPoint(Be.min), this.boundingBox.expandByPoint(Be.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Ni());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new L(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if (Be.setFromBufferAttribute(t), e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r];
          Wi.setFromBufferAttribute(a), this.morphTargetsRelative ? (Me.addVectors(Be.min, Wi.min), Be.expandByPoint(Me), Me.addVectors(Be.max, Wi.max), Be.expandByPoint(Me)) : (Be.expandByPoint(Wi.min), Be.expandByPoint(Wi.max));
        }
      Be.getCenter(n);
      let s = 0;
      for (let r = 0, o = t.count; r < o; r++)
        Me.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(Me));
      if (e)
        for (let r = 0, o = e.length; r < o; r++) {
          const a = e[r], c = this.morphTargetsRelative;
          for (let l = 0, h = a.count; l < h; l++)
            Me.fromBufferAttribute(a, l), c && (ui.fromBufferAttribute(t, l), Me.add(ui)), s = Math.max(s, n.distanceToSquared(Me));
        }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = e.position, s = e.normal, r = e.uv;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Re(new Float32Array(4 * n.count), 4));
    const o = this.getAttribute("tangent"), a = [], c = [];
    for (let C = 0; C < n.count; C++)
      a[C] = new L(), c[C] = new L();
    const l = new L(), h = new L(), u = new L(), p = new It(), f = new It(), _ = new It(), v = new L(), m = new L();
    function d(C, y, x) {
      l.fromBufferAttribute(n, C), h.fromBufferAttribute(n, y), u.fromBufferAttribute(n, x), p.fromBufferAttribute(r, C), f.fromBufferAttribute(r, y), _.fromBufferAttribute(r, x), h.sub(l), u.sub(l), f.sub(p), _.sub(p);
      const P = 1 / (f.x * _.y - _.x * f.y);
      isFinite(P) && (v.copy(h).multiplyScalar(_.y).addScaledVector(u, -f.y).multiplyScalar(P), m.copy(u).multiplyScalar(f.x).addScaledVector(h, -_.x).multiplyScalar(P), a[C].add(v), a[y].add(v), a[x].add(v), c[C].add(m), c[y].add(m), c[x].add(m));
    }
    let E = this.groups;
    E.length === 0 && (E = [{
      start: 0,
      count: t.count
    }]);
    for (let C = 0, y = E.length; C < y; ++C) {
      const x = E[C], P = x.start, B = x.count;
      for (let O = P, z = P + B; O < z; O += 3)
        d(
          t.getX(O + 0),
          t.getX(O + 1),
          t.getX(O + 2)
        );
    }
    const S = new L(), g = new L(), R = new L(), T = new L();
    function w(C) {
      R.fromBufferAttribute(s, C), T.copy(R);
      const y = a[C];
      S.copy(y), S.sub(R.multiplyScalar(R.dot(y))).normalize(), g.crossVectors(T, y);
      const P = g.dot(c[C]) < 0 ? -1 : 1;
      o.setXYZW(C, S.x, S.y, S.z, P);
    }
    for (let C = 0, y = E.length; C < y; ++C) {
      const x = E[C], P = x.start, B = x.count;
      for (let O = P, z = P + B; O < z; O += 3)
        w(t.getX(O + 0)), w(t.getX(O + 1)), w(t.getX(O + 2));
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Re(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let p = 0, f = n.count; p < f; p++)
          n.setXYZ(p, 0, 0, 0);
      const s = new L(), r = new L(), o = new L(), a = new L(), c = new L(), l = new L(), h = new L(), u = new L();
      if (t)
        for (let p = 0, f = t.count; p < f; p += 3) {
          const _ = t.getX(p + 0), v = t.getX(p + 1), m = t.getX(p + 2);
          s.fromBufferAttribute(e, _), r.fromBufferAttribute(e, v), o.fromBufferAttribute(e, m), h.subVectors(o, r), u.subVectors(s, r), h.cross(u), a.fromBufferAttribute(n, _), c.fromBufferAttribute(n, v), l.fromBufferAttribute(n, m), a.add(h), c.add(h), l.add(h), n.setXYZ(_, a.x, a.y, a.z), n.setXYZ(v, c.x, c.y, c.z), n.setXYZ(m, l.x, l.y, l.z);
        }
      else
        for (let p = 0, f = e.count; p < f; p += 3)
          s.fromBufferAttribute(e, p + 0), r.fromBufferAttribute(e, p + 1), o.fromBufferAttribute(e, p + 2), h.subVectors(o, r), u.subVectors(s, r), h.cross(u), n.setXYZ(p + 0, h.x, h.y, h.z), n.setXYZ(p + 1, h.x, h.y, h.z), n.setXYZ(p + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      Me.fromBufferAttribute(t, e), Me.normalize(), t.setXYZ(e, Me.x, Me.y, Me.z);
  }
  toNonIndexed() {
    function t(a, c) {
      const l = a.array, h = a.itemSize, u = a.normalized, p = new l.constructor(c.length * h);
      let f = 0, _ = 0;
      for (let v = 0, m = c.length; v < m; v++) {
        a.isInterleavedBufferAttribute ? f = c[v] * a.data.stride + a.offset : f = c[v] * h;
        for (let d = 0; d < h; d++)
          p[_++] = l[f++];
      }
      return new Re(p, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new Ce(), n = this.index.array, s = this.attributes;
    for (const a in s) {
      const c = s[a], l = t(c, n);
      e.setAttribute(a, l);
    }
    const r = this.morphAttributes;
    for (const a in r) {
      const c = [], l = r[a];
      for (let h = 0, u = l.length; h < u; h++) {
        const p = l[h], f = t(p, n);
        c.push(f);
      }
      e.morphAttributes[a] = c;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const o = this.groups;
    for (let a = 0, c = o.length; a < c; a++) {
      const l = o[a];
      e.addGroup(l.start, l.count, l.materialIndex);
    }
    return e;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const c = this.parameters;
      for (const l in c)
        c[l] !== void 0 && (t[l] = c[l]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const n = this.attributes;
    for (const c in n) {
      const l = n[c];
      t.data.attributes[c] = l.toJSON(t.data);
    }
    const s = {};
    let r = !1;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], h = [];
      for (let u = 0, p = l.length; u < p; u++) {
        const f = l[u];
        h.push(f.toJSON(t.data));
      }
      h.length > 0 && (s[c] = h, r = !0);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const o = this.groups;
    o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
    const a = this.boundingSphere;
    return a !== null && (t.data.boundingSphere = {
      center: a.center.toArray(),
      radius: a.radius
    }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const n = t.index;
    n !== null && this.setIndex(n.clone(e));
    const s = t.attributes;
    for (const l in s) {
      const h = s[l];
      this.setAttribute(l, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const l in r) {
      const h = [], u = r[l];
      for (let p = 0, f = u.length; p < f; p++)
        h.push(u[p].clone(e));
      this.morphAttributes[l] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const o = t.groups;
    for (let l = 0, h = o.length; l < h; l++) {
      const u = o[l];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const a = t.boundingBox;
    a !== null && (this.boundingBox = a.clone());
    const c = t.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const wa = /* @__PURE__ */ new ie(), On = /* @__PURE__ */ new Ho(), vs = /* @__PURE__ */ new Ni(), Ra = /* @__PURE__ */ new L(), xs = /* @__PURE__ */ new L(), Ms = /* @__PURE__ */ new L(), Ss = /* @__PURE__ */ new L(), Sr = /* @__PURE__ */ new L(), ys = /* @__PURE__ */ new L(), Ca = /* @__PURE__ */ new L(), Es = /* @__PURE__ */ new L();
class ge extends me {
  constructor(t = new Ce(), e = new $n()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, o = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    const a = this.morphTargetInfluences;
    if (r && a) {
      ys.set(0, 0, 0);
      for (let c = 0, l = r.length; c < l; c++) {
        const h = a[c], u = r[c];
        h !== 0 && (Sr.fromBufferAttribute(u, t), o ? ys.addScaledVector(Sr, h) : ys.addScaledVector(Sr.sub(e), h));
      }
      e.add(ys);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), vs.copy(n.boundingSphere), vs.applyMatrix4(r), On.copy(t.ray).recast(t.near), !(vs.containsPoint(On.origin) === !1 && (On.intersectSphere(vs, Ra) === null || On.origin.distanceToSquared(Ra) > (t.far - t.near) ** 2)) && (wa.copy(r).invert(), On.copy(t.ray).applyMatrix4(wa), !(n.boundingBox !== null && On.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, On)));
  }
  _computeIntersections(t, e, n) {
    let s;
    const r = this.geometry, o = this.material, a = r.index, c = r.attributes.position, l = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, p = r.groups, f = r.drawRange;
    if (a !== null)
      if (Array.isArray(o))
        for (let _ = 0, v = p.length; _ < v; _++) {
          const m = p[_], d = o[m.materialIndex], E = Math.max(m.start, f.start), S = Math.min(a.count, Math.min(m.start + m.count, f.start + f.count));
          for (let g = E, R = S; g < R; g += 3) {
            const T = a.getX(g), w = a.getX(g + 1), C = a.getX(g + 2);
            s = bs(this, d, t, n, l, h, u, T, w, C), s && (s.faceIndex = Math.floor(g / 3), s.face.materialIndex = m.materialIndex, e.push(s));
          }
        }
      else {
        const _ = Math.max(0, f.start), v = Math.min(a.count, f.start + f.count);
        for (let m = _, d = v; m < d; m += 3) {
          const E = a.getX(m), S = a.getX(m + 1), g = a.getX(m + 2);
          s = bs(this, o, t, n, l, h, u, E, S, g), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
    else if (c !== void 0)
      if (Array.isArray(o))
        for (let _ = 0, v = p.length; _ < v; _++) {
          const m = p[_], d = o[m.materialIndex], E = Math.max(m.start, f.start), S = Math.min(c.count, Math.min(m.start + m.count, f.start + f.count));
          for (let g = E, R = S; g < R; g += 3) {
            const T = g, w = g + 1, C = g + 2;
            s = bs(this, d, t, n, l, h, u, T, w, C), s && (s.faceIndex = Math.floor(g / 3), s.face.materialIndex = m.materialIndex, e.push(s));
          }
        }
      else {
        const _ = Math.max(0, f.start), v = Math.min(c.count, f.start + f.count);
        for (let m = _, d = v; m < d; m += 3) {
          const E = m, S = m + 1, g = m + 2;
          s = bs(this, o, t, n, l, h, u, E, S, g), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
  }
}
function zh(i, t, e, n, s, r, o, a) {
  let c;
  if (t.side === Ne ? c = n.intersectTriangle(o, r, s, !0, a) : c = n.intersectTriangle(s, r, o, t.side === In, a), c === null) return null;
  Es.copy(a), Es.applyMatrix4(i.matrixWorld);
  const l = e.ray.origin.distanceTo(Es);
  return l < e.near || l > e.far ? null : {
    distance: l,
    point: Es.clone(),
    object: i
  };
}
function bs(i, t, e, n, s, r, o, a, c, l) {
  i.getVertexPosition(a, xs), i.getVertexPosition(c, Ms), i.getVertexPosition(l, Ss);
  const h = zh(i, t, e, n, xs, Ms, Ss, Ca);
  if (h) {
    const u = new L();
    $e.getBarycoord(Ca, xs, Ms, Ss, u), s && (h.uv = $e.getInterpolatedAttribute(s, a, c, l, u, new It())), r && (h.uv1 = $e.getInterpolatedAttribute(r, a, c, l, u, new It())), o && (h.normal = $e.getInterpolatedAttribute(o, a, c, l, u, new L()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const p = {
      a,
      b: c,
      c: l,
      normal: new L(),
      materialIndex: 0
    };
    $e.getNormal(xs, Ms, Ss, p.normal), h.face = p, h.barycoord = u;
  }
  return h;
}
class rs extends Ce {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: s,
      heightSegments: r,
      depthSegments: o
    };
    const a = this;
    s = Math.floor(s), r = Math.floor(r), o = Math.floor(o);
    const c = [], l = [], h = [], u = [];
    let p = 0, f = 0;
    _("z", "y", "x", -1, -1, n, e, t, o, r, 0), _("z", "y", "x", 1, -1, n, e, -t, o, r, 1), _("x", "z", "y", 1, 1, t, n, e, s, o, 2), _("x", "z", "y", 1, -1, t, n, -e, s, o, 3), _("x", "y", "z", 1, -1, t, e, n, s, r, 4), _("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(c), this.setAttribute("position", new fe(l, 3)), this.setAttribute("normal", new fe(h, 3)), this.setAttribute("uv", new fe(u, 2));
    function _(v, m, d, E, S, g, R, T, w, C, y) {
      const x = g / w, P = R / C, B = g / 2, O = R / 2, z = T / 2, X = w + 1, G = C + 1;
      let Q = 0, V = 0;
      const rt = new L();
      for (let ut = 0; ut < G; ut++) {
        const vt = ut * P - O;
        for (let Tt = 0; Tt < X; Tt++) {
          const At = Tt * x - B;
          rt[v] = At * E, rt[m] = vt * S, rt[d] = z, l.push(rt.x, rt.y, rt.z), rt[v] = 0, rt[m] = 0, rt[d] = T > 0 ? 1 : -1, h.push(rt.x, rt.y, rt.z), u.push(Tt / w), u.push(1 - ut / C), Q += 1;
        }
      }
      for (let ut = 0; ut < C; ut++)
        for (let vt = 0; vt < w; vt++) {
          const Tt = p + vt + X * ut, At = p + vt + X * (ut + 1), q = p + (vt + 1) + X * (ut + 1), et = p + (vt + 1) + X * ut;
          c.push(Tt, At, et), c.push(At, q, et), V += 6;
        }
      a.addGroup(f, V, y), f += V, p += Q;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new rs(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function Li(i) {
  const t = {};
  for (const e in i) {
    t[e] = {};
    for (const n in i[e]) {
      const s = i[e][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s;
    }
  }
  return t;
}
function Te(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = Li(i[e]);
    for (const s in n)
      t[s] = n[s];
  }
  return t;
}
function Hh(i) {
  const t = [];
  for (let e = 0; e < i.length; e++)
    t.push(i[e].clone());
  return t;
}
function il(i) {
  const t = i.getRenderTarget();
  return t === null ? i.outputColorSpace : t.isXRRenderTarget === !0 ? t.texture.colorSpace : jt.workingColorSpace;
}
const kh = { clone: Li, merge: Te };
var Gh = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Vh = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class an extends Fi {
  static get type() {
    return "ShaderMaterial";
  }
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Gh, this.fragmentShader = Vh, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      clipCullDistance: !1,
      // set to use vertex shader clipping
      multiDraw: !1
      // set to use vertex shader multi_draw / enable gl_DrawID
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = Li(t.uniforms), this.uniformsGroups = Hh(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const s in this.uniforms) {
      const o = this.uniforms[s].value;
      o && o.isTexture ? e.uniforms[s] = {
        type: "t",
        value: o.toJSON(t).uuid
      } : o && o.isColor ? e.uniforms[s] = {
        type: "c",
        value: o.getHex()
      } : o && o.isVector2 ? e.uniforms[s] = {
        type: "v2",
        value: o.toArray()
      } : o && o.isVector3 ? e.uniforms[s] = {
        type: "v3",
        value: o.toArray()
      } : o && o.isVector4 ? e.uniforms[s] = {
        type: "v4",
        value: o.toArray()
      } : o && o.isMatrix3 ? e.uniforms[s] = {
        type: "m3",
        value: o.toArray()
      } : o && o.isMatrix4 ? e.uniforms[s] = {
        type: "m4",
        value: o.toArray()
      } : e.uniforms[s] = {
        value: o
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const s in this.extensions)
      this.extensions[s] === !0 && (n[s] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class sl extends me {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new ie(), this.projectionMatrix = new ie(), this.projectionMatrixInverse = new ie(), this.coordinateSystem = gn;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const wn = /* @__PURE__ */ new L(), Pa = /* @__PURE__ */ new It(), Da = /* @__PURE__ */ new It();
class Ve extends sl {
  constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current .filmGauge.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = Ro * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(Hs * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return Ro * 2 * Math.atan(
      Math.tan(Hs * 0.5 * this.fov) / this.zoom
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Computes the 2D bounds of the camera's viewable rectangle at a given distance along the viewing direction.
   * Sets minTarget and maxTarget to the coordinates of the lower-left and upper-right corners of the view rectangle.
   */
  getViewBounds(t, e, n) {
    wn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), e.set(wn.x, wn.y).multiplyScalar(-t / wn.z), wn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(wn.x, wn.y).multiplyScalar(-t / wn.z);
  }
  /**
   * Computes the width and height of the camera's viewable rectangle at a given distance along the viewing direction.
   * Copies the result into the target Vector2, where x is width and y is height.
   */
  getViewSize(t, e) {
    return this.getViewBounds(t, Pa, Da), e.subVectors(Da, Pa);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *
   * then for each monitor you would call it like this
   *
   *   const w = 1920;
   *   const h = 1080;
   *   const fullWidth = w * 3;
   *   const fullHeight = h * 2;
   *
   *   --A--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   *   --B--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   *   --C--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   *   --D--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   *   --E--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   *   --F--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   *
   *   Note there is no reason monitors have to be the same size or in a grid.
   */
  setViewOffset(t, e, n, s, r, o) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(Hs * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s;
    const o = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = o.fullWidth, l = o.fullHeight;
      r += o.offsetX * s / c, e -= o.offsetY * n / l, s *= o.width / c, n *= o.height / l;
    }
    const a = this.filmOffset;
    a !== 0 && (r += t * a / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const di = -90, fi = 1;
class Wh extends me {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new Ve(di, fi, t, e);
    s.layers = this.layers, this.add(s);
    const r = new Ve(di, fi, t, e);
    r.layers = this.layers, this.add(r);
    const o = new Ve(di, fi, t, e);
    o.layers = this.layers, this.add(o);
    const a = new Ve(di, fi, t, e);
    a.layers = this.layers, this.add(a);
    const c = new Ve(di, fi, t, e);
    c.layers = this.layers, this.add(c);
    const l = new Ve(di, fi, t, e);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, s, r, o, a, c] = e;
    for (const l of e) this.remove(l);
    if (t === gn)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), o.up.set(0, 0, 1), o.lookAt(0, -1, 0), a.up.set(0, 1, 0), a.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (t === Vs)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), o.up.set(0, 0, -1), o.lookAt(0, -1, 0), a.up.set(0, -1, 0), a.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const l of e)
      this.add(l), l.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, o, a, c, l, h] = this.children, u = t.getRenderTarget(), p = t.getActiveCubeFace(), f = t.getActiveMipmapLevel(), _ = t.xr.enabled;
    t.xr.enabled = !1;
    const v = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, o), t.setRenderTarget(n, 2, s), t.render(e, a), t.setRenderTarget(n, 3, s), t.render(e, c), t.setRenderTarget(n, 4, s), t.render(e, l), n.texture.generateMipmaps = v, t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(u, p, f), t.xr.enabled = _, n.texture.needsPMREMUpdate = !0;
  }
}
class rl extends be {
  constructor(t, e, n, s, r, o, a, c, l, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : Ri, super(t, e, n, s, r, o, a, c, l, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class Xh extends jn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    this.texture = new rl(s, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : nn;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, s = new rs(5, 5, 5), r = new an({
      name: "CubemapFromEquirect",
      uniforms: Li(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: Ne,
      blending: Dn
    });
    r.uniforms.tEquirect.value = e;
    const o = new ge(s, r), a = e.minFilter;
    return e.minFilter === qn && (e.minFilter = nn), new Wh(1, 10, this).update(t, o), e.minFilter = a, o.geometry.dispose(), o.material.dispose(), this;
  }
  clear(t, e, n, s) {
    const r = t.getRenderTarget();
    for (let o = 0; o < 6; o++)
      t.setRenderTarget(this, o), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}
const yr = /* @__PURE__ */ new L(), qh = /* @__PURE__ */ new L(), Yh = /* @__PURE__ */ new zt();
class Rn {
  constructor(t = new L(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, s) {
    return this.normal.set(t, e, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    const s = yr.subVectors(n, e).cross(qh.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    const n = t.delta(yr), s = this.normal.dot(n);
    if (s === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / s;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const n = e || Yh.getNormalMatrix(t), s = this.coplanarPoint(yr).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Bn = /* @__PURE__ */ new Ni(), Ts = /* @__PURE__ */ new L();
class ko {
  constructor(t = new Rn(), e = new Rn(), n = new Rn(), s = new Rn(), r = new Rn(), o = new Rn()) {
    this.planes = [t, e, n, s, r, o];
  }
  set(t, e, n, s, r, o) {
    const a = this.planes;
    return a[0].copy(t), a[1].copy(e), a[2].copy(n), a[3].copy(s), a[4].copy(r), a[5].copy(o), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = gn) {
    const n = this.planes, s = t.elements, r = s[0], o = s[1], a = s[2], c = s[3], l = s[4], h = s[5], u = s[6], p = s[7], f = s[8], _ = s[9], v = s[10], m = s[11], d = s[12], E = s[13], S = s[14], g = s[15];
    if (n[0].setComponents(c - r, p - l, m - f, g - d).normalize(), n[1].setComponents(c + r, p + l, m + f, g + d).normalize(), n[2].setComponents(c + o, p + h, m + _, g + E).normalize(), n[3].setComponents(c - o, p - h, m - _, g - E).normalize(), n[4].setComponents(c - a, p - u, m - v, g - S).normalize(), e === gn)
      n[5].setComponents(c + a, p + u, m + v, g + S).normalize();
    else if (e === Vs)
      n[5].setComponents(a, u, v, S).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(Bn);
  }
  intersectsSprite(t) {
    return Bn.center.set(0, 0, 0), Bn.radius = 0.7071067811865476, Bn.applyMatrix4(t.matrixWorld), this.intersectsSphere(Bn);
  }
  intersectsSphere(t) {
    const e = this.planes, n = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++)
      if (e[r].distanceToPoint(n) < s)
        return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const s = e[n];
      if (Ts.x = s.normal.x > 0 ? t.max.x : t.min.x, Ts.y = s.normal.y > 0 ? t.max.y : t.min.y, Ts.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(Ts) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      if (e[n].distanceToPoint(t) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
function ol() {
  let i = null, t = !1, e = null, n = null;
  function s(r, o) {
    e(r, o), n = i.requestAnimationFrame(s);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = i.requestAnimationFrame(s), t = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(r) {
      e = r;
    },
    setContext: function(r) {
      i = r;
    }
  };
}
function jh(i) {
  const t = /* @__PURE__ */ new WeakMap();
  function e(a, c) {
    const l = a.array, h = a.usage, u = l.byteLength, p = i.createBuffer();
    i.bindBuffer(c, p), i.bufferData(c, l, h), a.onUploadCallback();
    let f;
    if (l instanceof Float32Array)
      f = i.FLOAT;
    else if (l instanceof Uint16Array)
      a.isFloat16BufferAttribute ? f = i.HALF_FLOAT : f = i.UNSIGNED_SHORT;
    else if (l instanceof Int16Array)
      f = i.SHORT;
    else if (l instanceof Uint32Array)
      f = i.UNSIGNED_INT;
    else if (l instanceof Int32Array)
      f = i.INT;
    else if (l instanceof Int8Array)
      f = i.BYTE;
    else if (l instanceof Uint8Array)
      f = i.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray)
      f = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return {
      buffer: p,
      type: f,
      bytesPerElement: l.BYTES_PER_ELEMENT,
      version: a.version,
      size: u
    };
  }
  function n(a, c, l) {
    const h = c.array, u = c.updateRanges;
    if (i.bindBuffer(l, a), u.length === 0)
      i.bufferSubData(l, 0, h);
    else {
      u.sort((f, _) => f.start - _.start);
      let p = 0;
      for (let f = 1; f < u.length; f++) {
        const _ = u[p], v = u[f];
        v.start <= _.start + _.count + 1 ? _.count = Math.max(
          _.count,
          v.start + v.count - _.start
        ) : (++p, u[p] = v);
      }
      u.length = p + 1;
      for (let f = 0, _ = u.length; f < _; f++) {
        const v = u[f];
        i.bufferSubData(
          l,
          v.start * h.BYTES_PER_ELEMENT,
          h,
          v.start,
          v.count
        );
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(a) {
    return a.isInterleavedBufferAttribute && (a = a.data), t.get(a);
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    const c = t.get(a);
    c && (i.deleteBuffer(c.buffer), t.delete(a));
  }
  function o(a, c) {
    if (a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute) {
      const h = t.get(a);
      (!h || h.version < a.version) && t.set(a, {
        buffer: a.buffer,
        type: a.type,
        bytesPerElement: a.elementSize,
        version: a.version
      });
      return;
    }
    const l = t.get(a);
    if (l === void 0)
      t.set(a, e(a, c));
    else if (l.version < a.version) {
      if (l.size !== a.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      n(l.buffer, a, c), l.version = a.version;
    }
  }
  return {
    get: s,
    remove: r,
    update: o
  };
}
class $s extends Ce {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: s
    };
    const r = t / 2, o = e / 2, a = Math.floor(n), c = Math.floor(s), l = a + 1, h = c + 1, u = t / a, p = e / c, f = [], _ = [], v = [], m = [];
    for (let d = 0; d < h; d++) {
      const E = d * p - o;
      for (let S = 0; S < l; S++) {
        const g = S * u - r;
        _.push(g, -E, 0), v.push(0, 0, 1), m.push(S / a), m.push(1 - d / c);
      }
    }
    for (let d = 0; d < c; d++)
      for (let E = 0; E < a; E++) {
        const S = E + l * d, g = E + l * (d + 1), R = E + 1 + l * (d + 1), T = E + 1 + l * d;
        f.push(S, g, T), f.push(g, R, T);
      }
    this.setIndex(f), this.setAttribute("position", new fe(_, 3)), this.setAttribute("normal", new fe(v, 3)), this.setAttribute("uv", new fe(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new $s(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var Kh = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, $h = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Zh = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, Jh = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Qh = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, tu = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, eu = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, nu = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, iu = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`, su = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, ru = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, ou = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, au = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, cu = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, lu = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, hu = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, uu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, du = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, fu = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, pu = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, mu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, _u = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`, gu = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`, vu = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, xu = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Mu = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Su = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, yu = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, Eu = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, bu = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, Tu = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Au = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, wu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Ru = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Cu = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Pu = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Du = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, Lu = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Iu = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, Uu = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Nu = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Fu = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Ou = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Bu = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, zu = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Hu = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, ku = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, Gu = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Vu = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Wu = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Xu = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, qu = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, Yu = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, ju = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, Ku = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, $u = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Zu = `#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, Ju = `#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Qu = `#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, td = `#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, ed = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, nd = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, id = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, sd = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, rd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, od = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, ad = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, cd = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, ld = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, hd = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, ud = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, dd = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, fd = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, pd = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, md = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, _d = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, gd = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, vd = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, xd = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Md = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Sd = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, yd = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Ed = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, bd = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Td = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Ad = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, wd = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Rd = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Cd = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Pd = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`, Dd = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, Ld = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, Id = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Ud = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Nd = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Fd = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Od = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, Bd = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, zd = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Hd = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, kd = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Gd = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, Vd = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, Wd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Xd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, qd = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Yd = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const jd = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, Kd = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, $d = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Zd = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Jd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Qd = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, tf = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, ef = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, nf = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, sf = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, rf = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, of = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, af = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, cf = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, lf = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, hf = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, uf = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, df = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, ff = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, pf = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, mf = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, _f = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, gf = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, vf = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, xf = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Mf = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Sf = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, yf = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Ef = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, bf = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Tf = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Af = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, wf = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Rf = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Gt = {
  alphahash_fragment: Kh,
  alphahash_pars_fragment: $h,
  alphamap_fragment: Zh,
  alphamap_pars_fragment: Jh,
  alphatest_fragment: Qh,
  alphatest_pars_fragment: tu,
  aomap_fragment: eu,
  aomap_pars_fragment: nu,
  batching_pars_vertex: iu,
  batching_vertex: su,
  begin_vertex: ru,
  beginnormal_vertex: ou,
  bsdfs: au,
  iridescence_fragment: cu,
  bumpmap_pars_fragment: lu,
  clipping_planes_fragment: hu,
  clipping_planes_pars_fragment: uu,
  clipping_planes_pars_vertex: du,
  clipping_planes_vertex: fu,
  color_fragment: pu,
  color_pars_fragment: mu,
  color_pars_vertex: _u,
  color_vertex: gu,
  common: vu,
  cube_uv_reflection_fragment: xu,
  defaultnormal_vertex: Mu,
  displacementmap_pars_vertex: Su,
  displacementmap_vertex: yu,
  emissivemap_fragment: Eu,
  emissivemap_pars_fragment: bu,
  colorspace_fragment: Tu,
  colorspace_pars_fragment: Au,
  envmap_fragment: wu,
  envmap_common_pars_fragment: Ru,
  envmap_pars_fragment: Cu,
  envmap_pars_vertex: Pu,
  envmap_physical_pars_fragment: ku,
  envmap_vertex: Du,
  fog_vertex: Lu,
  fog_pars_vertex: Iu,
  fog_fragment: Uu,
  fog_pars_fragment: Nu,
  gradientmap_pars_fragment: Fu,
  lightmap_pars_fragment: Ou,
  lights_lambert_fragment: Bu,
  lights_lambert_pars_fragment: zu,
  lights_pars_begin: Hu,
  lights_toon_fragment: Gu,
  lights_toon_pars_fragment: Vu,
  lights_phong_fragment: Wu,
  lights_phong_pars_fragment: Xu,
  lights_physical_fragment: qu,
  lights_physical_pars_fragment: Yu,
  lights_fragment_begin: ju,
  lights_fragment_maps: Ku,
  lights_fragment_end: $u,
  logdepthbuf_fragment: Zu,
  logdepthbuf_pars_fragment: Ju,
  logdepthbuf_pars_vertex: Qu,
  logdepthbuf_vertex: td,
  map_fragment: ed,
  map_pars_fragment: nd,
  map_particle_fragment: id,
  map_particle_pars_fragment: sd,
  metalnessmap_fragment: rd,
  metalnessmap_pars_fragment: od,
  morphinstance_vertex: ad,
  morphcolor_vertex: cd,
  morphnormal_vertex: ld,
  morphtarget_pars_vertex: hd,
  morphtarget_vertex: ud,
  normal_fragment_begin: dd,
  normal_fragment_maps: fd,
  normal_pars_fragment: pd,
  normal_pars_vertex: md,
  normal_vertex: _d,
  normalmap_pars_fragment: gd,
  clearcoat_normal_fragment_begin: vd,
  clearcoat_normal_fragment_maps: xd,
  clearcoat_pars_fragment: Md,
  iridescence_pars_fragment: Sd,
  opaque_fragment: yd,
  packing: Ed,
  premultiplied_alpha_fragment: bd,
  project_vertex: Td,
  dithering_fragment: Ad,
  dithering_pars_fragment: wd,
  roughnessmap_fragment: Rd,
  roughnessmap_pars_fragment: Cd,
  shadowmap_pars_fragment: Pd,
  shadowmap_pars_vertex: Dd,
  shadowmap_vertex: Ld,
  shadowmask_pars_fragment: Id,
  skinbase_vertex: Ud,
  skinning_pars_vertex: Nd,
  skinning_vertex: Fd,
  skinnormal_vertex: Od,
  specularmap_fragment: Bd,
  specularmap_pars_fragment: zd,
  tonemapping_fragment: Hd,
  tonemapping_pars_fragment: kd,
  transmission_fragment: Gd,
  transmission_pars_fragment: Vd,
  uv_pars_fragment: Wd,
  uv_pars_vertex: Xd,
  uv_vertex: qd,
  worldpos_vertex: Yd,
  background_vert: jd,
  background_frag: Kd,
  backgroundCube_vert: $d,
  backgroundCube_frag: Zd,
  cube_vert: Jd,
  cube_frag: Qd,
  depth_vert: tf,
  depth_frag: ef,
  distanceRGBA_vert: nf,
  distanceRGBA_frag: sf,
  equirect_vert: rf,
  equirect_frag: of,
  linedashed_vert: af,
  linedashed_frag: cf,
  meshbasic_vert: lf,
  meshbasic_frag: hf,
  meshlambert_vert: uf,
  meshlambert_frag: df,
  meshmatcap_vert: ff,
  meshmatcap_frag: pf,
  meshnormal_vert: mf,
  meshnormal_frag: _f,
  meshphong_vert: gf,
  meshphong_frag: vf,
  meshphysical_vert: xf,
  meshphysical_frag: Mf,
  meshtoon_vert: Sf,
  meshtoon_frag: yf,
  points_vert: Ef,
  points_frag: bf,
  shadow_vert: Tf,
  shadow_frag: Af,
  sprite_vert: wf,
  sprite_frag: Rf
}, ct = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Wt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new zt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new zt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  envmap: {
    envMap: { value: null },
    envMapRotation: { value: /* @__PURE__ */ new zt() },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new zt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new zt() },
    normalScale: { value: /* @__PURE__ */ new It(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new zt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new zt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Wt(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowIntensity: 1,
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new Wt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new zt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new zt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Wt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new It(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new zt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new zt() },
    alphaTest: { value: 0 }
  }
}, en = {
  basic: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.specularmap,
      ct.envmap,
      ct.aomap,
      ct.lightmap,
      ct.fog
    ]),
    vertexShader: Gt.meshbasic_vert,
    fragmentShader: Gt.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.specularmap,
      ct.envmap,
      ct.aomap,
      ct.lightmap,
      ct.emissivemap,
      ct.bumpmap,
      ct.normalmap,
      ct.displacementmap,
      ct.fog,
      ct.lights,
      {
        emissive: { value: /* @__PURE__ */ new Wt(0) }
      }
    ]),
    vertexShader: Gt.meshlambert_vert,
    fragmentShader: Gt.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.specularmap,
      ct.envmap,
      ct.aomap,
      ct.lightmap,
      ct.emissivemap,
      ct.bumpmap,
      ct.normalmap,
      ct.displacementmap,
      ct.fog,
      ct.lights,
      {
        emissive: { value: /* @__PURE__ */ new Wt(0) },
        specular: { value: /* @__PURE__ */ new Wt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: Gt.meshphong_vert,
    fragmentShader: Gt.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.envmap,
      ct.aomap,
      ct.lightmap,
      ct.emissivemap,
      ct.bumpmap,
      ct.normalmap,
      ct.displacementmap,
      ct.roughnessmap,
      ct.metalnessmap,
      ct.fog,
      ct.lights,
      {
        emissive: { value: /* @__PURE__ */ new Wt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
      }
    ]),
    vertexShader: Gt.meshphysical_vert,
    fragmentShader: Gt.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.aomap,
      ct.lightmap,
      ct.emissivemap,
      ct.bumpmap,
      ct.normalmap,
      ct.displacementmap,
      ct.gradientmap,
      ct.fog,
      ct.lights,
      {
        emissive: { value: /* @__PURE__ */ new Wt(0) }
      }
    ]),
    vertexShader: Gt.meshtoon_vert,
    fragmentShader: Gt.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.bumpmap,
      ct.normalmap,
      ct.displacementmap,
      ct.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: Gt.meshmatcap_vert,
    fragmentShader: Gt.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Te([
      ct.points,
      ct.fog
    ]),
    vertexShader: Gt.points_vert,
    fragmentShader: Gt.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: Gt.linedashed_vert,
    fragmentShader: Gt.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.displacementmap
    ]),
    vertexShader: Gt.depth_vert,
    fragmentShader: Gt.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.bumpmap,
      ct.normalmap,
      ct.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Gt.meshnormal_vert,
    fragmentShader: Gt.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Te([
      ct.sprite,
      ct.fog
    ]),
    vertexShader: Gt.sprite_vert,
    fragmentShader: Gt.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new zt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: Gt.background_vert,
    fragmentShader: Gt.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 },
      backgroundRotation: { value: /* @__PURE__ */ new zt() }
    },
    vertexShader: Gt.backgroundCube_vert,
    fragmentShader: Gt.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: Gt.cube_vert,
    fragmentShader: Gt.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: Gt.equirect_vert,
    fragmentShader: Gt.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Te([
      ct.common,
      ct.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new L() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: Gt.distanceRGBA_vert,
    fragmentShader: Gt.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Te([
      ct.lights,
      ct.fog,
      {
        color: { value: /* @__PURE__ */ new Wt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: Gt.shadow_vert,
    fragmentShader: Gt.shadow_frag
  }
};
en.physical = {
  uniforms: /* @__PURE__ */ Te([
    en.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new zt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new zt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new It(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new zt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new zt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new zt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Wt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new zt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new zt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new zt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new It() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new zt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Wt(0) },
      specularColor: { value: /* @__PURE__ */ new Wt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new zt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new zt() },
      anisotropyVector: { value: /* @__PURE__ */ new It() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new zt() }
    }
  ]),
  vertexShader: Gt.meshphysical_vert,
  fragmentShader: Gt.meshphysical_frag
};
const As = { r: 0, b: 0, g: 0 }, zn = /* @__PURE__ */ new on(), Cf = /* @__PURE__ */ new ie();
function Pf(i, t, e, n, s, r, o) {
  const a = new Wt(0);
  let c = r === !0 ? 0 : 1, l, h, u = null, p = 0, f = null;
  function _(E) {
    let S = E.isScene === !0 ? E.background : null;
    return S && S.isTexture && (S = (E.backgroundBlurriness > 0 ? e : t).get(S)), S;
  }
  function v(E) {
    let S = !1;
    const g = _(E);
    g === null ? d(a, c) : g && g.isColor && (d(g, 1), S = !0);
    const R = i.xr.getEnvironmentBlendMode();
    R === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, o) : R === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o), (i.autoClear || S) && (n.buffers.depth.setTest(!0), n.buffers.depth.setMask(!0), n.buffers.color.setMask(!0), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
  }
  function m(E, S) {
    const g = _(S);
    g && (g.isCubeTexture || g.mapping === js) ? (h === void 0 && (h = new ge(
      new rs(1, 1, 1),
      new an({
        name: "BackgroundCubeMaterial",
        uniforms: Li(en.backgroundCube.uniforms),
        vertexShader: en.backgroundCube.vertexShader,
        fragmentShader: en.backgroundCube.fragmentShader,
        side: Ne,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(R, T, w) {
      this.matrixWorld.copyPosition(w.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), s.update(h)), zn.copy(S.backgroundRotation), zn.x *= -1, zn.y *= -1, zn.z *= -1, g.isCubeTexture && g.isRenderTargetTexture === !1 && (zn.y *= -1, zn.z *= -1), h.material.uniforms.envMap.value = g, h.material.uniforms.flipEnvMap.value = g.isCubeTexture && g.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = S.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cf.makeRotationFromEuler(zn)), h.material.toneMapped = jt.getTransfer(g.colorSpace) !== Qt, (u !== g || p !== g.version || f !== i.toneMapping) && (h.material.needsUpdate = !0, u = g, p = g.version, f = i.toneMapping), h.layers.enableAll(), E.unshift(h, h.geometry, h.material, 0, 0, null)) : g && g.isTexture && (l === void 0 && (l = new ge(
      new $s(2, 2),
      new an({
        name: "BackgroundMaterial",
        uniforms: Li(en.background.uniforms),
        vertexShader: en.background.vertexShader,
        fragmentShader: en.background.fragmentShader,
        side: In,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), s.update(l)), l.material.uniforms.t2D.value = g, l.material.uniforms.backgroundIntensity.value = S.backgroundIntensity, l.material.toneMapped = jt.getTransfer(g.colorSpace) !== Qt, g.matrixAutoUpdate === !0 && g.updateMatrix(), l.material.uniforms.uvTransform.value.copy(g.matrix), (u !== g || p !== g.version || f !== i.toneMapping) && (l.material.needsUpdate = !0, u = g, p = g.version, f = i.toneMapping), l.layers.enableAll(), E.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function d(E, S) {
    E.getRGB(As, il(i)), n.buffers.color.setClear(As.r, As.g, As.b, S, o);
  }
  return {
    getClearColor: function() {
      return a;
    },
    setClearColor: function(E, S = 1) {
      a.set(E), c = S, d(a, c);
    },
    getClearAlpha: function() {
      return c;
    },
    setClearAlpha: function(E) {
      c = E, d(a, c);
    },
    render: v,
    addToRenderList: m
  };
}
function Df(i, t) {
  const e = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = p(null);
  let r = s, o = !1;
  function a(x, P, B, O, z) {
    let X = !1;
    const G = u(O, B, P);
    r !== G && (r = G, l(r.object)), X = f(x, O, B, z), X && _(x, O, B, z), z !== null && t.update(z, i.ELEMENT_ARRAY_BUFFER), (X || o) && (o = !1, g(x, P, B, O), z !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(z).buffer));
  }
  function c() {
    return i.createVertexArray();
  }
  function l(x) {
    return i.bindVertexArray(x);
  }
  function h(x) {
    return i.deleteVertexArray(x);
  }
  function u(x, P, B) {
    const O = B.wireframe === !0;
    let z = n[x.id];
    z === void 0 && (z = {}, n[x.id] = z);
    let X = z[P.id];
    X === void 0 && (X = {}, z[P.id] = X);
    let G = X[O];
    return G === void 0 && (G = p(c()), X[O] = G), G;
  }
  function p(x) {
    const P = [], B = [], O = [];
    for (let z = 0; z < e; z++)
      P[z] = 0, B[z] = 0, O[z] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: P,
      enabledAttributes: B,
      attributeDivisors: O,
      object: x,
      attributes: {},
      index: null
    };
  }
  function f(x, P, B, O) {
    const z = r.attributes, X = P.attributes;
    let G = 0;
    const Q = B.getAttributes();
    for (const V in Q)
      if (Q[V].location >= 0) {
        const ut = z[V];
        let vt = X[V];
        if (vt === void 0 && (V === "instanceMatrix" && x.instanceMatrix && (vt = x.instanceMatrix), V === "instanceColor" && x.instanceColor && (vt = x.instanceColor)), ut === void 0 || ut.attribute !== vt || vt && ut.data !== vt.data) return !0;
        G++;
      }
    return r.attributesNum !== G || r.index !== O;
  }
  function _(x, P, B, O) {
    const z = {}, X = P.attributes;
    let G = 0;
    const Q = B.getAttributes();
    for (const V in Q)
      if (Q[V].location >= 0) {
        let ut = X[V];
        ut === void 0 && (V === "instanceMatrix" && x.instanceMatrix && (ut = x.instanceMatrix), V === "instanceColor" && x.instanceColor && (ut = x.instanceColor));
        const vt = {};
        vt.attribute = ut, ut && ut.data && (vt.data = ut.data), z[V] = vt, G++;
      }
    r.attributes = z, r.attributesNum = G, r.index = O;
  }
  function v() {
    const x = r.newAttributes;
    for (let P = 0, B = x.length; P < B; P++)
      x[P] = 0;
  }
  function m(x) {
    d(x, 0);
  }
  function d(x, P) {
    const B = r.newAttributes, O = r.enabledAttributes, z = r.attributeDivisors;
    B[x] = 1, O[x] === 0 && (i.enableVertexAttribArray(x), O[x] = 1), z[x] !== P && (i.vertexAttribDivisor(x, P), z[x] = P);
  }
  function E() {
    const x = r.newAttributes, P = r.enabledAttributes;
    for (let B = 0, O = P.length; B < O; B++)
      P[B] !== x[B] && (i.disableVertexAttribArray(B), P[B] = 0);
  }
  function S(x, P, B, O, z, X, G) {
    G === !0 ? i.vertexAttribIPointer(x, P, B, z, X) : i.vertexAttribPointer(x, P, B, O, z, X);
  }
  function g(x, P, B, O) {
    v();
    const z = O.attributes, X = B.getAttributes(), G = P.defaultAttributeValues;
    for (const Q in X) {
      const V = X[Q];
      if (V.location >= 0) {
        let rt = z[Q];
        if (rt === void 0 && (Q === "instanceMatrix" && x.instanceMatrix && (rt = x.instanceMatrix), Q === "instanceColor" && x.instanceColor && (rt = x.instanceColor)), rt !== void 0) {
          const ut = rt.normalized, vt = rt.itemSize, Tt = t.get(rt);
          if (Tt === void 0) continue;
          const At = Tt.buffer, q = Tt.type, et = Tt.bytesPerElement, xt = q === i.INT || q === i.UNSIGNED_INT || rt.gpuType === Io;
          if (rt.isInterleavedBufferAttribute) {
            const at = rt.data, Pt = at.stride, Dt = rt.offset;
            if (at.isInstancedInterleavedBuffer) {
              for (let Ht = 0; Ht < V.locationSize; Ht++)
                d(V.location + Ht, at.meshPerAttribute);
              x.isInstancedMesh !== !0 && O._maxInstanceCount === void 0 && (O._maxInstanceCount = at.meshPerAttribute * at.count);
            } else
              for (let Ht = 0; Ht < V.locationSize; Ht++)
                m(V.location + Ht);
            i.bindBuffer(i.ARRAY_BUFFER, At);
            for (let Ht = 0; Ht < V.locationSize; Ht++)
              S(
                V.location + Ht,
                vt / V.locationSize,
                q,
                ut,
                Pt * et,
                (Dt + vt / V.locationSize * Ht) * et,
                xt
              );
          } else {
            if (rt.isInstancedBufferAttribute) {
              for (let at = 0; at < V.locationSize; at++)
                d(V.location + at, rt.meshPerAttribute);
              x.isInstancedMesh !== !0 && O._maxInstanceCount === void 0 && (O._maxInstanceCount = rt.meshPerAttribute * rt.count);
            } else
              for (let at = 0; at < V.locationSize; at++)
                m(V.location + at);
            i.bindBuffer(i.ARRAY_BUFFER, At);
            for (let at = 0; at < V.locationSize; at++)
              S(
                V.location + at,
                vt / V.locationSize,
                q,
                ut,
                vt * et,
                vt / V.locationSize * at * et,
                xt
              );
          }
        } else if (G !== void 0) {
          const ut = G[Q];
          if (ut !== void 0)
            switch (ut.length) {
              case 2:
                i.vertexAttrib2fv(V.location, ut);
                break;
              case 3:
                i.vertexAttrib3fv(V.location, ut);
                break;
              case 4:
                i.vertexAttrib4fv(V.location, ut);
                break;
              default:
                i.vertexAttrib1fv(V.location, ut);
            }
        }
      }
    }
    E();
  }
  function R() {
    C();
    for (const x in n) {
      const P = n[x];
      for (const B in P) {
        const O = P[B];
        for (const z in O)
          h(O[z].object), delete O[z];
        delete P[B];
      }
      delete n[x];
    }
  }
  function T(x) {
    if (n[x.id] === void 0) return;
    const P = n[x.id];
    for (const B in P) {
      const O = P[B];
      for (const z in O)
        h(O[z].object), delete O[z];
      delete P[B];
    }
    delete n[x.id];
  }
  function w(x) {
    for (const P in n) {
      const B = n[P];
      if (B[x.id] === void 0) continue;
      const O = B[x.id];
      for (const z in O)
        h(O[z].object), delete O[z];
      delete B[x.id];
    }
  }
  function C() {
    y(), o = !0, r !== s && (r = s, l(r.object));
  }
  function y() {
    s.geometry = null, s.program = null, s.wireframe = !1;
  }
  return {
    setup: a,
    reset: C,
    resetDefaultState: y,
    dispose: R,
    releaseStatesOfGeometry: T,
    releaseStatesOfProgram: w,
    initAttributes: v,
    enableAttribute: m,
    disableUnusedAttributes: E
  };
}
function Lf(i, t, e) {
  let n;
  function s(l) {
    n = l;
  }
  function r(l, h) {
    i.drawArrays(n, l, h), e.update(h, n, 1);
  }
  function o(l, h, u) {
    u !== 0 && (i.drawArraysInstanced(n, l, h, u), e.update(h, n, u));
  }
  function a(l, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, u);
    let f = 0;
    for (let _ = 0; _ < u; _++)
      f += h[_];
    e.update(f, n, 1);
  }
  function c(l, h, u, p) {
    if (u === 0) return;
    const f = t.get("WEBGL_multi_draw");
    if (f === null)
      for (let _ = 0; _ < l.length; _++)
        o(l[_], h[_], p[_]);
    else {
      f.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, p, 0, u);
      let _ = 0;
      for (let v = 0; v < u; v++)
        _ += h[v] * p[v];
      e.update(_, n, 1);
    }
  }
  this.setMode = s, this.render = r, this.renderInstances = o, this.renderMultiDraw = a, this.renderMultiDrawInstances = c;
}
function If(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const w = t.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      s = 0;
    return s;
  }
  function o(w) {
    return !(w !== Ze && n.convert(w) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(w) {
    const C = w === is && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(w !== xn && n.convert(w) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
    w !== sn && !C);
  }
  function c(w) {
    if (w === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      w = "mediump";
    }
    return w === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  let l = e.precision !== void 0 ? e.precision : "highp";
  const h = c(l);
  h !== l && (console.warn("THREE.WebGLRenderer:", l, "not supported, using", h, "instead."), l = h);
  const u = e.logarithmicDepthBuffer === !0, p = e.reverseDepthBuffer === !0 && t.has("EXT_clip_control"), f = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), _ = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), v = i.getParameter(i.MAX_TEXTURE_SIZE), m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), d = i.getParameter(i.MAX_VERTEX_ATTRIBS), E = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), S = i.getParameter(i.MAX_VARYING_VECTORS), g = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), R = _ > 0, T = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    // keeping this for backwards compatibility
    getMaxAnisotropy: r,
    getMaxPrecision: c,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: l,
    logarithmicDepthBuffer: u,
    reverseDepthBuffer: p,
    maxTextures: f,
    maxVertexTextures: _,
    maxTextureSize: v,
    maxCubemapSize: m,
    maxAttributes: d,
    maxVertexUniforms: E,
    maxVaryings: S,
    maxFragmentUniforms: g,
    vertexTextures: R,
    maxSamples: T
  };
}
function Uf(i) {
  const t = this;
  let e = null, n = 0, s = !1, r = !1;
  const o = new Rn(), a = new zt(), c = { value: null, needsUpdate: !1 };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, p) {
    const f = u.length !== 0 || p || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || s;
    return s = p, n = u.length, f;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, p) {
    e = h(u, p, 0);
  }, this.setState = function(u, p, f) {
    const _ = u.clippingPlanes, v = u.clipIntersection, m = u.clipShadows, d = i.get(u);
    if (!s || _ === null || _.length === 0 || r && !m)
      r ? h(null) : l();
    else {
      const E = r ? 0 : n, S = E * 4;
      let g = d.clippingState || null;
      c.value = g, g = h(_, p, S, f);
      for (let R = 0; R !== S; ++R)
        g[R] = e[R];
      d.clippingState = g, this.numIntersection = v ? this.numPlanes : 0, this.numPlanes += E;
    }
  };
  function l() {
    c.value !== e && (c.value = e, c.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, p, f, _) {
    const v = u !== null ? u.length : 0;
    let m = null;
    if (v !== 0) {
      if (m = c.value, _ !== !0 || m === null) {
        const d = f + v * 4, E = p.matrixWorldInverse;
        a.getNormalMatrix(E), (m === null || m.length < d) && (m = new Float32Array(d));
        for (let S = 0, g = f; S !== v; ++S, g += 4)
          o.copy(u[S]).applyMatrix4(E, a), o.normal.toArray(m, g), m[g + 3] = o.constant;
      }
      c.value = m, c.needsUpdate = !0;
    }
    return t.numPlanes = v, t.numIntersection = 0, m;
  }
}
function Nf(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(o, a) {
    return a === $r ? o.mapping = Ri : a === Zr && (o.mapping = Ci), o;
  }
  function n(o) {
    if (o && o.isTexture) {
      const a = o.mapping;
      if (a === $r || a === Zr)
        if (t.has(o)) {
          const c = t.get(o).texture;
          return e(c, o.mapping);
        } else {
          const c = o.image;
          if (c && c.height > 0) {
            const l = new Xh(c.height);
            return l.fromEquirectangularTexture(i, o), t.set(o, l), o.addEventListener("dispose", s), e(l.texture, o.mapping);
          } else
            return null;
        }
    }
    return o;
  }
  function s(o) {
    const a = o.target;
    a.removeEventListener("dispose", s);
    const c = t.get(a);
    c !== void 0 && (t.delete(a), c.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: r
  };
}
class al extends sl {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = s, this.near = r, this.far = o, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, s, r, o) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = o, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = n - t, o = n + t, a = s + e, c = s - e;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += l * this.view.offsetX, o = r + l * this.view.width, a -= h * this.view.offsetY, c = a - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, o, a, c, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
const Mi = 4, La = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], Wn = 20, Er = /* @__PURE__ */ new al(), Ia = /* @__PURE__ */ new Wt();
let br = null, Tr = 0, Ar = 0, wr = !1;
const Gn = (1 + Math.sqrt(5)) / 2, pi = 1 / Gn, Ua = [
  /* @__PURE__ */ new L(-Gn, pi, 0),
  /* @__PURE__ */ new L(Gn, pi, 0),
  /* @__PURE__ */ new L(-pi, 0, Gn),
  /* @__PURE__ */ new L(pi, 0, Gn),
  /* @__PURE__ */ new L(0, Gn, -pi),
  /* @__PURE__ */ new L(0, Gn, pi),
  /* @__PURE__ */ new L(-1, 1, -1),
  /* @__PURE__ */ new L(1, 1, -1),
  /* @__PURE__ */ new L(-1, 1, 1),
  /* @__PURE__ */ new L(1, 1, 1)
];
class Na {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety (the cubeCamera
   * is placed at the origin).
   */
  fromScene(t, e = 0, n = 0.1, s = 100) {
    br = this._renderer.getRenderTarget(), Tr = this._renderer.getActiveCubeFace(), Ar = this._renderer.getActiveMipmapLevel(), wr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1, this._setSize(256);
    const r = this._allocateTargets();
    return r.depthBuffer = !0, this._sceneToCubeUV(t, n, s, r), e > 0 && this._blur(r, 0, 0, e), this._applyPMREM(r), this._cleanup(r), r;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported equirectangular image size is 64 x 32.
   */
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   * The smallest supported cube size is 16 x 16.
   */
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = Ba(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = Oa(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++)
      this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(br, Tr, Ar), this._renderer.xr.enabled = wr, t.scissorTest = !1, ws(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === Ri || t.mapping === Ci ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), br = this._renderer.getRenderTarget(), Tr = this._renderer.getActiveCubeFace(), Ar = this._renderer.getActiveMipmapLevel(), wr = this._renderer.xr.enabled, this._renderer.xr.enabled = !1;
    const n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = {
      magFilter: nn,
      minFilter: nn,
      generateMipmaps: !1,
      type: is,
      format: Ze,
      colorSpace: Ui,
      depthBuffer: !1
    }, s = Fa(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Fa(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Ff(r)), this._blurMaterial = Of(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new ge(this._lodPlanes[0], t);
    this._renderer.compile(e, Er);
  }
  _sceneToCubeUV(t, e, n, s) {
    const a = new Ve(90, 1, e, n), c = [1, -1, 1, 1, 1, 1], l = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, p = h.toneMapping;
    h.getClearColor(Ia), h.toneMapping = Ln, h.autoClear = !1;
    const f = new $n({
      name: "PMREM.Background",
      side: Ne,
      depthWrite: !1,
      depthTest: !1
    }), _ = new ge(new rs(), f);
    let v = !1;
    const m = t.background;
    m ? m.isColor && (f.color.copy(m), t.background = null, v = !0) : (f.color.copy(Ia), v = !0);
    for (let d = 0; d < 6; d++) {
      const E = d % 3;
      E === 0 ? (a.up.set(0, c[d], 0), a.lookAt(l[d], 0, 0)) : E === 1 ? (a.up.set(0, 0, c[d]), a.lookAt(0, l[d], 0)) : (a.up.set(0, c[d], 0), a.lookAt(0, 0, l[d]));
      const S = this._cubeSize;
      ws(s, E * S, d > 2 ? S : 0, S, S), h.setRenderTarget(s), v && h.render(_, a), h.render(t, a);
    }
    _.geometry.dispose(), _.material.dispose(), h.toneMapping = p, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, s = t.mapping === Ri || t.mapping === Ci;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = Ba()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = Oa());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, o = new ge(this._lodPlanes[0], r), a = r.uniforms;
    a.envMap.value = t;
    const c = this._cubeSize;
    ws(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(o, Er);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    const s = this._lodPlanes.length;
    for (let r = 1; r < s; r++) {
      const o = Math.sqrt(this._sigmas[r] * this._sigmas[r] - this._sigmas[r - 1] * this._sigmas[r - 1]), a = Ua[(s - r - 1) % Ua.length];
      this._blur(t, r - 1, r, o, a);
    }
    e.autoClear = n;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   */
  _blur(t, e, n, s, r) {
    const o = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      o,
      e,
      n,
      s,
      "latitudinal",
      r
    ), this._halfBlur(
      o,
      t,
      n,
      n,
      s,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, s, r, o, a) {
    const c = this._renderer, l = this._blurMaterial;
    o !== "latitudinal" && o !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new ge(this._lodPlanes[s], l), p = l.uniforms, f = this._sizeLods[n] - 1, _ = isFinite(r) ? Math.PI / (2 * f) : 2 * Math.PI / (2 * Wn - 1), v = r / _, m = isFinite(r) ? 1 + Math.floor(h * v) : Wn;
    m > Wn && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wn}`);
    const d = [];
    let E = 0;
    for (let w = 0; w < Wn; ++w) {
      const C = w / v, y = Math.exp(-C * C / 2);
      d.push(y), w === 0 ? E += y : w < m && (E += 2 * y);
    }
    for (let w = 0; w < d.length; w++)
      d[w] = d[w] / E;
    p.envMap.value = t.texture, p.samples.value = m, p.weights.value = d, p.latitudinal.value = o === "latitudinal", a && (p.poleAxis.value = a);
    const { _lodMax: S } = this;
    p.dTheta.value = _, p.mipInt.value = S - n;
    const g = this._sizeLods[s], R = 3 * g * (s > S - Mi ? s - S + Mi : 0), T = 4 * (this._cubeSize - g);
    ws(e, R, T, 3 * g, 2 * g), c.setRenderTarget(e), c.render(u, Er);
  }
}
function Ff(i) {
  const t = [], e = [], n = [];
  let s = i;
  const r = i - Mi + 1 + La.length;
  for (let o = 0; o < r; o++) {
    const a = Math.pow(2, s);
    e.push(a);
    let c = 1 / a;
    o > i - Mi ? c = La[o - i + Mi - 1] : o === 0 && (c = 0), n.push(c);
    const l = 1 / (a - 2), h = -l, u = 1 + l, p = [h, h, u, h, u, u, h, h, u, u, h, u], f = 6, _ = 6, v = 3, m = 2, d = 1, E = new Float32Array(v * _ * f), S = new Float32Array(m * _ * f), g = new Float32Array(d * _ * f);
    for (let T = 0; T < f; T++) {
      const w = T % 3 * 2 / 3 - 1, C = T > 2 ? 0 : -1, y = [
        w,
        C,
        0,
        w + 2 / 3,
        C,
        0,
        w + 2 / 3,
        C + 1,
        0,
        w,
        C,
        0,
        w + 2 / 3,
        C + 1,
        0,
        w,
        C + 1,
        0
      ];
      E.set(y, v * _ * T), S.set(p, m * _ * T);
      const x = [T, T, T, T, T, T];
      g.set(x, d * _ * T);
    }
    const R = new Ce();
    R.setAttribute("position", new Re(E, v)), R.setAttribute("uv", new Re(S, m)), R.setAttribute("faceIndex", new Re(g, d)), t.push(R), s > Mi && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function Fa(i, t, e) {
  const n = new jn(i, t, e);
  return n.texture.mapping = js, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function ws(i, t, e, n, s) {
  i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s);
}
function Of(i, t, e) {
  const n = new Float32Array(Wn), s = new L(0, 1, 0);
  return new an({
    name: "SphericalGaussianBlur",
    defines: {
      n: Wn,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s }
    },
    vertexShader: Go(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: Dn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Oa() {
  return new an({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: Go(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: Dn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Ba() {
  return new an({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: Go(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: Dn,
    depthTest: !1,
    depthWrite: !1
  });
}
function Go() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function Bf(i) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(a) {
    if (a && a.isTexture) {
      const c = a.mapping, l = c === $r || c === Zr, h = c === Ri || c === Ci;
      if (l || h) {
        let u = t.get(a);
        const p = u !== void 0 ? u.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== p)
          return e === null && (e = new Na(i)), u = l ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), u.texture;
        if (u !== void 0)
          return u.texture;
        {
          const f = a.image;
          return l && f && f.height > 0 || h && f && s(f) ? (e === null && (e = new Na(i)), u = l ? e.fromEquirectangular(a) : e.fromCubemap(a), u.texture.pmremVersion = a.pmremVersion, t.set(a, u), a.addEventListener("dispose", r), u.texture) : null;
        }
      }
    }
    return a;
  }
  function s(a) {
    let c = 0;
    const l = 6;
    for (let h = 0; h < l; h++)
      a[h] !== void 0 && c++;
    return c === l;
  }
  function r(a) {
    const c = a.target;
    c.removeEventListener("dispose", r);
    const l = t.get(c);
    l !== void 0 && (t.delete(c), l.dispose());
  }
  function o() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return {
    get: n,
    dispose: o
  };
}
function zf(i) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return t[n] = s, s;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function() {
      e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance"), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture"), e("WEBGL_render_shared_exponent");
    },
    get: function(n) {
      const s = e(n);
      return s === null && Ki("THREE.WebGLRenderer: " + n + " extension not supported."), s;
    }
  };
}
function Hf(i, t, e, n) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function o(u) {
    const p = u.target;
    p.index !== null && t.remove(p.index);
    for (const _ in p.attributes)
      t.remove(p.attributes[_]);
    for (const _ in p.morphAttributes) {
      const v = p.morphAttributes[_];
      for (let m = 0, d = v.length; m < d; m++)
        t.remove(v[m]);
    }
    p.removeEventListener("dispose", o), delete s[p.id];
    const f = r.get(p);
    f && (t.remove(f), r.delete(p)), n.releaseStatesOfGeometry(p), p.isInstancedBufferGeometry === !0 && delete p._maxInstanceCount, e.memory.geometries--;
  }
  function a(u, p) {
    return s[p.id] === !0 || (p.addEventListener("dispose", o), s[p.id] = !0, e.memory.geometries++), p;
  }
  function c(u) {
    const p = u.attributes;
    for (const _ in p)
      t.update(p[_], i.ARRAY_BUFFER);
    const f = u.morphAttributes;
    for (const _ in f) {
      const v = f[_];
      for (let m = 0, d = v.length; m < d; m++)
        t.update(v[m], i.ARRAY_BUFFER);
    }
  }
  function l(u) {
    const p = [], f = u.index, _ = u.attributes.position;
    let v = 0;
    if (f !== null) {
      const E = f.array;
      v = f.version;
      for (let S = 0, g = E.length; S < g; S += 3) {
        const R = E[S + 0], T = E[S + 1], w = E[S + 2];
        p.push(R, T, T, w, w, R);
      }
    } else if (_ !== void 0) {
      const E = _.array;
      v = _.version;
      for (let S = 0, g = E.length / 3 - 1; S < g; S += 3) {
        const R = S + 0, T = S + 1, w = S + 2;
        p.push(R, T, T, w, w, R);
      }
    } else
      return;
    const m = new ($c(p) ? nl : el)(p, 1);
    m.version = v;
    const d = r.get(u);
    d && t.remove(d), r.set(u, m);
  }
  function h(u) {
    const p = r.get(u);
    if (p) {
      const f = u.index;
      f !== null && p.version < f.version && l(u);
    } else
      l(u);
    return r.get(u);
  }
  return {
    get: a,
    update: c,
    getWireframeAttribute: h
  };
}
function kf(i, t, e) {
  let n;
  function s(p) {
    n = p;
  }
  let r, o;
  function a(p) {
    r = p.type, o = p.bytesPerElement;
  }
  function c(p, f) {
    i.drawElements(n, f, r, p * o), e.update(f, n, 1);
  }
  function l(p, f, _) {
    _ !== 0 && (i.drawElementsInstanced(n, f, r, p * o, _), e.update(f, n, _));
  }
  function h(p, f, _) {
    if (_ === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, f, 0, r, p, 0, _);
    let m = 0;
    for (let d = 0; d < _; d++)
      m += f[d];
    e.update(m, n, 1);
  }
  function u(p, f, _, v) {
    if (_ === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let d = 0; d < p.length; d++)
        l(p[d] / o, f[d], v[d]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, f, 0, r, p, 0, v, 0, _);
      let d = 0;
      for (let E = 0; E < _; E++)
        d += f[E] * v[E];
      e.update(d, n, 1);
    }
  }
  this.setMode = s, this.setIndex = a, this.render = c, this.renderInstances = l, this.renderMultiDraw = h, this.renderMultiDrawInstances = u;
}
function Gf(i) {
  const t = {
    geometries: 0,
    textures: 0
  }, e = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(r, o, a) {
    switch (e.calls++, o) {
      case i.TRIANGLES:
        e.triangles += a * (r / 3);
        break;
      case i.LINES:
        e.lines += a * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += a * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += a * r;
        break;
      case i.POINTS:
        e.points += a * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: s,
    update: n
  };
}
function Vf(i, t, e) {
  const n = /* @__PURE__ */ new WeakMap(), s = new de();
  function r(o, a, c) {
    const l = o.morphTargetInfluences, h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color, u = h !== void 0 ? h.length : 0;
    let p = n.get(a);
    if (p === void 0 || p.count !== u) {
      let y = function() {
        w.dispose(), n.delete(a), a.removeEventListener("dispose", y);
      };
      p !== void 0 && p.texture.dispose();
      const f = a.morphAttributes.position !== void 0, _ = a.morphAttributes.normal !== void 0, v = a.morphAttributes.color !== void 0, m = a.morphAttributes.position || [], d = a.morphAttributes.normal || [], E = a.morphAttributes.color || [];
      let S = 0;
      f === !0 && (S = 1), _ === !0 && (S = 2), v === !0 && (S = 3);
      let g = a.attributes.position.count * S, R = 1;
      g > t.maxTextureSize && (R = Math.ceil(g / t.maxTextureSize), g = t.maxTextureSize);
      const T = new Float32Array(g * R * 4 * u), w = new Jc(T, g, R, u);
      w.type = sn, w.needsUpdate = !0;
      const C = S * 4;
      for (let x = 0; x < u; x++) {
        const P = m[x], B = d[x], O = E[x], z = g * R * 4 * x;
        for (let X = 0; X < P.count; X++) {
          const G = X * C;
          f === !0 && (s.fromBufferAttribute(P, X), T[z + G + 0] = s.x, T[z + G + 1] = s.y, T[z + G + 2] = s.z, T[z + G + 3] = 0), _ === !0 && (s.fromBufferAttribute(B, X), T[z + G + 4] = s.x, T[z + G + 5] = s.y, T[z + G + 6] = s.z, T[z + G + 7] = 0), v === !0 && (s.fromBufferAttribute(O, X), T[z + G + 8] = s.x, T[z + G + 9] = s.y, T[z + G + 10] = s.z, T[z + G + 11] = O.itemSize === 4 ? s.w : 1);
        }
      }
      p = {
        count: u,
        texture: w,
        size: new It(g, R)
      }, n.set(a, p), a.addEventListener("dispose", y);
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      c.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
    else {
      let f = 0;
      for (let v = 0; v < l.length; v++)
        f += l[v];
      const _ = a.morphTargetsRelative ? 1 : 1 - f;
      c.getUniforms().setValue(i, "morphTargetBaseInfluence", _), c.getUniforms().setValue(i, "morphTargetInfluences", l);
    }
    c.getUniforms().setValue(i, "morphTargetsTexture", p.texture, e), c.getUniforms().setValue(i, "morphTargetsTextureSize", p.size);
  }
  return {
    update: r
  };
}
function Wf(i, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(c) {
    const l = n.render.frame, h = c.geometry, u = t.get(c, h);
    if (s.get(u) !== l && (t.update(u), s.set(u, l)), c.isInstancedMesh && (c.hasEventListener("dispose", a) === !1 && c.addEventListener("dispose", a), s.get(c) !== l && (e.update(c.instanceMatrix, i.ARRAY_BUFFER), c.instanceColor !== null && e.update(c.instanceColor, i.ARRAY_BUFFER), s.set(c, l))), c.isSkinnedMesh) {
      const p = c.skeleton;
      s.get(p) !== l && (p.update(), s.set(p, l));
    }
    return u;
  }
  function o() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function a(c) {
    const l = c.target;
    l.removeEventListener("dispose", a), e.remove(l.instanceMatrix), l.instanceColor !== null && e.remove(l.instanceColor);
  }
  return {
    update: r,
    dispose: o
  };
}
class cl extends be {
  constructor(t, e, n, s, r, o, a, c, l, h = Ei) {
    if (h !== Ei && h !== Di)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === Ei && (n = Yn), n === void 0 && h === Di && (n = Pi), super(null, s, r, o, a, c, h, n, l), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = a !== void 0 ? a : ze, this.minFilter = c !== void 0 ? c : ze, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
const ll = /* @__PURE__ */ new be(), za = /* @__PURE__ */ new cl(1, 1), hl = /* @__PURE__ */ new Jc(), ul = /* @__PURE__ */ new Ch(), dl = /* @__PURE__ */ new rl(), Ha = [], ka = [], Ga = new Float32Array(16), Va = new Float32Array(9), Wa = new Float32Array(4);
function Oi(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = t * e;
  let r = Ha[s];
  if (r === void 0 && (r = new Float32Array(s), Ha[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o)
      a += e, i[o].toArray(r, a);
  }
  return r;
}
function ve(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++)
    if (i[e] !== t[e]) return !1;
  return !0;
}
function xe(i, t) {
  for (let e = 0, n = t.length; e < n; e++)
    i[e] = t[e];
}
function Zs(i, t) {
  let e = ka[t];
  e === void 0 && (e = new Int32Array(t), ka[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = i.allocateTextureUnit();
  return e;
}
function Xf(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t);
}
function qf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ve(e, t)) return;
    i.uniform2fv(this.addr, t), xe(e, t);
  }
}
function Yf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (ve(e, t)) return;
    i.uniform3fv(this.addr, t), xe(e, t);
  }
}
function jf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ve(e, t)) return;
    i.uniform4fv(this.addr, t), xe(e, t);
  }
}
function Kf(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ve(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), xe(e, t);
  } else {
    if (ve(e, n)) return;
    Wa.set(n), i.uniformMatrix2fv(this.addr, !1, Wa), xe(e, n);
  }
}
function $f(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ve(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), xe(e, t);
  } else {
    if (ve(e, n)) return;
    Va.set(n), i.uniformMatrix3fv(this.addr, !1, Va), xe(e, n);
  }
}
function Zf(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (ve(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), xe(e, t);
  } else {
    if (ve(e, n)) return;
    Ga.set(n), i.uniformMatrix4fv(this.addr, !1, Ga), xe(e, n);
  }
}
function Jf(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t);
}
function Qf(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ve(e, t)) return;
    i.uniform2iv(this.addr, t), xe(e, t);
  }
}
function tp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ve(e, t)) return;
    i.uniform3iv(this.addr, t), xe(e, t);
  }
}
function ep(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ve(e, t)) return;
    i.uniform4iv(this.addr, t), xe(e, t);
  }
}
function np(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t);
}
function ip(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (ve(e, t)) return;
    i.uniform2uiv(this.addr, t), xe(e, t);
  }
}
function sp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (ve(e, t)) return;
    i.uniform3uiv(this.addr, t), xe(e, t);
  }
}
function rp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (ve(e, t)) return;
    i.uniform4uiv(this.addr, t), xe(e, t);
  }
}
function op(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
  let r;
  this.type === i.SAMPLER_2D_SHADOW ? (za.compareFunction = Kc, r = za) : r = ll, e.setTexture2D(t || r, s);
}
function ap(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || ul, s);
}
function cp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || dl, s);
}
function lp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || hl, s);
}
function hp(i) {
  switch (i) {
    case 5126:
      return Xf;
    case 35664:
      return qf;
    case 35665:
      return Yf;
    case 35666:
      return jf;
    case 35674:
      return Kf;
    case 35675:
      return $f;
    case 35676:
      return Zf;
    case 5124:
    case 35670:
      return Jf;
    case 35667:
    case 35671:
      return Qf;
    case 35668:
    case 35672:
      return tp;
    case 35669:
    case 35673:
      return ep;
    case 5125:
      return np;
    case 36294:
      return ip;
    case 36295:
      return sp;
    case 36296:
      return rp;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return op;
    case 35679:
    case 36299:
    case 36307:
      return ap;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return cp;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return lp;
  }
}
function up(i, t) {
  i.uniform1fv(this.addr, t);
}
function dp(i, t) {
  const e = Oi(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function fp(i, t) {
  const e = Oi(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function pp(i, t) {
  const e = Oi(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function mp(i, t) {
  const e = Oi(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function _p(i, t) {
  const e = Oi(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function gp(i, t) {
  const e = Oi(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function vp(i, t) {
  i.uniform1iv(this.addr, t);
}
function xp(i, t) {
  i.uniform2iv(this.addr, t);
}
function Mp(i, t) {
  i.uniform3iv(this.addr, t);
}
function Sp(i, t) {
  i.uniform4iv(this.addr, t);
}
function yp(i, t) {
  i.uniform1uiv(this.addr, t);
}
function Ep(i, t) {
  i.uniform2uiv(this.addr, t);
}
function bp(i, t) {
  i.uniform3uiv(this.addr, t);
}
function Tp(i, t) {
  i.uniform4uiv(this.addr, t);
}
function Ap(i, t, e) {
  const n = this.cache, s = t.length, r = Zs(e, s);
  ve(n, r) || (i.uniform1iv(this.addr, r), xe(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2D(t[o] || ll, r[o]);
}
function wp(i, t, e) {
  const n = this.cache, s = t.length, r = Zs(e, s);
  ve(n, r) || (i.uniform1iv(this.addr, r), xe(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture3D(t[o] || ul, r[o]);
}
function Rp(i, t, e) {
  const n = this.cache, s = t.length, r = Zs(e, s);
  ve(n, r) || (i.uniform1iv(this.addr, r), xe(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTextureCube(t[o] || dl, r[o]);
}
function Cp(i, t, e) {
  const n = this.cache, s = t.length, r = Zs(e, s);
  ve(n, r) || (i.uniform1iv(this.addr, r), xe(n, r));
  for (let o = 0; o !== s; ++o)
    e.setTexture2DArray(t[o] || hl, r[o]);
}
function Pp(i) {
  switch (i) {
    case 5126:
      return up;
    case 35664:
      return dp;
    case 35665:
      return fp;
    case 35666:
      return pp;
    case 35674:
      return mp;
    case 35675:
      return _p;
    case 35676:
      return gp;
    case 5124:
    case 35670:
      return vp;
    case 35667:
    case 35671:
      return xp;
    case 35668:
    case 35672:
      return Mp;
    case 35669:
    case 35673:
      return Sp;
    case 5125:
      return yp;
    case 36294:
      return Ep;
    case 36295:
      return bp;
    case 36296:
      return Tp;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return Ap;
    case 35679:
    case 36299:
    case 36307:
      return wp;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Rp;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return Cp;
  }
}
class Dp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = hp(e.type);
  }
}
class Lp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = Pp(e.type);
  }
}
class Ip {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const s = this.seq;
    for (let r = 0, o = s.length; r !== o; ++r) {
      const a = s[r];
      a.setValue(t, e[a.id], n);
    }
  }
}
const Rr = /(\w+)(\])?(\[|\.)?/g;
function Xa(i, t) {
  i.seq.push(t), i.map[t.id] = t;
}
function Up(i, t, e) {
  const n = i.name, s = n.length;
  for (Rr.lastIndex = 0; ; ) {
    const r = Rr.exec(n), o = Rr.lastIndex;
    let a = r[1];
    const c = r[2] === "]", l = r[3];
    if (c && (a = a | 0), l === void 0 || l === "[" && o + 2 === s) {
      Xa(e, l === void 0 ? new Dp(a, i, t) : new Lp(a, i, t));
      break;
    } else {
      let u = e.map[a];
      u === void 0 && (u = new Ip(a), Xa(e, u)), e = u;
    }
  }
}
class ks {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = t.getActiveUniform(e, s), o = t.getUniformLocation(e, r.name);
      Up(r, o, this);
    }
  }
  setValue(t, e, n, s) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    const s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, o = e.length; r !== o; ++r) {
      const a = e[r], c = n[a.id];
      c.needsUpdate !== !1 && a.setValue(t, c.value, s);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      const o = t[s];
      o.id in e && n.push(o);
    }
    return n;
  }
}
function qa(i, t, e) {
  const n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
const Np = 37297;
let Fp = 0;
function Op(i, t) {
  const e = i.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let o = s; o < r; o++) {
    const a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
const Ya = /* @__PURE__ */ new zt();
function Bp(i) {
  jt._getMatrix(Ya, jt.workingColorSpace, i);
  const t = `mat3( ${Ya.elements.map((e) => e.toFixed(4))} )`;
  switch (jt.getTransfer(i)) {
    case Ks:
      return [t, "LinearTransferOETF"];
    case Qt:
      return [t, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"];
  }
}
function ja(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS), s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const o = parseInt(r[1]);
    return e.toUpperCase() + `

` + s + `

` + Op(i.getShaderSource(t), o);
  } else
    return s;
}
function zp(i, t) {
  const e = Bp(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}"
  ].join(`
`);
}
function Hp(i, t) {
  let e;
  switch (t) {
    case eh:
      e = "Linear";
      break;
    case nh:
      e = "Reinhard";
      break;
    case ih:
      e = "Cineon";
      break;
    case sh:
      e = "ACESFilmic";
      break;
    case oh:
      e = "AgX";
      break;
    case ah:
      e = "Neutral";
      break;
    case rh:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
const Rs = /* @__PURE__ */ new L();
function kp() {
  jt.getLuminanceCoefficients(Rs);
  const i = Rs.x.toFixed(4), t = Rs.y.toFixed(4), e = Rs.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}"
  ].join(`
`);
}
function Gp(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""
  ].filter($i).join(`
`);
}
function Vp(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function Wp(i, t) {
  const e = {}, n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    const r = i.getActiveAttrib(t, s), o = r.name;
    let a = 1;
    r.type === i.FLOAT_MAT2 && (a = 2), r.type === i.FLOAT_MAT3 && (a = 3), r.type === i.FLOAT_MAT4 && (a = 4), e[o] = {
      type: r.type,
      location: i.getAttribLocation(t, o),
      locationSize: a
    };
  }
  return e;
}
function $i(i) {
  return i !== "";
}
function Ka(i, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function $a(i, t) {
  return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const Xp = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Co(i) {
  return i.replace(Xp, Yp);
}
const qp = /* @__PURE__ */ new Map();
function Yp(i, t) {
  let e = Gt[t];
  if (e === void 0) {
    const n = qp.get(t);
    if (n !== void 0)
      e = Gt[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return Co(e);
}
const jp = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Za(i) {
  return i.replace(jp, Kp);
}
function Kp(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Ja(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return i.precision === "highp" ? t += `
#define HIGH_PRECISION` : i.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function $p(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === Fc ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === Ul ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === mn && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function Zp(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case Ri:
      case Ci:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case js:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function Jp(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case Ci:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function Qp(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case Oc:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case Ql:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case th:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function tm(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 7 * 16)), texelHeight: n, maxMip: e };
}
function em(i, t, e, n) {
  const s = i.getContext(), r = e.defines;
  let o = e.vertexShader, a = e.fragmentShader;
  const c = $p(e), l = Zp(e), h = Jp(e), u = Qp(e), p = tm(e), f = Gp(e), _ = Vp(r), v = s.createProgram();
  let m, d, E = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (m = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _
  ].filter($i).join(`
`), m.length > 0 && (m += `
`), d = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _
  ].filter($i).join(`
`), d.length > 0 && (d += `
`)) : (m = [
    Ja(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _,
    e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    e.batching ? "#define USE_BATCHING" : "",
    e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
    e.instancing ? "#define USE_INSTANCING" : "",
    e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + h : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    e.mapUv ? "#define MAP_UV " + e.mapUv : "",
    e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
    e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
    e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
    e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
    e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
    e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
    e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
    e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
    e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
    e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
    e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
    e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
    e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
    e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
    e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
    e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
    e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
    e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
    e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
    e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "",
    e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
    e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
    //
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.skinning ? "#define USE_SKINNING" : "",
    e.morphTargets ? "#define USE_MORPHTARGETS" : "",
    e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    e.morphColors ? "#define USE_MORPHCOLORS" : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "",
    e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + c : "",
    e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "#ifdef USE_INSTANCING_MORPH",
    "	uniform sampler2D morphTexture;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter($i).join(`
`), d = [
    Ja(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    _,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
    e.map ? "#define USE_MAP" : "",
    e.matcap ? "#define USE_MATCAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + l : "",
    e.envMap ? "#define " + h : "",
    e.envMap ? "#define " + u : "",
    p ? "#define CUBEUV_TEXEL_WIDTH " + p.texelWidth : "",
    p ? "#define CUBEUV_TEXEL_HEIGHT " + p.texelHeight : "",
    p ? "#define CUBEUV_MAX_MIP " + p.maxMip + ".0" : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoat ? "#define USE_CLEARCOAT" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.dispersion ? "#define USE_DISPERSION" : "",
    e.iridescence ? "#define USE_IRIDESCENCE" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaTest ? "#define USE_ALPHATEST" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.sheen ? "#define USE_SHEEN" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.gradientMap ? "#define USE_GRADIENTMAP" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + c : "",
    e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.reverseDepthBuffer ? "#define USE_REVERSEDEPTHBUF" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    e.toneMapping !== Ln ? "#define TONE_MAPPING" : "",
    e.toneMapping !== Ln ? Gt.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== Ln ? Hp("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    Gt.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    zp("linearToOutputTexel", e.outputColorSpace),
    kp(),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter($i).join(`
`)), o = Co(o), o = Ka(o, e), o = $a(o, e), a = Co(a), a = Ka(a, e), a = $a(a, e), o = Za(o), a = Za(a), e.isRawShaderMaterial !== !0 && (E = `#version 300 es
`, m = [
    f,
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + m, d = [
    "#define varying in",
    e.glslVersion === ua ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === ua ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + d);
  const S = E + m + o, g = E + d + a, R = qa(s, s.VERTEX_SHADER, S), T = qa(s, s.FRAGMENT_SHADER, g);
  s.attachShader(v, R), s.attachShader(v, T), e.index0AttributeName !== void 0 ? s.bindAttribLocation(v, 0, e.index0AttributeName) : e.morphTargets === !0 && s.bindAttribLocation(v, 0, "position"), s.linkProgram(v);
  function w(P) {
    if (i.debug.checkShaderErrors) {
      const B = s.getProgramInfoLog(v).trim(), O = s.getShaderInfoLog(R).trim(), z = s.getShaderInfoLog(T).trim();
      let X = !0, G = !0;
      if (s.getProgramParameter(v, s.LINK_STATUS) === !1)
        if (X = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(s, v, R, T);
        else {
          const Q = ja(s, R, "vertex"), V = ja(s, T, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(v, s.VALIDATE_STATUS) + `

Material Name: ` + P.name + `
Material Type: ` + P.type + `

Program Info Log: ` + B + `
` + Q + `
` + V
          );
        }
      else B !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", B) : (O === "" || z === "") && (G = !1);
      G && (P.diagnostics = {
        runnable: X,
        programLog: B,
        vertexShader: {
          log: O,
          prefix: m
        },
        fragmentShader: {
          log: z,
          prefix: d
        }
      });
    }
    s.deleteShader(R), s.deleteShader(T), C = new ks(s, v), y = Wp(s, v);
  }
  let C;
  this.getUniforms = function() {
    return C === void 0 && w(this), C;
  };
  let y;
  this.getAttributes = function() {
    return y === void 0 && w(this), y;
  };
  let x = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return x === !1 && (x = s.getProgramParameter(v, Np)), x;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(v), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = Fp++, this.cacheKey = t, this.usedTimes = 1, this.program = v, this.vertexShader = R, this.fragmentShader = T, this;
}
let nm = 0;
class im {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), o = this._getShaderCacheForMaterial(t);
    return o.has(s) === !1 && (o.add(s), s.usedTimes++), o.has(r) === !1 && (o.add(r), r.usedTimes++), this;
  }
  remove(t) {
    const e = this.materialCache.get(t);
    for (const n of e)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    const e = this.materialCache;
    let n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    const e = this.shaderCache;
    let n = e.get(t);
    return n === void 0 && (n = new sm(t), e.set(t, n)), n;
  }
}
class sm {
  constructor(t) {
    this.id = nm++, this.code = t, this.usedTimes = 0;
  }
}
function rm(i, t, e, n, s, r, o) {
  const a = new Qc(), c = new im(), l = /* @__PURE__ */ new Set(), h = [], u = s.logarithmicDepthBuffer, p = s.vertexTextures;
  let f = s.precision;
  const _ = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function v(y) {
    return l.add(y), y === 0 ? "uv" : `uv${y}`;
  }
  function m(y, x, P, B, O) {
    const z = B.fog, X = O.geometry, G = y.isMeshStandardMaterial ? B.environment : null, Q = (y.isMeshStandardMaterial ? e : t).get(y.envMap || G), V = Q && Q.mapping === js ? Q.image.height : null, rt = _[y.type];
    y.precision !== null && (f = s.getMaxPrecision(y.precision), f !== y.precision && console.warn("THREE.WebGLProgram.getParameters:", y.precision, "not supported, using", f, "instead."));
    const ut = X.morphAttributes.position || X.morphAttributes.normal || X.morphAttributes.color, vt = ut !== void 0 ? ut.length : 0;
    let Tt = 0;
    X.morphAttributes.position !== void 0 && (Tt = 1), X.morphAttributes.normal !== void 0 && (Tt = 2), X.morphAttributes.color !== void 0 && (Tt = 3);
    let At, q, et, xt;
    if (rt) {
      const Jt = en[rt];
      At = Jt.vertexShader, q = Jt.fragmentShader;
    } else
      At = y.vertexShader, q = y.fragmentShader, c.update(y), et = c.getVertexShaderID(y), xt = c.getFragmentShaderID(y);
    const at = i.getRenderTarget(), Pt = i.state.buffers.depth.getReversed(), Dt = O.isInstancedMesh === !0, Ht = O.isBatchedMesh === !0, se = !!y.map, Xt = !!y.matcap, ae = !!Q, N = !!y.aoMap, Pe = !!y.lightMap, $ = !!y.bumpMap, st = !!y.normalMap, tt = !!y.displacementMap, wt = !!y.emissiveMap, ot = !!y.metalnessMap, A = !!y.roughnessMap, M = y.anisotropy > 0, F = y.clearcoat > 0, K = y.dispersion > 0, J = y.iridescence > 0, j = y.sheen > 0, Mt = y.transmission > 0, ht = M && !!y.anisotropyMap, mt = F && !!y.clearcoatMap, Yt = F && !!y.clearcoatNormalMap, nt = F && !!y.clearcoatRoughnessMap, _t = J && !!y.iridescenceMap, Lt = J && !!y.iridescenceThicknessMap, Ut = j && !!y.sheenColorMap, gt = j && !!y.sheenRoughnessMap, qt = !!y.specularMap, kt = !!y.specularColorMap, ee = !!y.specularIntensityMap, D = Mt && !!y.transmissionMap, lt = Mt && !!y.thicknessMap, W = !!y.gradientMap, Z = !!y.alphaMap, pt = y.alphaTest > 0, dt = !!y.alphaHash, Ot = !!y.extensions;
    let ue = Ln;
    y.toneMapped && (at === null || at.isXRRenderTarget === !0) && (ue = i.toneMapping);
    const Se = {
      shaderID: rt,
      shaderType: y.type,
      shaderName: y.name,
      vertexShader: At,
      fragmentShader: q,
      defines: y.defines,
      customVertexShaderID: et,
      customFragmentShaderID: xt,
      isRawShaderMaterial: y.isRawShaderMaterial === !0,
      glslVersion: y.glslVersion,
      precision: f,
      batching: Ht,
      batchingColor: Ht && O._colorsTexture !== null,
      instancing: Dt,
      instancingColor: Dt && O.instanceColor !== null,
      instancingMorph: Dt && O.morphTexture !== null,
      supportsVertexTextures: p,
      outputColorSpace: at === null ? i.outputColorSpace : at.isXRRenderTarget === !0 ? at.texture.colorSpace : Ui,
      alphaToCoverage: !!y.alphaToCoverage,
      map: se,
      matcap: Xt,
      envMap: ae,
      envMapMode: ae && Q.mapping,
      envMapCubeUVHeight: V,
      aoMap: N,
      lightMap: Pe,
      bumpMap: $,
      normalMap: st,
      displacementMap: p && tt,
      emissiveMap: wt,
      normalMapObjectSpace: st && y.normalMapType === uh,
      normalMapTangentSpace: st && y.normalMapType === jc,
      metalnessMap: ot,
      roughnessMap: A,
      anisotropy: M,
      anisotropyMap: ht,
      clearcoat: F,
      clearcoatMap: mt,
      clearcoatNormalMap: Yt,
      clearcoatRoughnessMap: nt,
      dispersion: K,
      iridescence: J,
      iridescenceMap: _t,
      iridescenceThicknessMap: Lt,
      sheen: j,
      sheenColorMap: Ut,
      sheenRoughnessMap: gt,
      specularMap: qt,
      specularColorMap: kt,
      specularIntensityMap: ee,
      transmission: Mt,
      transmissionMap: D,
      thicknessMap: lt,
      gradientMap: W,
      opaque: y.transparent === !1 && y.blending === yi && y.alphaToCoverage === !1,
      alphaMap: Z,
      alphaTest: pt,
      alphaHash: dt,
      combine: y.combine,
      //
      mapUv: se && v(y.map.channel),
      aoMapUv: N && v(y.aoMap.channel),
      lightMapUv: Pe && v(y.lightMap.channel),
      bumpMapUv: $ && v(y.bumpMap.channel),
      normalMapUv: st && v(y.normalMap.channel),
      displacementMapUv: tt && v(y.displacementMap.channel),
      emissiveMapUv: wt && v(y.emissiveMap.channel),
      metalnessMapUv: ot && v(y.metalnessMap.channel),
      roughnessMapUv: A && v(y.roughnessMap.channel),
      anisotropyMapUv: ht && v(y.anisotropyMap.channel),
      clearcoatMapUv: mt && v(y.clearcoatMap.channel),
      clearcoatNormalMapUv: Yt && v(y.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: nt && v(y.clearcoatRoughnessMap.channel),
      iridescenceMapUv: _t && v(y.iridescenceMap.channel),
      iridescenceThicknessMapUv: Lt && v(y.iridescenceThicknessMap.channel),
      sheenColorMapUv: Ut && v(y.sheenColorMap.channel),
      sheenRoughnessMapUv: gt && v(y.sheenRoughnessMap.channel),
      specularMapUv: qt && v(y.specularMap.channel),
      specularColorMapUv: kt && v(y.specularColorMap.channel),
      specularIntensityMapUv: ee && v(y.specularIntensityMap.channel),
      transmissionMapUv: D && v(y.transmissionMap.channel),
      thicknessMapUv: lt && v(y.thicknessMap.channel),
      alphaMapUv: Z && v(y.alphaMap.channel),
      //
      vertexTangents: !!X.attributes.tangent && (st || M),
      vertexColors: y.vertexColors,
      vertexAlphas: y.vertexColors === !0 && !!X.attributes.color && X.attributes.color.itemSize === 4,
      pointsUvs: O.isPoints === !0 && !!X.attributes.uv && (se || Z),
      fog: !!z,
      useFog: y.fog === !0,
      fogExp2: !!z && z.isFogExp2,
      flatShading: y.flatShading === !0,
      sizeAttenuation: y.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reverseDepthBuffer: Pt,
      skinning: O.isSkinnedMesh === !0,
      morphTargets: X.morphAttributes.position !== void 0,
      morphNormals: X.morphAttributes.normal !== void 0,
      morphColors: X.morphAttributes.color !== void 0,
      morphTargetsCount: vt,
      morphTextureStride: Tt,
      numDirLights: x.directional.length,
      numPointLights: x.point.length,
      numSpotLights: x.spot.length,
      numSpotLightMaps: x.spotLightMap.length,
      numRectAreaLights: x.rectArea.length,
      numHemiLights: x.hemi.length,
      numDirLightShadows: x.directionalShadowMap.length,
      numPointLightShadows: x.pointShadowMap.length,
      numSpotLightShadows: x.spotShadowMap.length,
      numSpotLightShadowsWithMaps: x.numSpotLightShadowsWithMaps,
      numLightProbes: x.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: y.dithering,
      shadowMapEnabled: i.shadowMap.enabled && P.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: ue,
      decodeVideoTexture: se && y.map.isVideoTexture === !0 && jt.getTransfer(y.map.colorSpace) === Qt,
      decodeVideoTextureEmissive: wt && y.emissiveMap.isVideoTexture === !0 && jt.getTransfer(y.emissiveMap.colorSpace) === Qt,
      premultipliedAlpha: y.premultipliedAlpha,
      doubleSided: y.side === We,
      flipSided: y.side === Ne,
      useDepthPacking: y.depthPacking >= 0,
      depthPacking: y.depthPacking || 0,
      index0AttributeName: y.index0AttributeName,
      extensionClipCullDistance: Ot && y.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw: (Ot && y.extensions.multiDraw === !0 || Ht) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: y.customProgramCacheKey()
    };
    return Se.vertexUv1s = l.has(1), Se.vertexUv2s = l.has(2), Se.vertexUv3s = l.has(3), l.clear(), Se;
  }
  function d(y) {
    const x = [];
    if (y.shaderID ? x.push(y.shaderID) : (x.push(y.customVertexShaderID), x.push(y.customFragmentShaderID)), y.defines !== void 0)
      for (const P in y.defines)
        x.push(P), x.push(y.defines[P]);
    return y.isRawShaderMaterial === !1 && (E(x, y), S(x, y), x.push(i.outputColorSpace)), x.push(y.customProgramCacheKey), x.join();
  }
  function E(y, x) {
    y.push(x.precision), y.push(x.outputColorSpace), y.push(x.envMapMode), y.push(x.envMapCubeUVHeight), y.push(x.mapUv), y.push(x.alphaMapUv), y.push(x.lightMapUv), y.push(x.aoMapUv), y.push(x.bumpMapUv), y.push(x.normalMapUv), y.push(x.displacementMapUv), y.push(x.emissiveMapUv), y.push(x.metalnessMapUv), y.push(x.roughnessMapUv), y.push(x.anisotropyMapUv), y.push(x.clearcoatMapUv), y.push(x.clearcoatNormalMapUv), y.push(x.clearcoatRoughnessMapUv), y.push(x.iridescenceMapUv), y.push(x.iridescenceThicknessMapUv), y.push(x.sheenColorMapUv), y.push(x.sheenRoughnessMapUv), y.push(x.specularMapUv), y.push(x.specularColorMapUv), y.push(x.specularIntensityMapUv), y.push(x.transmissionMapUv), y.push(x.thicknessMapUv), y.push(x.combine), y.push(x.fogExp2), y.push(x.sizeAttenuation), y.push(x.morphTargetsCount), y.push(x.morphAttributeCount), y.push(x.numDirLights), y.push(x.numPointLights), y.push(x.numSpotLights), y.push(x.numSpotLightMaps), y.push(x.numHemiLights), y.push(x.numRectAreaLights), y.push(x.numDirLightShadows), y.push(x.numPointLightShadows), y.push(x.numSpotLightShadows), y.push(x.numSpotLightShadowsWithMaps), y.push(x.numLightProbes), y.push(x.shadowMapType), y.push(x.toneMapping), y.push(x.numClippingPlanes), y.push(x.numClipIntersection), y.push(x.depthPacking);
  }
  function S(y, x) {
    a.disableAll(), x.supportsVertexTextures && a.enable(0), x.instancing && a.enable(1), x.instancingColor && a.enable(2), x.instancingMorph && a.enable(3), x.matcap && a.enable(4), x.envMap && a.enable(5), x.normalMapObjectSpace && a.enable(6), x.normalMapTangentSpace && a.enable(7), x.clearcoat && a.enable(8), x.iridescence && a.enable(9), x.alphaTest && a.enable(10), x.vertexColors && a.enable(11), x.vertexAlphas && a.enable(12), x.vertexUv1s && a.enable(13), x.vertexUv2s && a.enable(14), x.vertexUv3s && a.enable(15), x.vertexTangents && a.enable(16), x.anisotropy && a.enable(17), x.alphaHash && a.enable(18), x.batching && a.enable(19), x.dispersion && a.enable(20), x.batchingColor && a.enable(21), y.push(a.mask), a.disableAll(), x.fog && a.enable(0), x.useFog && a.enable(1), x.flatShading && a.enable(2), x.logarithmicDepthBuffer && a.enable(3), x.reverseDepthBuffer && a.enable(4), x.skinning && a.enable(5), x.morphTargets && a.enable(6), x.morphNormals && a.enable(7), x.morphColors && a.enable(8), x.premultipliedAlpha && a.enable(9), x.shadowMapEnabled && a.enable(10), x.doubleSided && a.enable(11), x.flipSided && a.enable(12), x.useDepthPacking && a.enable(13), x.dithering && a.enable(14), x.transmission && a.enable(15), x.sheen && a.enable(16), x.opaque && a.enable(17), x.pointsUvs && a.enable(18), x.decodeVideoTexture && a.enable(19), x.decodeVideoTextureEmissive && a.enable(20), x.alphaToCoverage && a.enable(21), y.push(a.mask);
  }
  function g(y) {
    const x = _[y.type];
    let P;
    if (x) {
      const B = en[x];
      P = kh.clone(B.uniforms);
    } else
      P = y.uniforms;
    return P;
  }
  function R(y, x) {
    let P;
    for (let B = 0, O = h.length; B < O; B++) {
      const z = h[B];
      if (z.cacheKey === x) {
        P = z, ++P.usedTimes;
        break;
      }
    }
    return P === void 0 && (P = new em(i, x, y, r), h.push(P)), P;
  }
  function T(y) {
    if (--y.usedTimes === 0) {
      const x = h.indexOf(y);
      h[x] = h[h.length - 1], h.pop(), y.destroy();
    }
  }
  function w(y) {
    c.remove(y);
  }
  function C() {
    c.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: d,
    getUniforms: g,
    acquireProgram: R,
    releaseProgram: T,
    releaseShaderCache: w,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: h,
    dispose: C
  };
}
function om() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(o) {
    return i.has(o);
  }
  function e(o) {
    let a = i.get(o);
    return a === void 0 && (a = {}, i.set(o, a)), a;
  }
  function n(o) {
    i.delete(o);
  }
  function s(o, a, c) {
    i.get(o)[a] = c;
  }
  function r() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    has: t,
    get: e,
    remove: n,
    update: s,
    dispose: r
  };
}
function am(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id;
}
function Qa(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id;
}
function tc() {
  const i = [];
  let t = 0;
  const e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function o(u, p, f, _, v, m) {
    let d = i[t];
    return d === void 0 ? (d = {
      id: u.id,
      object: u,
      geometry: p,
      material: f,
      groupOrder: _,
      renderOrder: u.renderOrder,
      z: v,
      group: m
    }, i[t] = d) : (d.id = u.id, d.object = u, d.geometry = p, d.material = f, d.groupOrder = _, d.renderOrder = u.renderOrder, d.z = v, d.group = m), t++, d;
  }
  function a(u, p, f, _, v, m) {
    const d = o(u, p, f, _, v, m);
    f.transmission > 0 ? n.push(d) : f.transparent === !0 ? s.push(d) : e.push(d);
  }
  function c(u, p, f, _, v, m) {
    const d = o(u, p, f, _, v, m);
    f.transmission > 0 ? n.unshift(d) : f.transparent === !0 ? s.unshift(d) : e.unshift(d);
  }
  function l(u, p) {
    e.length > 1 && e.sort(u || am), n.length > 1 && n.sort(p || Qa), s.length > 1 && s.sort(p || Qa);
  }
  function h() {
    for (let u = t, p = i.length; u < p; u++) {
      const f = i[u];
      if (f.id === null) break;
      f.id = null, f.object = null, f.geometry = null, f.material = null, f.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: s,
    init: r,
    push: a,
    unshift: c,
    finish: h,
    sort: l
  };
}
function cm() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    const r = i.get(n);
    let o;
    return r === void 0 ? (o = new tc(), i.set(n, [o])) : s >= r.length ? (o = new tc(), r.push(o)) : o = r[s], o;
  }
  function e() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function lm() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new L(),
            color: new Wt()
          };
          break;
        case "SpotLight":
          e = {
            position: new L(),
            direction: new L(),
            color: new Wt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new L(),
            color: new Wt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new L(),
            skyColor: new Wt(),
            groundColor: new Wt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new Wt(),
            position: new L(),
            halfWidth: new L(),
            halfHeight: new L()
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
function hm() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new It()
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new It()
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new It(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
let um = 0;
function dm(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function fm(i) {
  const t = new lm(), e = hm(), n = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let l = 0; l < 9; l++) n.probe.push(new L());
  const s = new L(), r = new ie(), o = new ie();
  function a(l) {
    let h = 0, u = 0, p = 0;
    for (let y = 0; y < 9; y++) n.probe[y].set(0, 0, 0);
    let f = 0, _ = 0, v = 0, m = 0, d = 0, E = 0, S = 0, g = 0, R = 0, T = 0, w = 0;
    l.sort(dm);
    for (let y = 0, x = l.length; y < x; y++) {
      const P = l[y], B = P.color, O = P.intensity, z = P.distance, X = P.shadow && P.shadow.map ? P.shadow.map.texture : null;
      if (P.isAmbientLight)
        h += B.r * O, u += B.g * O, p += B.b * O;
      else if (P.isLightProbe) {
        for (let G = 0; G < 9; G++)
          n.probe[G].addScaledVector(P.sh.coefficients[G], O);
        w++;
      } else if (P.isDirectionalLight) {
        const G = t.get(P);
        if (G.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
          const Q = P.shadow, V = e.get(P);
          V.shadowIntensity = Q.intensity, V.shadowBias = Q.bias, V.shadowNormalBias = Q.normalBias, V.shadowRadius = Q.radius, V.shadowMapSize = Q.mapSize, n.directionalShadow[f] = V, n.directionalShadowMap[f] = X, n.directionalShadowMatrix[f] = P.shadow.matrix, E++;
        }
        n.directional[f] = G, f++;
      } else if (P.isSpotLight) {
        const G = t.get(P);
        G.position.setFromMatrixPosition(P.matrixWorld), G.color.copy(B).multiplyScalar(O), G.distance = z, G.coneCos = Math.cos(P.angle), G.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), G.decay = P.decay, n.spot[v] = G;
        const Q = P.shadow;
        if (P.map && (n.spotLightMap[R] = P.map, R++, Q.updateMatrices(P), P.castShadow && T++), n.spotLightMatrix[v] = Q.matrix, P.castShadow) {
          const V = e.get(P);
          V.shadowIntensity = Q.intensity, V.shadowBias = Q.bias, V.shadowNormalBias = Q.normalBias, V.shadowRadius = Q.radius, V.shadowMapSize = Q.mapSize, n.spotShadow[v] = V, n.spotShadowMap[v] = X, g++;
        }
        v++;
      } else if (P.isRectAreaLight) {
        const G = t.get(P);
        G.color.copy(B).multiplyScalar(O), G.halfWidth.set(P.width * 0.5, 0, 0), G.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[m] = G, m++;
      } else if (P.isPointLight) {
        const G = t.get(P);
        if (G.color.copy(P.color).multiplyScalar(P.intensity), G.distance = P.distance, G.decay = P.decay, P.castShadow) {
          const Q = P.shadow, V = e.get(P);
          V.shadowIntensity = Q.intensity, V.shadowBias = Q.bias, V.shadowNormalBias = Q.normalBias, V.shadowRadius = Q.radius, V.shadowMapSize = Q.mapSize, V.shadowCameraNear = Q.camera.near, V.shadowCameraFar = Q.camera.far, n.pointShadow[_] = V, n.pointShadowMap[_] = X, n.pointShadowMatrix[_] = P.shadow.matrix, S++;
        }
        n.point[_] = G, _++;
      } else if (P.isHemisphereLight) {
        const G = t.get(P);
        G.skyColor.copy(P.color).multiplyScalar(O), G.groundColor.copy(P.groundColor).multiplyScalar(O), n.hemi[d] = G, d++;
      }
    }
    m > 0 && (i.has("OES_texture_float_linear") === !0 ? (n.rectAreaLTC1 = ct.LTC_FLOAT_1, n.rectAreaLTC2 = ct.LTC_FLOAT_2) : (n.rectAreaLTC1 = ct.LTC_HALF_1, n.rectAreaLTC2 = ct.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = u, n.ambient[2] = p;
    const C = n.hash;
    (C.directionalLength !== f || C.pointLength !== _ || C.spotLength !== v || C.rectAreaLength !== m || C.hemiLength !== d || C.numDirectionalShadows !== E || C.numPointShadows !== S || C.numSpotShadows !== g || C.numSpotMaps !== R || C.numLightProbes !== w) && (n.directional.length = f, n.spot.length = v, n.rectArea.length = m, n.point.length = _, n.hemi.length = d, n.directionalShadow.length = E, n.directionalShadowMap.length = E, n.pointShadow.length = S, n.pointShadowMap.length = S, n.spotShadow.length = g, n.spotShadowMap.length = g, n.directionalShadowMatrix.length = E, n.pointShadowMatrix.length = S, n.spotLightMatrix.length = g + R - T, n.spotLightMap.length = R, n.numSpotLightShadowsWithMaps = T, n.numLightProbes = w, C.directionalLength = f, C.pointLength = _, C.spotLength = v, C.rectAreaLength = m, C.hemiLength = d, C.numDirectionalShadows = E, C.numPointShadows = S, C.numSpotShadows = g, C.numSpotMaps = R, C.numLightProbes = w, n.version = um++);
  }
  function c(l, h) {
    let u = 0, p = 0, f = 0, _ = 0, v = 0;
    const m = h.matrixWorldInverse;
    for (let d = 0, E = l.length; d < E; d++) {
      const S = l[d];
      if (S.isDirectionalLight) {
        const g = n.directional[u];
        g.direction.setFromMatrixPosition(S.matrixWorld), s.setFromMatrixPosition(S.target.matrixWorld), g.direction.sub(s), g.direction.transformDirection(m), u++;
      } else if (S.isSpotLight) {
        const g = n.spot[f];
        g.position.setFromMatrixPosition(S.matrixWorld), g.position.applyMatrix4(m), g.direction.setFromMatrixPosition(S.matrixWorld), s.setFromMatrixPosition(S.target.matrixWorld), g.direction.sub(s), g.direction.transformDirection(m), f++;
      } else if (S.isRectAreaLight) {
        const g = n.rectArea[_];
        g.position.setFromMatrixPosition(S.matrixWorld), g.position.applyMatrix4(m), o.identity(), r.copy(S.matrixWorld), r.premultiply(m), o.extractRotation(r), g.halfWidth.set(S.width * 0.5, 0, 0), g.halfHeight.set(0, S.height * 0.5, 0), g.halfWidth.applyMatrix4(o), g.halfHeight.applyMatrix4(o), _++;
      } else if (S.isPointLight) {
        const g = n.point[p];
        g.position.setFromMatrixPosition(S.matrixWorld), g.position.applyMatrix4(m), p++;
      } else if (S.isHemisphereLight) {
        const g = n.hemi[v];
        g.direction.setFromMatrixPosition(S.matrixWorld), g.direction.transformDirection(m), v++;
      }
    }
  }
  return {
    setup: a,
    setupView: c,
    state: n
  };
}
function ec(i) {
  const t = new fm(i), e = [], n = [];
  function s(h) {
    l.camera = h, e.length = 0, n.length = 0;
  }
  function r(h) {
    e.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    t.setup(e);
  }
  function c(h) {
    t.setupView(e, h);
  }
  const l = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {}
  };
  return {
    init: s,
    state: l,
    setupLights: a,
    setupLightsView: c,
    pushLight: r,
    pushShadow: o
  };
}
function pm(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(s, r = 0) {
    const o = t.get(s);
    let a;
    return o === void 0 ? (a = new ec(i), t.set(s, [a])) : r >= o.length ? (a = new ec(i), o.push(a)) : a = o[r], a;
  }
  function n() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: e,
    dispose: n
  };
}
class mm extends Fi {
  static get type() {
    return "MeshDepthMaterial";
  }
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.depthPacking = lh, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class _m extends Fi {
  static get type() {
    return "MeshDistanceMaterial";
  }
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
const gm = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, vm = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function xm(i, t, e) {
  let n = new ko();
  const s = new It(), r = new It(), o = new de(), a = new mm({ depthPacking: hh }), c = new _m(), l = {}, h = e.maxTextureSize, u = { [In]: Ne, [Ne]: In, [We]: We }, p = new an({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new It() },
      radius: { value: 4 }
    },
    vertexShader: gm,
    fragmentShader: vm
  }), f = p.clone();
  f.defines.HORIZONTAL_PASS = 1;
  const _ = new Ce();
  _.setAttribute(
    "position",
    new Re(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const v = new ge(_, p), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Fc;
  let d = this.type;
  this.render = function(T, w, C) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || T.length === 0) return;
    const y = i.getRenderTarget(), x = i.getActiveCubeFace(), P = i.getActiveMipmapLevel(), B = i.state;
    B.setBlending(Dn), B.buffers.color.setClear(1, 1, 1, 1), B.buffers.depth.setTest(!0), B.setScissorTest(!1);
    const O = d !== mn && this.type === mn, z = d === mn && this.type !== mn;
    for (let X = 0, G = T.length; X < G; X++) {
      const Q = T[X], V = Q.shadow;
      if (V === void 0) {
        console.warn("THREE.WebGLShadowMap:", Q, "has no shadow.");
        continue;
      }
      if (V.autoUpdate === !1 && V.needsUpdate === !1) continue;
      s.copy(V.mapSize);
      const rt = V.getFrameExtents();
      if (s.multiply(rt), r.copy(V.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / rt.x), s.x = r.x * rt.x, V.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / rt.y), s.y = r.y * rt.y, V.mapSize.y = r.y)), V.map === null || O === !0 || z === !0) {
        const vt = this.type !== mn ? { minFilter: ze, magFilter: ze } : {};
        V.map !== null && V.map.dispose(), V.map = new jn(s.x, s.y, vt), V.map.texture.name = Q.name + ".shadowMap", V.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(V.map), i.clear();
      const ut = V.getViewportCount();
      for (let vt = 0; vt < ut; vt++) {
        const Tt = V.getViewport(vt);
        o.set(
          r.x * Tt.x,
          r.y * Tt.y,
          r.x * Tt.z,
          r.y * Tt.w
        ), B.viewport(o), V.updateMatrices(Q, vt), n = V.getFrustum(), g(w, C, V.camera, Q, this.type);
      }
      V.isPointLightShadow !== !0 && this.type === mn && E(V, C), V.needsUpdate = !1;
    }
    d = this.type, m.needsUpdate = !1, i.setRenderTarget(y, x, P);
  };
  function E(T, w) {
    const C = t.update(v);
    p.defines.VSM_SAMPLES !== T.blurSamples && (p.defines.VSM_SAMPLES = T.blurSamples, f.defines.VSM_SAMPLES = T.blurSamples, p.needsUpdate = !0, f.needsUpdate = !0), T.mapPass === null && (T.mapPass = new jn(s.x, s.y)), p.uniforms.shadow_pass.value = T.map.texture, p.uniforms.resolution.value = T.mapSize, p.uniforms.radius.value = T.radius, i.setRenderTarget(T.mapPass), i.clear(), i.renderBufferDirect(w, null, C, p, v, null), f.uniforms.shadow_pass.value = T.mapPass.texture, f.uniforms.resolution.value = T.mapSize, f.uniforms.radius.value = T.radius, i.setRenderTarget(T.map), i.clear(), i.renderBufferDirect(w, null, C, f, v, null);
  }
  function S(T, w, C, y) {
    let x = null;
    const P = C.isPointLight === !0 ? T.customDistanceMaterial : T.customDepthMaterial;
    if (P !== void 0)
      x = P;
    else if (x = C.isPointLight === !0 ? c : a, i.localClippingEnabled && w.clipShadows === !0 && Array.isArray(w.clippingPlanes) && w.clippingPlanes.length !== 0 || w.displacementMap && w.displacementScale !== 0 || w.alphaMap && w.alphaTest > 0 || w.map && w.alphaTest > 0) {
      const B = x.uuid, O = w.uuid;
      let z = l[B];
      z === void 0 && (z = {}, l[B] = z);
      let X = z[O];
      X === void 0 && (X = x.clone(), z[O] = X, w.addEventListener("dispose", R)), x = X;
    }
    if (x.visible = w.visible, x.wireframe = w.wireframe, y === mn ? x.side = w.shadowSide !== null ? w.shadowSide : w.side : x.side = w.shadowSide !== null ? w.shadowSide : u[w.side], x.alphaMap = w.alphaMap, x.alphaTest = w.alphaTest, x.map = w.map, x.clipShadows = w.clipShadows, x.clippingPlanes = w.clippingPlanes, x.clipIntersection = w.clipIntersection, x.displacementMap = w.displacementMap, x.displacementScale = w.displacementScale, x.displacementBias = w.displacementBias, x.wireframeLinewidth = w.wireframeLinewidth, x.linewidth = w.linewidth, C.isPointLight === !0 && x.isMeshDistanceMaterial === !0) {
      const B = i.properties.get(x);
      B.light = C;
    }
    return x;
  }
  function g(T, w, C, y, x) {
    if (T.visible === !1) return;
    if (T.layers.test(w.layers) && (T.isMesh || T.isLine || T.isPoints) && (T.castShadow || T.receiveShadow && x === mn) && (!T.frustumCulled || n.intersectsObject(T))) {
      T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse, T.matrixWorld);
      const O = t.update(T), z = T.material;
      if (Array.isArray(z)) {
        const X = O.groups;
        for (let G = 0, Q = X.length; G < Q; G++) {
          const V = X[G], rt = z[V.materialIndex];
          if (rt && rt.visible) {
            const ut = S(T, rt, y, x);
            T.onBeforeShadow(i, T, w, C, O, ut, V), i.renderBufferDirect(C, null, O, ut, T, V), T.onAfterShadow(i, T, w, C, O, ut, V);
          }
        }
      } else if (z.visible) {
        const X = S(T, z, y, x);
        T.onBeforeShadow(i, T, w, C, O, X, null), i.renderBufferDirect(C, null, O, X, T, null), T.onAfterShadow(i, T, w, C, O, X, null);
      }
    }
    const B = T.children;
    for (let O = 0, z = B.length; O < z; O++)
      g(B[O], w, C, y, x);
  }
  function R(T) {
    T.target.removeEventListener("dispose", R);
    for (const C in l) {
      const y = l[C], x = T.target.uuid;
      x in y && (y[x].dispose(), delete y[x]);
    }
  }
}
const Mm = {
  [Vr]: Wr,
  [Xr]: jr,
  [qr]: Kr,
  [wi]: Yr,
  [Wr]: Vr,
  [jr]: Xr,
  [Kr]: qr,
  [Yr]: wi
};
function Sm(i, t) {
  function e() {
    let D = !1;
    const lt = new de();
    let W = null;
    const Z = new de(0, 0, 0, 0);
    return {
      setMask: function(pt) {
        W !== pt && !D && (i.colorMask(pt, pt, pt, pt), W = pt);
      },
      setLocked: function(pt) {
        D = pt;
      },
      setClear: function(pt, dt, Ot, ue, Se) {
        Se === !0 && (pt *= ue, dt *= ue, Ot *= ue), lt.set(pt, dt, Ot, ue), Z.equals(lt) === !1 && (i.clearColor(pt, dt, Ot, ue), Z.copy(lt));
      },
      reset: function() {
        D = !1, W = null, Z.set(-1, 0, 0, 0);
      }
    };
  }
  function n() {
    let D = !1, lt = !1, W = null, Z = null, pt = null;
    return {
      setReversed: function(dt) {
        if (lt !== dt) {
          const Ot = t.get("EXT_clip_control");
          lt ? Ot.clipControlEXT(Ot.LOWER_LEFT_EXT, Ot.ZERO_TO_ONE_EXT) : Ot.clipControlEXT(Ot.LOWER_LEFT_EXT, Ot.NEGATIVE_ONE_TO_ONE_EXT);
          const ue = pt;
          pt = null, this.setClear(ue);
        }
        lt = dt;
      },
      getReversed: function() {
        return lt;
      },
      setTest: function(dt) {
        dt ? at(i.DEPTH_TEST) : Pt(i.DEPTH_TEST);
      },
      setMask: function(dt) {
        W !== dt && !D && (i.depthMask(dt), W = dt);
      },
      setFunc: function(dt) {
        if (lt && (dt = Mm[dt]), Z !== dt) {
          switch (dt) {
            case Vr:
              i.depthFunc(i.NEVER);
              break;
            case Wr:
              i.depthFunc(i.ALWAYS);
              break;
            case Xr:
              i.depthFunc(i.LESS);
              break;
            case wi:
              i.depthFunc(i.LEQUAL);
              break;
            case qr:
              i.depthFunc(i.EQUAL);
              break;
            case Yr:
              i.depthFunc(i.GEQUAL);
              break;
            case jr:
              i.depthFunc(i.GREATER);
              break;
            case Kr:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          Z = dt;
        }
      },
      setLocked: function(dt) {
        D = dt;
      },
      setClear: function(dt) {
        pt !== dt && (lt && (dt = 1 - dt), i.clearDepth(dt), pt = dt);
      },
      reset: function() {
        D = !1, W = null, Z = null, pt = null, lt = !1;
      }
    };
  }
  function s() {
    let D = !1, lt = null, W = null, Z = null, pt = null, dt = null, Ot = null, ue = null, Se = null;
    return {
      setTest: function(Jt) {
        D || (Jt ? at(i.STENCIL_TEST) : Pt(i.STENCIL_TEST));
      },
      setMask: function(Jt) {
        lt !== Jt && !D && (i.stencilMask(Jt), lt = Jt);
      },
      setFunc: function(Jt, Xe, cn) {
        (W !== Jt || Z !== Xe || pt !== cn) && (i.stencilFunc(Jt, Xe, cn), W = Jt, Z = Xe, pt = cn);
      },
      setOp: function(Jt, Xe, cn) {
        (dt !== Jt || Ot !== Xe || ue !== cn) && (i.stencilOp(Jt, Xe, cn), dt = Jt, Ot = Xe, ue = cn);
      },
      setLocked: function(Jt) {
        D = Jt;
      },
      setClear: function(Jt) {
        Se !== Jt && (i.clearStencil(Jt), Se = Jt);
      },
      reset: function() {
        D = !1, lt = null, W = null, Z = null, pt = null, dt = null, Ot = null, ue = null, Se = null;
      }
    };
  }
  const r = new e(), o = new n(), a = new s(), c = /* @__PURE__ */ new WeakMap(), l = /* @__PURE__ */ new WeakMap();
  let h = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), f = [], _ = null, v = !1, m = null, d = null, E = null, S = null, g = null, R = null, T = null, w = new Wt(0, 0, 0), C = 0, y = !1, x = null, P = null, B = null, O = null, z = null;
  const X = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let G = !1, Q = 0;
  const V = i.getParameter(i.VERSION);
  V.indexOf("WebGL") !== -1 ? (Q = parseFloat(/^WebGL (\d)/.exec(V)[1]), G = Q >= 1) : V.indexOf("OpenGL ES") !== -1 && (Q = parseFloat(/^OpenGL ES (\d)/.exec(V)[1]), G = Q >= 2);
  let rt = null, ut = {};
  const vt = i.getParameter(i.SCISSOR_BOX), Tt = i.getParameter(i.VIEWPORT), At = new de().fromArray(vt), q = new de().fromArray(Tt);
  function et(D, lt, W, Z) {
    const pt = new Uint8Array(4), dt = i.createTexture();
    i.bindTexture(D, dt), i.texParameteri(D, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(D, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let Ot = 0; Ot < W; Ot++)
      D === i.TEXTURE_3D || D === i.TEXTURE_2D_ARRAY ? i.texImage3D(lt, 0, i.RGBA, 1, 1, Z, 0, i.RGBA, i.UNSIGNED_BYTE, pt) : i.texImage2D(lt + Ot, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, pt);
    return dt;
  }
  const xt = {};
  xt[i.TEXTURE_2D] = et(i.TEXTURE_2D, i.TEXTURE_2D, 1), xt[i.TEXTURE_CUBE_MAP] = et(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), xt[i.TEXTURE_2D_ARRAY] = et(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), xt[i.TEXTURE_3D] = et(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), o.setClear(1), a.setClear(0), at(i.DEPTH_TEST), o.setFunc(wi), $(!1), st(ra), at(i.CULL_FACE), N(Dn);
  function at(D) {
    h[D] !== !0 && (i.enable(D), h[D] = !0);
  }
  function Pt(D) {
    h[D] !== !1 && (i.disable(D), h[D] = !1);
  }
  function Dt(D, lt) {
    return u[D] !== lt ? (i.bindFramebuffer(D, lt), u[D] = lt, D === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = lt), D === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = lt), !0) : !1;
  }
  function Ht(D, lt) {
    let W = f, Z = !1;
    if (D) {
      W = p.get(lt), W === void 0 && (W = [], p.set(lt, W));
      const pt = D.textures;
      if (W.length !== pt.length || W[0] !== i.COLOR_ATTACHMENT0) {
        for (let dt = 0, Ot = pt.length; dt < Ot; dt++)
          W[dt] = i.COLOR_ATTACHMENT0 + dt;
        W.length = pt.length, Z = !0;
      }
    } else
      W[0] !== i.BACK && (W[0] = i.BACK, Z = !0);
    Z && i.drawBuffers(W);
  }
  function se(D) {
    return _ !== D ? (i.useProgram(D), _ = D, !0) : !1;
  }
  const Xt = {
    [Vn]: i.FUNC_ADD,
    [Fl]: i.FUNC_SUBTRACT,
    [Ol]: i.FUNC_REVERSE_SUBTRACT
  };
  Xt[Bl] = i.MIN, Xt[zl] = i.MAX;
  const ae = {
    [Hl]: i.ZERO,
    [kl]: i.ONE,
    [Gl]: i.SRC_COLOR,
    [kr]: i.SRC_ALPHA,
    [jl]: i.SRC_ALPHA_SATURATE,
    [ql]: i.DST_COLOR,
    [Wl]: i.DST_ALPHA,
    [Vl]: i.ONE_MINUS_SRC_COLOR,
    [Gr]: i.ONE_MINUS_SRC_ALPHA,
    [Yl]: i.ONE_MINUS_DST_COLOR,
    [Xl]: i.ONE_MINUS_DST_ALPHA,
    [Kl]: i.CONSTANT_COLOR,
    [$l]: i.ONE_MINUS_CONSTANT_COLOR,
    [Zl]: i.CONSTANT_ALPHA,
    [Jl]: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function N(D, lt, W, Z, pt, dt, Ot, ue, Se, Jt) {
    if (D === Dn) {
      v === !0 && (Pt(i.BLEND), v = !1);
      return;
    }
    if (v === !1 && (at(i.BLEND), v = !0), D !== Nl) {
      if (D !== m || Jt !== y) {
        if ((d !== Vn || g !== Vn) && (i.blendEquation(i.FUNC_ADD), d = Vn, g = Vn), Jt)
          switch (D) {
            case yi:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case oa:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case aa:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case ca:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        else
          switch (D) {
            case yi:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case oa:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case aa:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case ca:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", D);
              break;
          }
        E = null, S = null, R = null, T = null, w.set(0, 0, 0), C = 0, m = D, y = Jt;
      }
      return;
    }
    pt = pt || lt, dt = dt || W, Ot = Ot || Z, (lt !== d || pt !== g) && (i.blendEquationSeparate(Xt[lt], Xt[pt]), d = lt, g = pt), (W !== E || Z !== S || dt !== R || Ot !== T) && (i.blendFuncSeparate(ae[W], ae[Z], ae[dt], ae[Ot]), E = W, S = Z, R = dt, T = Ot), (ue.equals(w) === !1 || Se !== C) && (i.blendColor(ue.r, ue.g, ue.b, Se), w.copy(ue), C = Se), m = D, y = !1;
  }
  function Pe(D, lt) {
    D.side === We ? Pt(i.CULL_FACE) : at(i.CULL_FACE);
    let W = D.side === Ne;
    lt && (W = !W), $(W), D.blending === yi && D.transparent === !1 ? N(Dn) : N(D.blending, D.blendEquation, D.blendSrc, D.blendDst, D.blendEquationAlpha, D.blendSrcAlpha, D.blendDstAlpha, D.blendColor, D.blendAlpha, D.premultipliedAlpha), o.setFunc(D.depthFunc), o.setTest(D.depthTest), o.setMask(D.depthWrite), r.setMask(D.colorWrite);
    const Z = D.stencilWrite;
    a.setTest(Z), Z && (a.setMask(D.stencilWriteMask), a.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask), a.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)), wt(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits), D.alphaToCoverage === !0 ? at(i.SAMPLE_ALPHA_TO_COVERAGE) : Pt(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function $(D) {
    x !== D && (D ? i.frontFace(i.CW) : i.frontFace(i.CCW), x = D);
  }
  function st(D) {
    D !== Ll ? (at(i.CULL_FACE), D !== P && (D === ra ? i.cullFace(i.BACK) : D === Il ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Pt(i.CULL_FACE), P = D;
  }
  function tt(D) {
    D !== B && (G && i.lineWidth(D), B = D);
  }
  function wt(D, lt, W) {
    D ? (at(i.POLYGON_OFFSET_FILL), (O !== lt || z !== W) && (i.polygonOffset(lt, W), O = lt, z = W)) : Pt(i.POLYGON_OFFSET_FILL);
  }
  function ot(D) {
    D ? at(i.SCISSOR_TEST) : Pt(i.SCISSOR_TEST);
  }
  function A(D) {
    D === void 0 && (D = i.TEXTURE0 + X - 1), rt !== D && (i.activeTexture(D), rt = D);
  }
  function M(D, lt, W) {
    W === void 0 && (rt === null ? W = i.TEXTURE0 + X - 1 : W = rt);
    let Z = ut[W];
    Z === void 0 && (Z = { type: void 0, texture: void 0 }, ut[W] = Z), (Z.type !== D || Z.texture !== lt) && (rt !== W && (i.activeTexture(W), rt = W), i.bindTexture(D, lt || xt[D]), Z.type = D, Z.texture = lt);
  }
  function F() {
    const D = ut[rt];
    D !== void 0 && D.type !== void 0 && (i.bindTexture(D.type, null), D.type = void 0, D.texture = void 0);
  }
  function K() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function J() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function j() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Mt() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function ht() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function mt() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Yt() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function nt() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function _t() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Lt() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (D) {
      console.error("THREE.WebGLState:", D);
    }
  }
  function Ut(D) {
    At.equals(D) === !1 && (i.scissor(D.x, D.y, D.z, D.w), At.copy(D));
  }
  function gt(D) {
    q.equals(D) === !1 && (i.viewport(D.x, D.y, D.z, D.w), q.copy(D));
  }
  function qt(D, lt) {
    let W = l.get(lt);
    W === void 0 && (W = /* @__PURE__ */ new WeakMap(), l.set(lt, W));
    let Z = W.get(D);
    Z === void 0 && (Z = i.getUniformBlockIndex(lt, D.name), W.set(D, Z));
  }
  function kt(D, lt) {
    const Z = l.get(lt).get(D);
    c.get(lt) !== Z && (i.uniformBlockBinding(lt, Z, D.__bindingPointIndex), c.set(lt, Z));
  }
  function ee() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), o.setReversed(!1), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), h = {}, rt = null, ut = {}, u = {}, p = /* @__PURE__ */ new WeakMap(), f = [], _ = null, v = !1, m = null, d = null, E = null, S = null, g = null, R = null, T = null, w = new Wt(0, 0, 0), C = 0, y = !1, x = null, P = null, B = null, O = null, z = null, At.set(0, 0, i.canvas.width, i.canvas.height), q.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), o.reset(), a.reset();
  }
  return {
    buffers: {
      color: r,
      depth: o,
      stencil: a
    },
    enable: at,
    disable: Pt,
    bindFramebuffer: Dt,
    drawBuffers: Ht,
    useProgram: se,
    setBlending: N,
    setMaterial: Pe,
    setFlipSided: $,
    setCullFace: st,
    setLineWidth: tt,
    setPolygonOffset: wt,
    setScissorTest: ot,
    activeTexture: A,
    bindTexture: M,
    unbindTexture: F,
    compressedTexImage2D: K,
    compressedTexImage3D: J,
    texImage2D: _t,
    texImage3D: Lt,
    updateUBOMapping: qt,
    uniformBlockBinding: kt,
    texStorage2D: Yt,
    texStorage3D: nt,
    texSubImage2D: j,
    texSubImage3D: Mt,
    compressedTexSubImage2D: ht,
    compressedTexSubImage3D: mt,
    scissor: Ut,
    viewport: gt,
    reset: ee
  };
}
function nc(i, t, e, n) {
  const s = ym(n);
  switch (e) {
    case Gc:
      return i * t;
    case Wc:
      return i * t;
    case Xc:
      return i * t * 2;
    case Fo:
      return i * t / s.components * s.byteLength;
    case Oo:
      return i * t / s.components * s.byteLength;
    case qc:
      return i * t * 2 / s.components * s.byteLength;
    case Bo:
      return i * t * 2 / s.components * s.byteLength;
    case Vc:
      return i * t * 3 / s.components * s.byteLength;
    case Ze:
      return i * t * 4 / s.components * s.byteLength;
    case zo:
      return i * t * 4 / s.components * s.byteLength;
    case Ns:
    case Fs:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Os:
    case Bs:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case eo:
    case io:
      return Math.max(i, 16) * Math.max(t, 8) / 4;
    case to:
    case no:
      return Math.max(i, 8) * Math.max(t, 8) / 2;
    case so:
    case ro:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case oo:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case ao:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case co:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case lo:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case ho:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case uo:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case fo:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case po:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case mo:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case _o:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case go:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case vo:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case xo:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case Mo:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case So:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case zs:
    case yo:
    case Eo:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    case Yc:
    case bo:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case To:
    case Ao:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(
    `Unable to determine texture byte length for ${e} format.`
  );
}
function ym(i) {
  switch (i) {
    case xn:
    case zc:
      return { byteLength: 1, components: 1 };
    case es:
    case Hc:
    case is:
      return { byteLength: 2, components: 1 };
    case Uo:
    case No:
      return { byteLength: 2, components: 4 };
    case Yn:
    case Io:
    case sn:
      return { byteLength: 4, components: 1 };
    case kc:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
function Em(i, t, e, n, s, r, o) {
  const a = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), l = new It(), h = /* @__PURE__ */ new WeakMap();
  let u;
  const p = /* @__PURE__ */ new WeakMap();
  let f = !1;
  try {
    f = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function _(A, M) {
    return f ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(A, M)
    ) : Ws("canvas");
  }
  function v(A, M, F) {
    let K = 1;
    const J = ot(A);
    if ((J.width > F || J.height > F) && (K = F / Math.max(J.width, J.height)), K < 1)
      if (typeof HTMLImageElement < "u" && A instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && A instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && A instanceof ImageBitmap || typeof VideoFrame < "u" && A instanceof VideoFrame) {
        const j = Math.floor(K * J.width), Mt = Math.floor(K * J.height);
        u === void 0 && (u = _(j, Mt));
        const ht = M ? _(j, Mt) : u;
        return ht.width = j, ht.height = Mt, ht.getContext("2d").drawImage(A, 0, 0, j, Mt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + J.width + "x" + J.height + ") to (" + j + "x" + Mt + ")."), ht;
      } else
        return "data" in A && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + J.width + "x" + J.height + ")."), A;
    return A;
  }
  function m(A) {
    return A.generateMipmaps;
  }
  function d(A) {
    i.generateMipmap(A);
  }
  function E(A) {
    return A.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : A.isWebGL3DRenderTarget ? i.TEXTURE_3D : A.isWebGLArrayRenderTarget || A.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
  }
  function S(A, M, F, K, J = !1) {
    if (A !== null) {
      if (i[A] !== void 0) return i[A];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + A + "'");
    }
    let j = M;
    if (M === i.RED && (F === i.FLOAT && (j = i.R32F), F === i.HALF_FLOAT && (j = i.R16F), F === i.UNSIGNED_BYTE && (j = i.R8)), M === i.RED_INTEGER && (F === i.UNSIGNED_BYTE && (j = i.R8UI), F === i.UNSIGNED_SHORT && (j = i.R16UI), F === i.UNSIGNED_INT && (j = i.R32UI), F === i.BYTE && (j = i.R8I), F === i.SHORT && (j = i.R16I), F === i.INT && (j = i.R32I)), M === i.RG && (F === i.FLOAT && (j = i.RG32F), F === i.HALF_FLOAT && (j = i.RG16F), F === i.UNSIGNED_BYTE && (j = i.RG8)), M === i.RG_INTEGER && (F === i.UNSIGNED_BYTE && (j = i.RG8UI), F === i.UNSIGNED_SHORT && (j = i.RG16UI), F === i.UNSIGNED_INT && (j = i.RG32UI), F === i.BYTE && (j = i.RG8I), F === i.SHORT && (j = i.RG16I), F === i.INT && (j = i.RG32I)), M === i.RGB_INTEGER && (F === i.UNSIGNED_BYTE && (j = i.RGB8UI), F === i.UNSIGNED_SHORT && (j = i.RGB16UI), F === i.UNSIGNED_INT && (j = i.RGB32UI), F === i.BYTE && (j = i.RGB8I), F === i.SHORT && (j = i.RGB16I), F === i.INT && (j = i.RGB32I)), M === i.RGBA_INTEGER && (F === i.UNSIGNED_BYTE && (j = i.RGBA8UI), F === i.UNSIGNED_SHORT && (j = i.RGBA16UI), F === i.UNSIGNED_INT && (j = i.RGBA32UI), F === i.BYTE && (j = i.RGBA8I), F === i.SHORT && (j = i.RGBA16I), F === i.INT && (j = i.RGBA32I)), M === i.RGB && F === i.UNSIGNED_INT_5_9_9_9_REV && (j = i.RGB9_E5), M === i.RGBA) {
      const Mt = J ? Ks : jt.getTransfer(K);
      F === i.FLOAT && (j = i.RGBA32F), F === i.HALF_FLOAT && (j = i.RGBA16F), F === i.UNSIGNED_BYTE && (j = Mt === Qt ? i.SRGB8_ALPHA8 : i.RGBA8), F === i.UNSIGNED_SHORT_4_4_4_4 && (j = i.RGBA4), F === i.UNSIGNED_SHORT_5_5_5_1 && (j = i.RGB5_A1);
    }
    return (j === i.R16F || j === i.R32F || j === i.RG16F || j === i.RG32F || j === i.RGBA16F || j === i.RGBA32F) && t.get("EXT_color_buffer_float"), j;
  }
  function g(A, M) {
    let F;
    return A ? M === null || M === Yn || M === Pi ? F = i.DEPTH24_STENCIL8 : M === sn ? F = i.DEPTH32F_STENCIL8 : M === es && (F = i.DEPTH24_STENCIL8, console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : M === null || M === Yn || M === Pi ? F = i.DEPTH_COMPONENT24 : M === sn ? F = i.DEPTH_COMPONENT32F : M === es && (F = i.DEPTH_COMPONENT16), F;
  }
  function R(A, M) {
    return m(A) === !0 || A.isFramebufferTexture && A.minFilter !== ze && A.minFilter !== nn ? Math.log2(Math.max(M.width, M.height)) + 1 : A.mipmaps !== void 0 && A.mipmaps.length > 0 ? A.mipmaps.length : A.isCompressedTexture && Array.isArray(A.image) ? M.mipmaps.length : 1;
  }
  function T(A) {
    const M = A.target;
    M.removeEventListener("dispose", T), C(M), M.isVideoTexture && h.delete(M);
  }
  function w(A) {
    const M = A.target;
    M.removeEventListener("dispose", w), x(M);
  }
  function C(A) {
    const M = n.get(A);
    if (M.__webglInit === void 0) return;
    const F = A.source, K = p.get(F);
    if (K) {
      const J = K[M.__cacheKey];
      J.usedTimes--, J.usedTimes === 0 && y(A), Object.keys(K).length === 0 && p.delete(F);
    }
    n.remove(A);
  }
  function y(A) {
    const M = n.get(A);
    i.deleteTexture(M.__webglTexture);
    const F = A.source, K = p.get(F);
    delete K[M.__cacheKey], o.memory.textures--;
  }
  function x(A) {
    const M = n.get(A);
    if (A.depthTexture && (A.depthTexture.dispose(), n.remove(A.depthTexture)), A.isWebGLCubeRenderTarget)
      for (let K = 0; K < 6; K++) {
        if (Array.isArray(M.__webglFramebuffer[K]))
          for (let J = 0; J < M.__webglFramebuffer[K].length; J++) i.deleteFramebuffer(M.__webglFramebuffer[K][J]);
        else
          i.deleteFramebuffer(M.__webglFramebuffer[K]);
        M.__webglDepthbuffer && i.deleteRenderbuffer(M.__webglDepthbuffer[K]);
      }
    else {
      if (Array.isArray(M.__webglFramebuffer))
        for (let K = 0; K < M.__webglFramebuffer.length; K++) i.deleteFramebuffer(M.__webglFramebuffer[K]);
      else
        i.deleteFramebuffer(M.__webglFramebuffer);
      if (M.__webglDepthbuffer && i.deleteRenderbuffer(M.__webglDepthbuffer), M.__webglMultisampledFramebuffer && i.deleteFramebuffer(M.__webglMultisampledFramebuffer), M.__webglColorRenderbuffer)
        for (let K = 0; K < M.__webglColorRenderbuffer.length; K++)
          M.__webglColorRenderbuffer[K] && i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);
      M.__webglDepthRenderbuffer && i.deleteRenderbuffer(M.__webglDepthRenderbuffer);
    }
    const F = A.textures;
    for (let K = 0, J = F.length; K < J; K++) {
      const j = n.get(F[K]);
      j.__webglTexture && (i.deleteTexture(j.__webglTexture), o.memory.textures--), n.remove(F[K]);
    }
    n.remove(A);
  }
  let P = 0;
  function B() {
    P = 0;
  }
  function O() {
    const A = P;
    return A >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + A + " texture units while this GPU supports only " + s.maxTextures), P += 1, A;
  }
  function z(A) {
    const M = [];
    return M.push(A.wrapS), M.push(A.wrapT), M.push(A.wrapR || 0), M.push(A.magFilter), M.push(A.minFilter), M.push(A.anisotropy), M.push(A.internalFormat), M.push(A.format), M.push(A.type), M.push(A.generateMipmaps), M.push(A.premultiplyAlpha), M.push(A.flipY), M.push(A.unpackAlignment), M.push(A.colorSpace), M.join();
  }
  function X(A, M) {
    const F = n.get(A);
    if (A.isVideoTexture && tt(A), A.isRenderTargetTexture === !1 && A.version > 0 && F.__version !== A.version) {
      const K = A.image;
      if (K === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (K.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        q(F, A, M);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, F.__webglTexture, i.TEXTURE0 + M);
  }
  function G(A, M) {
    const F = n.get(A);
    if (A.version > 0 && F.__version !== A.version) {
      q(F, A, M);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, F.__webglTexture, i.TEXTURE0 + M);
  }
  function Q(A, M) {
    const F = n.get(A);
    if (A.version > 0 && F.__version !== A.version) {
      q(F, A, M);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, F.__webglTexture, i.TEXTURE0 + M);
  }
  function V(A, M) {
    const F = n.get(A);
    if (A.version > 0 && F.__version !== A.version) {
      et(F, A, M);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, F.__webglTexture, i.TEXTURE0 + M);
  }
  const rt = {
    [Jr]: i.REPEAT,
    [Xn]: i.CLAMP_TO_EDGE,
    [Qr]: i.MIRRORED_REPEAT
  }, ut = {
    [ze]: i.NEAREST,
    [ch]: i.NEAREST_MIPMAP_NEAREST,
    [cs]: i.NEAREST_MIPMAP_LINEAR,
    [nn]: i.LINEAR,
    [er]: i.LINEAR_MIPMAP_NEAREST,
    [qn]: i.LINEAR_MIPMAP_LINEAR
  }, vt = {
    [dh]: i.NEVER,
    [vh]: i.ALWAYS,
    [fh]: i.LESS,
    [Kc]: i.LEQUAL,
    [ph]: i.EQUAL,
    [gh]: i.GEQUAL,
    [mh]: i.GREATER,
    [_h]: i.NOTEQUAL
  };
  function Tt(A, M) {
    if (M.type === sn && t.has("OES_texture_float_linear") === !1 && (M.magFilter === nn || M.magFilter === er || M.magFilter === cs || M.magFilter === qn || M.minFilter === nn || M.minFilter === er || M.minFilter === cs || M.minFilter === qn) && console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."), i.texParameteri(A, i.TEXTURE_WRAP_S, rt[M.wrapS]), i.texParameteri(A, i.TEXTURE_WRAP_T, rt[M.wrapT]), (A === i.TEXTURE_3D || A === i.TEXTURE_2D_ARRAY) && i.texParameteri(A, i.TEXTURE_WRAP_R, rt[M.wrapR]), i.texParameteri(A, i.TEXTURE_MAG_FILTER, ut[M.magFilter]), i.texParameteri(A, i.TEXTURE_MIN_FILTER, ut[M.minFilter]), M.compareFunction && (i.texParameteri(A, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(A, i.TEXTURE_COMPARE_FUNC, vt[M.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      if (M.magFilter === ze || M.minFilter !== cs && M.minFilter !== qn || M.type === sn && t.has("OES_texture_float_linear") === !1) return;
      if (M.anisotropy > 1 || n.get(M).__currentAnisotropy) {
        const F = t.get("EXT_texture_filter_anisotropic");
        i.texParameterf(A, F.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(M.anisotropy, s.getMaxAnisotropy())), n.get(M).__currentAnisotropy = M.anisotropy;
      }
    }
  }
  function At(A, M) {
    let F = !1;
    A.__webglInit === void 0 && (A.__webglInit = !0, M.addEventListener("dispose", T));
    const K = M.source;
    let J = p.get(K);
    J === void 0 && (J = {}, p.set(K, J));
    const j = z(M);
    if (j !== A.__cacheKey) {
      J[j] === void 0 && (J[j] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, o.memory.textures++, F = !0), J[j].usedTimes++;
      const Mt = J[A.__cacheKey];
      Mt !== void 0 && (J[A.__cacheKey].usedTimes--, Mt.usedTimes === 0 && y(M)), A.__cacheKey = j, A.__webglTexture = J[j].texture;
    }
    return F;
  }
  function q(A, M, F) {
    let K = i.TEXTURE_2D;
    (M.isDataArrayTexture || M.isCompressedArrayTexture) && (K = i.TEXTURE_2D_ARRAY), M.isData3DTexture && (K = i.TEXTURE_3D);
    const J = At(A, M), j = M.source;
    e.bindTexture(K, A.__webglTexture, i.TEXTURE0 + F);
    const Mt = n.get(j);
    if (j.version !== Mt.__version || J === !0) {
      e.activeTexture(i.TEXTURE0 + F);
      const ht = jt.getPrimaries(jt.workingColorSpace), mt = M.colorSpace === Cn ? null : jt.getPrimaries(M.colorSpace), Yt = M.colorSpace === Cn || ht === mt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, M.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, M.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, M.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Yt);
      let nt = v(M.image, !1, s.maxTextureSize);
      nt = wt(M, nt);
      const _t = r.convert(M.format, M.colorSpace), Lt = r.convert(M.type);
      let Ut = S(M.internalFormat, _t, Lt, M.colorSpace, M.isVideoTexture);
      Tt(K, M);
      let gt;
      const qt = M.mipmaps, kt = M.isVideoTexture !== !0, ee = Mt.__version === void 0 || J === !0, D = j.dataReady, lt = R(M, nt);
      if (M.isDepthTexture)
        Ut = g(M.format === Di, M.type), ee && (kt ? e.texStorage2D(i.TEXTURE_2D, 1, Ut, nt.width, nt.height) : e.texImage2D(i.TEXTURE_2D, 0, Ut, nt.width, nt.height, 0, _t, Lt, null));
      else if (M.isDataTexture)
        if (qt.length > 0) {
          kt && ee && e.texStorage2D(i.TEXTURE_2D, lt, Ut, qt[0].width, qt[0].height);
          for (let W = 0, Z = qt.length; W < Z; W++)
            gt = qt[W], kt ? D && e.texSubImage2D(i.TEXTURE_2D, W, 0, 0, gt.width, gt.height, _t, Lt, gt.data) : e.texImage2D(i.TEXTURE_2D, W, Ut, gt.width, gt.height, 0, _t, Lt, gt.data);
          M.generateMipmaps = !1;
        } else
          kt ? (ee && e.texStorage2D(i.TEXTURE_2D, lt, Ut, nt.width, nt.height), D && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, nt.width, nt.height, _t, Lt, nt.data)) : e.texImage2D(i.TEXTURE_2D, 0, Ut, nt.width, nt.height, 0, _t, Lt, nt.data);
      else if (M.isCompressedTexture)
        if (M.isCompressedArrayTexture) {
          kt && ee && e.texStorage3D(i.TEXTURE_2D_ARRAY, lt, Ut, qt[0].width, qt[0].height, nt.depth);
          for (let W = 0, Z = qt.length; W < Z; W++)
            if (gt = qt[W], M.format !== Ze)
              if (_t !== null)
                if (kt) {
                  if (D)
                    if (M.layerUpdates.size > 0) {
                      const pt = nc(gt.width, gt.height, M.format, M.type);
                      for (const dt of M.layerUpdates) {
                        const Ot = gt.data.subarray(
                          dt * pt / gt.data.BYTES_PER_ELEMENT,
                          (dt + 1) * pt / gt.data.BYTES_PER_ELEMENT
                        );
                        e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, dt, gt.width, gt.height, 1, _t, Ot);
                      }
                      M.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, 0, gt.width, gt.height, nt.depth, _t, gt.data);
                } else
                  e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, W, Ut, gt.width, gt.height, nt.depth, 0, gt.data, 0, 0);
              else
                console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else
              kt ? D && e.texSubImage3D(i.TEXTURE_2D_ARRAY, W, 0, 0, 0, gt.width, gt.height, nt.depth, _t, Lt, gt.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, W, Ut, gt.width, gt.height, nt.depth, 0, _t, Lt, gt.data);
        } else {
          kt && ee && e.texStorage2D(i.TEXTURE_2D, lt, Ut, qt[0].width, qt[0].height);
          for (let W = 0, Z = qt.length; W < Z; W++)
            gt = qt[W], M.format !== Ze ? _t !== null ? kt ? D && e.compressedTexSubImage2D(i.TEXTURE_2D, W, 0, 0, gt.width, gt.height, _t, gt.data) : e.compressedTexImage2D(i.TEXTURE_2D, W, Ut, gt.width, gt.height, 0, gt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : kt ? D && e.texSubImage2D(i.TEXTURE_2D, W, 0, 0, gt.width, gt.height, _t, Lt, gt.data) : e.texImage2D(i.TEXTURE_2D, W, Ut, gt.width, gt.height, 0, _t, Lt, gt.data);
        }
      else if (M.isDataArrayTexture)
        if (kt) {
          if (ee && e.texStorage3D(i.TEXTURE_2D_ARRAY, lt, Ut, nt.width, nt.height, nt.depth), D)
            if (M.layerUpdates.size > 0) {
              const W = nc(nt.width, nt.height, M.format, M.type);
              for (const Z of M.layerUpdates) {
                const pt = nt.data.subarray(
                  Z * W / nt.data.BYTES_PER_ELEMENT,
                  (Z + 1) * W / nt.data.BYTES_PER_ELEMENT
                );
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, Z, nt.width, nt.height, 1, _t, Lt, pt);
              }
              M.clearLayerUpdates();
            } else
              e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, nt.width, nt.height, nt.depth, _t, Lt, nt.data);
        } else
          e.texImage3D(i.TEXTURE_2D_ARRAY, 0, Ut, nt.width, nt.height, nt.depth, 0, _t, Lt, nt.data);
      else if (M.isData3DTexture)
        kt ? (ee && e.texStorage3D(i.TEXTURE_3D, lt, Ut, nt.width, nt.height, nt.depth), D && e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, nt.width, nt.height, nt.depth, _t, Lt, nt.data)) : e.texImage3D(i.TEXTURE_3D, 0, Ut, nt.width, nt.height, nt.depth, 0, _t, Lt, nt.data);
      else if (M.isFramebufferTexture) {
        if (ee)
          if (kt)
            e.texStorage2D(i.TEXTURE_2D, lt, Ut, nt.width, nt.height);
          else {
            let W = nt.width, Z = nt.height;
            for (let pt = 0; pt < lt; pt++)
              e.texImage2D(i.TEXTURE_2D, pt, Ut, W, Z, 0, _t, Lt, null), W >>= 1, Z >>= 1;
          }
      } else if (qt.length > 0) {
        if (kt && ee) {
          const W = ot(qt[0]);
          e.texStorage2D(i.TEXTURE_2D, lt, Ut, W.width, W.height);
        }
        for (let W = 0, Z = qt.length; W < Z; W++)
          gt = qt[W], kt ? D && e.texSubImage2D(i.TEXTURE_2D, W, 0, 0, _t, Lt, gt) : e.texImage2D(i.TEXTURE_2D, W, Ut, _t, Lt, gt);
        M.generateMipmaps = !1;
      } else if (kt) {
        if (ee) {
          const W = ot(nt);
          e.texStorage2D(i.TEXTURE_2D, lt, Ut, W.width, W.height);
        }
        D && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, _t, Lt, nt);
      } else
        e.texImage2D(i.TEXTURE_2D, 0, Ut, _t, Lt, nt);
      m(M) && d(K), Mt.__version = j.version, M.onUpdate && M.onUpdate(M);
    }
    A.__version = M.version;
  }
  function et(A, M, F) {
    if (M.image.length !== 6) return;
    const K = At(A, M), J = M.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, A.__webglTexture, i.TEXTURE0 + F);
    const j = n.get(J);
    if (J.version !== j.__version || K === !0) {
      e.activeTexture(i.TEXTURE0 + F);
      const Mt = jt.getPrimaries(jt.workingColorSpace), ht = M.colorSpace === Cn ? null : jt.getPrimaries(M.colorSpace), mt = M.colorSpace === Cn || Mt === ht ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, M.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, M.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, M.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, mt);
      const Yt = M.isCompressedTexture || M.image[0].isCompressedTexture, nt = M.image[0] && M.image[0].isDataTexture, _t = [];
      for (let Z = 0; Z < 6; Z++)
        !Yt && !nt ? _t[Z] = v(M.image[Z], !0, s.maxCubemapSize) : _t[Z] = nt ? M.image[Z].image : M.image[Z], _t[Z] = wt(M, _t[Z]);
      const Lt = _t[0], Ut = r.convert(M.format, M.colorSpace), gt = r.convert(M.type), qt = S(M.internalFormat, Ut, gt, M.colorSpace), kt = M.isVideoTexture !== !0, ee = j.__version === void 0 || K === !0, D = J.dataReady;
      let lt = R(M, Lt);
      Tt(i.TEXTURE_CUBE_MAP, M);
      let W;
      if (Yt) {
        kt && ee && e.texStorage2D(i.TEXTURE_CUBE_MAP, lt, qt, Lt.width, Lt.height);
        for (let Z = 0; Z < 6; Z++) {
          W = _t[Z].mipmaps;
          for (let pt = 0; pt < W.length; pt++) {
            const dt = W[pt];
            M.format !== Ze ? Ut !== null ? kt ? D && e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, pt, 0, 0, dt.width, dt.height, Ut, dt.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, pt, qt, dt.width, dt.height, 0, dt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : kt ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, pt, 0, 0, dt.width, dt.height, Ut, gt, dt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, pt, qt, dt.width, dt.height, 0, Ut, gt, dt.data);
          }
        }
      } else {
        if (W = M.mipmaps, kt && ee) {
          W.length > 0 && lt++;
          const Z = ot(_t[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, lt, qt, Z.width, Z.height);
        }
        for (let Z = 0; Z < 6; Z++)
          if (nt) {
            kt ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, 0, 0, _t[Z].width, _t[Z].height, Ut, gt, _t[Z].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, qt, _t[Z].width, _t[Z].height, 0, Ut, gt, _t[Z].data);
            for (let pt = 0; pt < W.length; pt++) {
              const Ot = W[pt].image[Z].image;
              kt ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, pt + 1, 0, 0, Ot.width, Ot.height, Ut, gt, Ot.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, pt + 1, qt, Ot.width, Ot.height, 0, Ut, gt, Ot.data);
            }
          } else {
            kt ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, 0, 0, Ut, gt, _t[Z]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, qt, Ut, gt, _t[Z]);
            for (let pt = 0; pt < W.length; pt++) {
              const dt = W[pt];
              kt ? D && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, pt + 1, 0, 0, Ut, gt, dt.image[Z]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, pt + 1, qt, Ut, gt, dt.image[Z]);
            }
          }
      }
      m(M) && d(i.TEXTURE_CUBE_MAP), j.__version = J.version, M.onUpdate && M.onUpdate(M);
    }
    A.__version = M.version;
  }
  function xt(A, M, F, K, J, j) {
    const Mt = r.convert(F.format, F.colorSpace), ht = r.convert(F.type), mt = S(F.internalFormat, Mt, ht, F.colorSpace), Yt = n.get(M), nt = n.get(F);
    if (nt.__renderTarget = M, !Yt.__hasExternalTextures) {
      const _t = Math.max(1, M.width >> j), Lt = Math.max(1, M.height >> j);
      J === i.TEXTURE_3D || J === i.TEXTURE_2D_ARRAY ? e.texImage3D(J, j, mt, _t, Lt, M.depth, 0, Mt, ht, null) : e.texImage2D(J, j, mt, _t, Lt, 0, Mt, ht, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, A), st(M) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, K, J, nt.__webglTexture, 0, $(M)) : (J === i.TEXTURE_2D || J >= i.TEXTURE_CUBE_MAP_POSITIVE_X && J <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, K, J, nt.__webglTexture, j), e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function at(A, M, F) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, A), M.depthBuffer) {
      const K = M.depthTexture, J = K && K.isDepthTexture ? K.type : null, j = g(M.stencilBuffer, J), Mt = M.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ht = $(M);
      st(M) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ht, j, M.width, M.height) : F ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ht, j, M.width, M.height) : i.renderbufferStorage(i.RENDERBUFFER, j, M.width, M.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, Mt, i.RENDERBUFFER, A);
    } else {
      const K = M.textures;
      for (let J = 0; J < K.length; J++) {
        const j = K[J], Mt = r.convert(j.format, j.colorSpace), ht = r.convert(j.type), mt = S(j.internalFormat, Mt, ht, j.colorSpace), Yt = $(M);
        F && st(M) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Yt, mt, M.width, M.height) : st(M) ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Yt, mt, M.width, M.height) : i.renderbufferStorage(i.RENDERBUFFER, mt, M.width, M.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function Pt(A, M) {
    if (M && M.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i.FRAMEBUFFER, A), !(M.depthTexture && M.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    const K = n.get(M.depthTexture);
    K.__renderTarget = M, (!K.__webglTexture || M.depthTexture.image.width !== M.width || M.depthTexture.image.height !== M.height) && (M.depthTexture.image.width = M.width, M.depthTexture.image.height = M.height, M.depthTexture.needsUpdate = !0), X(M.depthTexture, 0);
    const J = K.__webglTexture, j = $(M);
    if (M.depthTexture.format === Ei)
      st(M) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, J, 0, j) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, J, 0);
    else if (M.depthTexture.format === Di)
      st(M) ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, J, 0, j) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, J, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function Dt(A) {
    const M = n.get(A), F = A.isWebGLCubeRenderTarget === !0;
    if (M.__boundDepthTexture !== A.depthTexture) {
      const K = A.depthTexture;
      if (M.__depthDisposeCallback && M.__depthDisposeCallback(), K) {
        const J = () => {
          delete M.__boundDepthTexture, delete M.__depthDisposeCallback, K.removeEventListener("dispose", J);
        };
        K.addEventListener("dispose", J), M.__depthDisposeCallback = J;
      }
      M.__boundDepthTexture = K;
    }
    if (A.depthTexture && !M.__autoAllocateDepthBuffer) {
      if (F) throw new Error("target.depthTexture not supported in Cube render targets");
      Pt(M.__webglFramebuffer, A);
    } else if (F) {
      M.__webglDepthbuffer = [];
      for (let K = 0; K < 6; K++)
        if (e.bindFramebuffer(i.FRAMEBUFFER, M.__webglFramebuffer[K]), M.__webglDepthbuffer[K] === void 0)
          M.__webglDepthbuffer[K] = i.createRenderbuffer(), at(M.__webglDepthbuffer[K], A, !1);
        else {
          const J = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, j = M.__webglDepthbuffer[K];
          i.bindRenderbuffer(i.RENDERBUFFER, j), i.framebufferRenderbuffer(i.FRAMEBUFFER, J, i.RENDERBUFFER, j);
        }
    } else if (e.bindFramebuffer(i.FRAMEBUFFER, M.__webglFramebuffer), M.__webglDepthbuffer === void 0)
      M.__webglDepthbuffer = i.createRenderbuffer(), at(M.__webglDepthbuffer, A, !1);
    else {
      const K = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, J = M.__webglDepthbuffer;
      i.bindRenderbuffer(i.RENDERBUFFER, J), i.framebufferRenderbuffer(i.FRAMEBUFFER, K, i.RENDERBUFFER, J);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Ht(A, M, F) {
    const K = n.get(A);
    M !== void 0 && xt(K.__webglFramebuffer, A, A.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), F !== void 0 && Dt(A);
  }
  function se(A) {
    const M = A.texture, F = n.get(A), K = n.get(M);
    A.addEventListener("dispose", w);
    const J = A.textures, j = A.isWebGLCubeRenderTarget === !0, Mt = J.length > 1;
    if (Mt || (K.__webglTexture === void 0 && (K.__webglTexture = i.createTexture()), K.__version = M.version, o.memory.textures++), j) {
      F.__webglFramebuffer = [];
      for (let ht = 0; ht < 6; ht++)
        if (M.mipmaps && M.mipmaps.length > 0) {
          F.__webglFramebuffer[ht] = [];
          for (let mt = 0; mt < M.mipmaps.length; mt++)
            F.__webglFramebuffer[ht][mt] = i.createFramebuffer();
        } else
          F.__webglFramebuffer[ht] = i.createFramebuffer();
    } else {
      if (M.mipmaps && M.mipmaps.length > 0) {
        F.__webglFramebuffer = [];
        for (let ht = 0; ht < M.mipmaps.length; ht++)
          F.__webglFramebuffer[ht] = i.createFramebuffer();
      } else
        F.__webglFramebuffer = i.createFramebuffer();
      if (Mt)
        for (let ht = 0, mt = J.length; ht < mt; ht++) {
          const Yt = n.get(J[ht]);
          Yt.__webglTexture === void 0 && (Yt.__webglTexture = i.createTexture(), o.memory.textures++);
        }
      if (A.samples > 0 && st(A) === !1) {
        F.__webglMultisampledFramebuffer = i.createFramebuffer(), F.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, F.__webglMultisampledFramebuffer);
        for (let ht = 0; ht < J.length; ht++) {
          const mt = J[ht];
          F.__webglColorRenderbuffer[ht] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, F.__webglColorRenderbuffer[ht]);
          const Yt = r.convert(mt.format, mt.colorSpace), nt = r.convert(mt.type), _t = S(mt.internalFormat, Yt, nt, mt.colorSpace, A.isXRRenderTarget === !0), Lt = $(A);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, Lt, _t, A.width, A.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ht, i.RENDERBUFFER, F.__webglColorRenderbuffer[ht]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), A.depthBuffer && (F.__webglDepthRenderbuffer = i.createRenderbuffer(), at(F.__webglDepthRenderbuffer, A, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (j) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, K.__webglTexture), Tt(i.TEXTURE_CUBE_MAP, M);
      for (let ht = 0; ht < 6; ht++)
        if (M.mipmaps && M.mipmaps.length > 0)
          for (let mt = 0; mt < M.mipmaps.length; mt++)
            xt(F.__webglFramebuffer[ht][mt], A, M, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ht, mt);
        else
          xt(F.__webglFramebuffer[ht], A, M, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + ht, 0);
      m(M) && d(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (Mt) {
      for (let ht = 0, mt = J.length; ht < mt; ht++) {
        const Yt = J[ht], nt = n.get(Yt);
        e.bindTexture(i.TEXTURE_2D, nt.__webglTexture), Tt(i.TEXTURE_2D, Yt), xt(F.__webglFramebuffer, A, Yt, i.COLOR_ATTACHMENT0 + ht, i.TEXTURE_2D, 0), m(Yt) && d(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let ht = i.TEXTURE_2D;
      if ((A.isWebGL3DRenderTarget || A.isWebGLArrayRenderTarget) && (ht = A.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), e.bindTexture(ht, K.__webglTexture), Tt(ht, M), M.mipmaps && M.mipmaps.length > 0)
        for (let mt = 0; mt < M.mipmaps.length; mt++)
          xt(F.__webglFramebuffer[mt], A, M, i.COLOR_ATTACHMENT0, ht, mt);
      else
        xt(F.__webglFramebuffer, A, M, i.COLOR_ATTACHMENT0, ht, 0);
      m(M) && d(ht), e.unbindTexture();
    }
    A.depthBuffer && Dt(A);
  }
  function Xt(A) {
    const M = A.textures;
    for (let F = 0, K = M.length; F < K; F++) {
      const J = M[F];
      if (m(J)) {
        const j = E(A), Mt = n.get(J).__webglTexture;
        e.bindTexture(j, Mt), d(j), e.unbindTexture();
      }
    }
  }
  const ae = [], N = [];
  function Pe(A) {
    if (A.samples > 0) {
      if (st(A) === !1) {
        const M = A.textures, F = A.width, K = A.height;
        let J = i.COLOR_BUFFER_BIT;
        const j = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Mt = n.get(A), ht = M.length > 1;
        if (ht)
          for (let mt = 0; mt < M.length; mt++)
            e.bindFramebuffer(i.FRAMEBUFFER, Mt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + mt, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, Mt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + mt, i.TEXTURE_2D, null, 0);
        e.bindFramebuffer(i.READ_FRAMEBUFFER, Mt.__webglMultisampledFramebuffer), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Mt.__webglFramebuffer);
        for (let mt = 0; mt < M.length; mt++) {
          if (A.resolveDepthBuffer && (A.depthBuffer && (J |= i.DEPTH_BUFFER_BIT), A.stencilBuffer && A.resolveStencilBuffer && (J |= i.STENCIL_BUFFER_BIT)), ht) {
            i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Mt.__webglColorRenderbuffer[mt]);
            const Yt = n.get(M[mt]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, Yt, 0);
          }
          i.blitFramebuffer(0, 0, F, K, 0, 0, F, K, J, i.NEAREST), c === !0 && (ae.length = 0, N.length = 0, ae.push(i.COLOR_ATTACHMENT0 + mt), A.depthBuffer && A.resolveDepthBuffer === !1 && (ae.push(j), N.push(j), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, N)), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, ae));
        }
        if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), ht)
          for (let mt = 0; mt < M.length; mt++) {
            e.bindFramebuffer(i.FRAMEBUFFER, Mt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + mt, i.RENDERBUFFER, Mt.__webglColorRenderbuffer[mt]);
            const Yt = n.get(M[mt]).__webglTexture;
            e.bindFramebuffer(i.FRAMEBUFFER, Mt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + mt, i.TEXTURE_2D, Yt, 0);
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Mt.__webglMultisampledFramebuffer);
      } else if (A.depthBuffer && A.resolveDepthBuffer === !1 && c) {
        const M = A.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [M]);
      }
    }
  }
  function $(A) {
    return Math.min(s.maxSamples, A.samples);
  }
  function st(A) {
    const M = n.get(A);
    return A.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && M.__useRenderToTexture !== !1;
  }
  function tt(A) {
    const M = o.render.frame;
    h.get(A) !== M && (h.set(A, M), A.update());
  }
  function wt(A, M) {
    const F = A.colorSpace, K = A.format, J = A.type;
    return A.isCompressedTexture === !0 || A.isVideoTexture === !0 || F !== Ui && F !== Cn && (jt.getTransfer(F) === Qt ? (K !== Ze || J !== xn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", F)), M;
  }
  function ot(A) {
    return typeof HTMLImageElement < "u" && A instanceof HTMLImageElement ? (l.width = A.naturalWidth || A.width, l.height = A.naturalHeight || A.height) : typeof VideoFrame < "u" && A instanceof VideoFrame ? (l.width = A.displayWidth, l.height = A.displayHeight) : (l.width = A.width, l.height = A.height), l;
  }
  this.allocateTextureUnit = O, this.resetTextureUnits = B, this.setTexture2D = X, this.setTexture2DArray = G, this.setTexture3D = Q, this.setTextureCube = V, this.rebindTextures = Ht, this.setupRenderTarget = se, this.updateRenderTargetMipmap = Xt, this.updateMultisampleRenderTarget = Pe, this.setupDepthRenderbuffer = Dt, this.setupFrameBufferTexture = xt, this.useMultisampledRTT = st;
}
function bm(i, t) {
  function e(n, s = Cn) {
    let r;
    const o = jt.getTransfer(s);
    if (n === xn) return i.UNSIGNED_BYTE;
    if (n === Uo) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === No) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === kc) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === zc) return i.BYTE;
    if (n === Hc) return i.SHORT;
    if (n === es) return i.UNSIGNED_SHORT;
    if (n === Io) return i.INT;
    if (n === Yn) return i.UNSIGNED_INT;
    if (n === sn) return i.FLOAT;
    if (n === is) return i.HALF_FLOAT;
    if (n === Gc) return i.ALPHA;
    if (n === Vc) return i.RGB;
    if (n === Ze) return i.RGBA;
    if (n === Wc) return i.LUMINANCE;
    if (n === Xc) return i.LUMINANCE_ALPHA;
    if (n === Ei) return i.DEPTH_COMPONENT;
    if (n === Di) return i.DEPTH_STENCIL;
    if (n === Fo) return i.RED;
    if (n === Oo) return i.RED_INTEGER;
    if (n === qc) return i.RG;
    if (n === Bo) return i.RG_INTEGER;
    if (n === zo) return i.RGBA_INTEGER;
    if (n === Ns || n === Fs || n === Os || n === Bs)
      if (o === Qt)
        if (r = t.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
          if (n === Ns) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === Fs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === Os) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === Bs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (r = t.get("WEBGL_compressed_texture_s3tc"), r !== null) {
        if (n === Ns) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Fs) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === Os) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === Bs) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (n === to || n === eo || n === no || n === io)
      if (r = t.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
        if (n === to) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === eo) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === no) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === io) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (n === so || n === ro || n === oo)
      if (r = t.get("WEBGL_compressed_texture_etc"), r !== null) {
        if (n === so || n === ro) return o === Qt ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === oo) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (n === ao || n === co || n === lo || n === ho || n === uo || n === fo || n === po || n === mo || n === _o || n === go || n === vo || n === xo || n === Mo || n === So)
      if (r = t.get("WEBGL_compressed_texture_astc"), r !== null) {
        if (n === ao) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === co) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === lo) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === ho) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === uo) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === fo) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === po) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === mo) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === _o) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === go) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === vo) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === xo) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === Mo) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === So) return o === Qt ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (n === zs || n === yo || n === Eo)
      if (r = t.get("EXT_texture_compression_bptc"), r !== null) {
        if (n === zs) return o === Qt ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === yo) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Eo) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (n === Yc || n === bo || n === To || n === Ao)
      if (r = t.get("EXT_texture_compression_rgtc"), r !== null) {
        if (n === zs) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === bo) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === To) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Ao) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return n === Pi ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
class Tm extends Ve {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class rn extends me {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Am = { type: "move" };
class Cr {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new rn(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new rn(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new L(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new L()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new rn(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new L(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new L()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e)
        for (const n of t.hand.values())
          this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(t, e, n) {
    let s = null, r = null, o = null;
    const a = this._targetRay, c = this._grip, l = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (l && t.hand) {
        o = !0;
        for (const v of t.hand.values()) {
          const m = e.getJointPose(v, n), d = this._getHandJoint(l, v);
          m !== null && (d.matrix.fromArray(m.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = !0, d.jointRadius = m.radius), d.visible = m !== null;
        }
        const h = l.joints["index-finger-tip"], u = l.joints["thumb-tip"], p = h.position.distanceTo(u.position), f = 0.02, _ = 5e-3;
        l.inputState.pinching && p > f + _ ? (l.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !l.inputState.pinching && p <= f - _ && (l.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        c !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (c.matrix.fromArray(r.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(r.linearVelocity)) : c.hasLinearVelocity = !1, r.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(r.angularVelocity)) : c.hasAngularVelocity = !1));
      a !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (a.matrix.fromArray(s.transform.matrix), a.matrix.decompose(a.position, a.rotation, a.scale), a.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (a.hasLinearVelocity = !0, a.linearVelocity.copy(s.linearVelocity)) : a.hasLinearVelocity = !1, s.angularVelocity ? (a.hasAngularVelocity = !0, a.angularVelocity.copy(s.angularVelocity)) : a.hasAngularVelocity = !1, this.dispatchEvent(Am)));
    }
    return a !== null && (a.visible = s !== null), c !== null && (c.visible = r !== null), l !== null && (l.visible = o !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new rn();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
const wm = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, Rm = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;
class Cm {
  constructor() {
    this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
  }
  init(t, e, n) {
    if (this.texture === null) {
      const s = new be(), r = t.properties.get(s);
      r.__webglTexture = e.texture, (e.depthNear != n.depthNear || e.depthFar != n.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = s;
    }
  }
  getMesh(t) {
    if (this.texture !== null && this.mesh === null) {
      const e = t.cameras[0].viewport, n = new an({
        vertexShader: wm,
        fragmentShader: Rm,
        uniforms: {
          depthColor: { value: this.texture },
          depthWidth: { value: e.z },
          depthHeight: { value: e.w }
        }
      });
      this.mesh = new ge(new $s(20, 20), n);
    }
    return this.mesh;
  }
  reset() {
    this.texture = null, this.mesh = null;
  }
  getDepthTexture() {
    return this.texture;
  }
}
class Pm extends Zn {
  constructor(t, e) {
    super();
    const n = this;
    let s = null, r = 1, o = null, a = "local-floor", c = 1, l = null, h = null, u = null, p = null, f = null, _ = null;
    const v = new Cm(), m = e.getContextAttributes();
    let d = null, E = null;
    const S = [], g = [], R = new It();
    let T = null;
    const w = new Ve();
    w.viewport = new de();
    const C = new Ve();
    C.viewport = new de();
    const y = [w, C], x = new Tm();
    let P = null, B = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(q) {
      let et = S[q];
      return et === void 0 && (et = new Cr(), S[q] = et), et.getTargetRaySpace();
    }, this.getControllerGrip = function(q) {
      let et = S[q];
      return et === void 0 && (et = new Cr(), S[q] = et), et.getGripSpace();
    }, this.getHand = function(q) {
      let et = S[q];
      return et === void 0 && (et = new Cr(), S[q] = et), et.getHandSpace();
    };
    function O(q) {
      const et = g.indexOf(q.inputSource);
      if (et === -1)
        return;
      const xt = S[et];
      xt !== void 0 && (xt.update(q.inputSource, q.frame, l || o), xt.dispatchEvent({ type: q.type, data: q.inputSource }));
    }
    function z() {
      s.removeEventListener("select", O), s.removeEventListener("selectstart", O), s.removeEventListener("selectend", O), s.removeEventListener("squeeze", O), s.removeEventListener("squeezestart", O), s.removeEventListener("squeezeend", O), s.removeEventListener("end", z), s.removeEventListener("inputsourceschange", X);
      for (let q = 0; q < S.length; q++) {
        const et = g[q];
        et !== null && (g[q] = null, S[q].disconnect(et));
      }
      P = null, B = null, v.reset(), t.setRenderTarget(d), f = null, p = null, u = null, s = null, E = null, At.stop(), n.isPresenting = !1, t.setPixelRatio(T), t.setSize(R.width, R.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(q) {
      r = q, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(q) {
      a = q, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || o;
    }, this.setReferenceSpace = function(q) {
      l = q;
    }, this.getBaseLayer = function() {
      return p !== null ? p : f;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return _;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(q) {
      if (s = q, s !== null) {
        if (d = t.getRenderTarget(), s.addEventListener("select", O), s.addEventListener("selectstart", O), s.addEventListener("selectend", O), s.addEventListener("squeeze", O), s.addEventListener("squeezestart", O), s.addEventListener("squeezeend", O), s.addEventListener("end", z), s.addEventListener("inputsourceschange", X), m.xrCompatible !== !0 && await e.makeXRCompatible(), T = t.getPixelRatio(), t.getSize(R), s.renderState.layers === void 0) {
          const et = {
            antialias: m.antialias,
            alpha: !0,
            depth: m.depth,
            stencil: m.stencil,
            framebufferScaleFactor: r
          };
          f = new XRWebGLLayer(s, e, et), s.updateRenderState({ baseLayer: f }), t.setPixelRatio(1), t.setSize(f.framebufferWidth, f.framebufferHeight, !1), E = new jn(
            f.framebufferWidth,
            f.framebufferHeight,
            {
              format: Ze,
              type: xn,
              colorSpace: t.outputColorSpace,
              stencilBuffer: m.stencil
            }
          );
        } else {
          let et = null, xt = null, at = null;
          m.depth && (at = m.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, et = m.stencil ? Di : Ei, xt = m.stencil ? Pi : Yn);
          const Pt = {
            colorFormat: e.RGBA8,
            depthFormat: at,
            scaleFactor: r
          };
          u = new XRWebGLBinding(s, e), p = u.createProjectionLayer(Pt), s.updateRenderState({ layers: [p] }), t.setPixelRatio(1), t.setSize(p.textureWidth, p.textureHeight, !1), E = new jn(
            p.textureWidth,
            p.textureHeight,
            {
              format: Ze,
              type: xn,
              depthTexture: new cl(p.textureWidth, p.textureHeight, xt, void 0, void 0, void 0, void 0, void 0, void 0, et),
              stencilBuffer: m.stencil,
              colorSpace: t.outputColorSpace,
              samples: m.antialias ? 4 : 0,
              resolveDepthBuffer: p.ignoreDepthValues === !1
            }
          );
        }
        E.isXRRenderTarget = !0, this.setFoveation(c), l = null, o = await s.requestReferenceSpace(a), At.setContext(s), At.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null)
        return s.environmentBlendMode;
    }, this.getDepthTexture = function() {
      return v.getDepthTexture();
    };
    function X(q) {
      for (let et = 0; et < q.removed.length; et++) {
        const xt = q.removed[et], at = g.indexOf(xt);
        at >= 0 && (g[at] = null, S[at].disconnect(xt));
      }
      for (let et = 0; et < q.added.length; et++) {
        const xt = q.added[et];
        let at = g.indexOf(xt);
        if (at === -1) {
          for (let Dt = 0; Dt < S.length; Dt++)
            if (Dt >= g.length) {
              g.push(xt), at = Dt;
              break;
            } else if (g[Dt] === null) {
              g[Dt] = xt, at = Dt;
              break;
            }
          if (at === -1) break;
        }
        const Pt = S[at];
        Pt && Pt.connect(xt);
      }
    }
    const G = new L(), Q = new L();
    function V(q, et, xt) {
      G.setFromMatrixPosition(et.matrixWorld), Q.setFromMatrixPosition(xt.matrixWorld);
      const at = G.distanceTo(Q), Pt = et.projectionMatrix.elements, Dt = xt.projectionMatrix.elements, Ht = Pt[14] / (Pt[10] - 1), se = Pt[14] / (Pt[10] + 1), Xt = (Pt[9] + 1) / Pt[5], ae = (Pt[9] - 1) / Pt[5], N = (Pt[8] - 1) / Pt[0], Pe = (Dt[8] + 1) / Dt[0], $ = Ht * N, st = Ht * Pe, tt = at / (-N + Pe), wt = tt * -N;
      if (et.matrixWorld.decompose(q.position, q.quaternion, q.scale), q.translateX(wt), q.translateZ(tt), q.matrixWorld.compose(q.position, q.quaternion, q.scale), q.matrixWorldInverse.copy(q.matrixWorld).invert(), Pt[10] === -1)
        q.projectionMatrix.copy(et.projectionMatrix), q.projectionMatrixInverse.copy(et.projectionMatrixInverse);
      else {
        const ot = Ht + tt, A = se + tt, M = $ - wt, F = st + (at - wt), K = Xt * se / A * ot, J = ae * se / A * ot;
        q.projectionMatrix.makePerspective(M, F, K, J, ot, A), q.projectionMatrixInverse.copy(q.projectionMatrix).invert();
      }
    }
    function rt(q, et) {
      et === null ? q.matrixWorld.copy(q.matrix) : q.matrixWorld.multiplyMatrices(et.matrixWorld, q.matrix), q.matrixWorldInverse.copy(q.matrixWorld).invert();
    }
    this.updateCamera = function(q) {
      if (s === null) return;
      let et = q.near, xt = q.far;
      v.texture !== null && (v.depthNear > 0 && (et = v.depthNear), v.depthFar > 0 && (xt = v.depthFar)), x.near = C.near = w.near = et, x.far = C.far = w.far = xt, (P !== x.near || B !== x.far) && (s.updateRenderState({
        depthNear: x.near,
        depthFar: x.far
      }), P = x.near, B = x.far), w.layers.mask = q.layers.mask | 2, C.layers.mask = q.layers.mask | 4, x.layers.mask = w.layers.mask | C.layers.mask;
      const at = q.parent, Pt = x.cameras;
      rt(x, at);
      for (let Dt = 0; Dt < Pt.length; Dt++)
        rt(Pt[Dt], at);
      Pt.length === 2 ? V(x, w, C) : x.projectionMatrix.copy(w.projectionMatrix), ut(q, x, at);
    };
    function ut(q, et, xt) {
      xt === null ? q.matrix.copy(et.matrixWorld) : (q.matrix.copy(xt.matrixWorld), q.matrix.invert(), q.matrix.multiply(et.matrixWorld)), q.matrix.decompose(q.position, q.quaternion, q.scale), q.updateMatrixWorld(!0), q.projectionMatrix.copy(et.projectionMatrix), q.projectionMatrixInverse.copy(et.projectionMatrixInverse), q.isPerspectiveCamera && (q.fov = Ro * 2 * Math.atan(1 / q.projectionMatrix.elements[5]), q.zoom = 1);
    }
    this.getCamera = function() {
      return x;
    }, this.getFoveation = function() {
      if (!(p === null && f === null))
        return c;
    }, this.setFoveation = function(q) {
      c = q, p !== null && (p.fixedFoveation = q), f !== null && f.fixedFoveation !== void 0 && (f.fixedFoveation = q);
    }, this.hasDepthSensing = function() {
      return v.texture !== null;
    }, this.getDepthSensingMesh = function() {
      return v.getMesh(x);
    };
    let vt = null;
    function Tt(q, et) {
      if (h = et.getViewerPose(l || o), _ = et, h !== null) {
        const xt = h.views;
        f !== null && (t.setRenderTargetFramebuffer(E, f.framebuffer), t.setRenderTarget(E));
        let at = !1;
        xt.length !== x.cameras.length && (x.cameras.length = 0, at = !0);
        for (let Dt = 0; Dt < xt.length; Dt++) {
          const Ht = xt[Dt];
          let se = null;
          if (f !== null)
            se = f.getViewport(Ht);
          else {
            const ae = u.getViewSubImage(p, Ht);
            se = ae.viewport, Dt === 0 && (t.setRenderTargetTextures(
              E,
              ae.colorTexture,
              p.ignoreDepthValues ? void 0 : ae.depthStencilTexture
            ), t.setRenderTarget(E));
          }
          let Xt = y[Dt];
          Xt === void 0 && (Xt = new Ve(), Xt.layers.enable(Dt), Xt.viewport = new de(), y[Dt] = Xt), Xt.matrix.fromArray(Ht.transform.matrix), Xt.matrix.decompose(Xt.position, Xt.quaternion, Xt.scale), Xt.projectionMatrix.fromArray(Ht.projectionMatrix), Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(), Xt.viewport.set(se.x, se.y, se.width, se.height), Dt === 0 && (x.matrix.copy(Xt.matrix), x.matrix.decompose(x.position, x.quaternion, x.scale)), at === !0 && x.cameras.push(Xt);
        }
        const Pt = s.enabledFeatures;
        if (Pt && Pt.includes("depth-sensing")) {
          const Dt = u.getDepthInformation(xt[0]);
          Dt && Dt.isValid && Dt.texture && v.init(t, Dt, s.renderState);
        }
      }
      for (let xt = 0; xt < S.length; xt++) {
        const at = g[xt], Pt = S[xt];
        at !== null && Pt !== void 0 && Pt.update(at, et, l || o);
      }
      vt && vt(q, et), et.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: et }), _ = null;
    }
    const At = new ol();
    At.setAnimationLoop(Tt), this.setAnimationLoop = function(q) {
      vt = q;
    }, this.dispose = function() {
    };
  }
}
const Hn = /* @__PURE__ */ new on(), Dm = /* @__PURE__ */ new ie();
function Lm(i, t) {
  function e(m, d) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), d.value.copy(m.matrix);
  }
  function n(m, d) {
    d.color.getRGB(m.fogColor.value, il(i)), d.isFog ? (m.fogNear.value = d.near, m.fogFar.value = d.far) : d.isFogExp2 && (m.fogDensity.value = d.density);
  }
  function s(m, d, E, S, g) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(m, d) : d.isMeshToonMaterial ? (r(m, d), u(m, d)) : d.isMeshPhongMaterial ? (r(m, d), h(m, d)) : d.isMeshStandardMaterial ? (r(m, d), p(m, d), d.isMeshPhysicalMaterial && f(m, d, g)) : d.isMeshMatcapMaterial ? (r(m, d), _(m, d)) : d.isMeshDepthMaterial ? r(m, d) : d.isMeshDistanceMaterial ? (r(m, d), v(m, d)) : d.isMeshNormalMaterial ? r(m, d) : d.isLineBasicMaterial ? (o(m, d), d.isLineDashedMaterial && a(m, d)) : d.isPointsMaterial ? c(m, d, E, S) : d.isSpriteMaterial ? l(m, d) : d.isShadowMaterial ? (m.color.value.copy(d.color), m.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = !1);
  }
  function r(m, d) {
    m.opacity.value = d.opacity, d.color && m.diffuse.value.copy(d.color), d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity), d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.bumpMap && (m.bumpMap.value = d.bumpMap, e(d.bumpMap, m.bumpMapTransform), m.bumpScale.value = d.bumpScale, d.side === Ne && (m.bumpScale.value *= -1)), d.normalMap && (m.normalMap.value = d.normalMap, e(d.normalMap, m.normalMapTransform), m.normalScale.value.copy(d.normalScale), d.side === Ne && m.normalScale.value.negate()), d.displacementMap && (m.displacementMap.value = d.displacementMap, e(d.displacementMap, m.displacementMapTransform), m.displacementScale.value = d.displacementScale, m.displacementBias.value = d.displacementBias), d.emissiveMap && (m.emissiveMap.value = d.emissiveMap, e(d.emissiveMap, m.emissiveMapTransform)), d.specularMap && (m.specularMap.value = d.specularMap, e(d.specularMap, m.specularMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
    const E = t.get(d), S = E.envMap, g = E.envMapRotation;
    S && (m.envMap.value = S, Hn.copy(g), Hn.x *= -1, Hn.y *= -1, Hn.z *= -1, S.isCubeTexture && S.isRenderTargetTexture === !1 && (Hn.y *= -1, Hn.z *= -1), m.envMapRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(Hn)), m.flipEnvMap.value = S.isCubeTexture && S.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = d.reflectivity, m.ior.value = d.ior, m.refractionRatio.value = d.refractionRatio), d.lightMap && (m.lightMap.value = d.lightMap, m.lightMapIntensity.value = d.lightMapIntensity, e(d.lightMap, m.lightMapTransform)), d.aoMap && (m.aoMap.value = d.aoMap, m.aoMapIntensity.value = d.aoMapIntensity, e(d.aoMap, m.aoMapTransform));
  }
  function o(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, d.map && (m.map.value = d.map, e(d.map, m.mapTransform));
  }
  function a(m, d) {
    m.dashSize.value = d.dashSize, m.totalSize.value = d.dashSize + d.gapSize, m.scale.value = d.scale;
  }
  function c(m, d, E, S) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.size.value = d.size * E, m.scale.value = S * 0.5, d.map && (m.map.value = d.map, e(d.map, m.uvTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function l(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.rotation.value = d.rotation, d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function h(m, d) {
    m.specular.value.copy(d.specular), m.shininess.value = Math.max(d.shininess, 1e-4);
  }
  function u(m, d) {
    d.gradientMap && (m.gradientMap.value = d.gradientMap);
  }
  function p(m, d) {
    m.metalness.value = d.metalness, d.metalnessMap && (m.metalnessMap.value = d.metalnessMap, e(d.metalnessMap, m.metalnessMapTransform)), m.roughness.value = d.roughness, d.roughnessMap && (m.roughnessMap.value = d.roughnessMap, e(d.roughnessMap, m.roughnessMapTransform)), d.envMap && (m.envMapIntensity.value = d.envMapIntensity);
  }
  function f(m, d, E) {
    m.ior.value = d.ior, d.sheen > 0 && (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), m.sheenRoughness.value = d.sheenRoughness, d.sheenColorMap && (m.sheenColorMap.value = d.sheenColorMap, e(d.sheenColorMap, m.sheenColorMapTransform)), d.sheenRoughnessMap && (m.sheenRoughnessMap.value = d.sheenRoughnessMap, e(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))), d.clearcoat > 0 && (m.clearcoat.value = d.clearcoat, m.clearcoatRoughness.value = d.clearcoatRoughness, d.clearcoatMap && (m.clearcoatMap.value = d.clearcoatMap, e(d.clearcoatMap, m.clearcoatMapTransform)), d.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap, e(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (m.clearcoatNormalMap.value = d.clearcoatNormalMap, e(d.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === Ne && m.clearcoatNormalScale.value.negate())), d.dispersion > 0 && (m.dispersion.value = d.dispersion), d.iridescence > 0 && (m.iridescence.value = d.iridescence, m.iridescenceIOR.value = d.iridescenceIOR, m.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1], d.iridescenceMap && (m.iridescenceMap.value = d.iridescenceMap, e(d.iridescenceMap, m.iridescenceMapTransform)), d.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = d.iridescenceThicknessMap, e(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), d.transmission > 0 && (m.transmission.value = d.transmission, m.transmissionSamplerMap.value = E.texture, m.transmissionSamplerSize.value.set(E.width, E.height), d.transmissionMap && (m.transmissionMap.value = d.transmissionMap, e(d.transmissionMap, m.transmissionMapTransform)), m.thickness.value = d.thickness, d.thicknessMap && (m.thicknessMap.value = d.thicknessMap, e(d.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = d.attenuationDistance, m.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (m.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation), d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (m.anisotropyMap.value = d.anisotropyMap, e(d.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = d.specularIntensity, m.specularColor.value.copy(d.specularColor), d.specularColorMap && (m.specularColorMap.value = d.specularColorMap, e(d.specularColorMap, m.specularColorMapTransform)), d.specularIntensityMap && (m.specularIntensityMap.value = d.specularIntensityMap, e(d.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function _(m, d) {
    d.matcap && (m.matcap.value = d.matcap);
  }
  function v(m, d) {
    const E = t.get(d).light;
    m.referencePosition.value.setFromMatrixPosition(E.matrixWorld), m.nearDistance.value = E.shadow.camera.near, m.farDistance.value = E.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: s
  };
}
function Im(i, t, e, n) {
  let s = {}, r = {}, o = [];
  const a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(E, S) {
    const g = S.program;
    n.uniformBlockBinding(E, g);
  }
  function l(E, S) {
    let g = s[E.id];
    g === void 0 && (_(E), g = h(E), s[E.id] = g, E.addEventListener("dispose", m));
    const R = S.program;
    n.updateUBOMapping(E, R);
    const T = t.render.frame;
    r[E.id] !== T && (p(E), r[E.id] = T);
  }
  function h(E) {
    const S = u();
    E.__bindingPointIndex = S;
    const g = i.createBuffer(), R = E.__size, T = E.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, g), i.bufferData(i.UNIFORM_BUFFER, R, T), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, S, g), g;
  }
  function u() {
    for (let E = 0; E < a; E++)
      if (o.indexOf(E) === -1)
        return o.push(E), E;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function p(E) {
    const S = s[E.id], g = E.uniforms, R = E.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, S);
    for (let T = 0, w = g.length; T < w; T++) {
      const C = Array.isArray(g[T]) ? g[T] : [g[T]];
      for (let y = 0, x = C.length; y < x; y++) {
        const P = C[y];
        if (f(P, T, y, R) === !0) {
          const B = P.__offset, O = Array.isArray(P.value) ? P.value : [P.value];
          let z = 0;
          for (let X = 0; X < O.length; X++) {
            const G = O[X], Q = v(G);
            typeof G == "number" || typeof G == "boolean" ? (P.__data[0] = G, i.bufferSubData(i.UNIFORM_BUFFER, B + z, P.__data)) : G.isMatrix3 ? (P.__data[0] = G.elements[0], P.__data[1] = G.elements[1], P.__data[2] = G.elements[2], P.__data[3] = 0, P.__data[4] = G.elements[3], P.__data[5] = G.elements[4], P.__data[6] = G.elements[5], P.__data[7] = 0, P.__data[8] = G.elements[6], P.__data[9] = G.elements[7], P.__data[10] = G.elements[8], P.__data[11] = 0) : (G.toArray(P.__data, z), z += Q.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, B, P.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function f(E, S, g, R) {
    const T = E.value, w = S + "_" + g;
    if (R[w] === void 0)
      return typeof T == "number" || typeof T == "boolean" ? R[w] = T : R[w] = T.clone(), !0;
    {
      const C = R[w];
      if (typeof T == "number" || typeof T == "boolean") {
        if (C !== T)
          return R[w] = T, !0;
      } else if (C.equals(T) === !1)
        return C.copy(T), !0;
    }
    return !1;
  }
  function _(E) {
    const S = E.uniforms;
    let g = 0;
    const R = 16;
    for (let w = 0, C = S.length; w < C; w++) {
      const y = Array.isArray(S[w]) ? S[w] : [S[w]];
      for (let x = 0, P = y.length; x < P; x++) {
        const B = y[x], O = Array.isArray(B.value) ? B.value : [B.value];
        for (let z = 0, X = O.length; z < X; z++) {
          const G = O[z], Q = v(G), V = g % R, rt = V % Q.boundary, ut = V + rt;
          g += rt, ut !== 0 && R - ut < Q.storage && (g += R - ut), B.__data = new Float32Array(Q.storage / Float32Array.BYTES_PER_ELEMENT), B.__offset = g, g += Q.storage;
        }
      }
    }
    const T = g % R;
    return T > 0 && (g += R - T), E.__size = g, E.__cache = {}, this;
  }
  function v(E) {
    const S = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof E == "number" || typeof E == "boolean" ? (S.boundary = 4, S.storage = 4) : E.isVector2 ? (S.boundary = 8, S.storage = 8) : E.isVector3 || E.isColor ? (S.boundary = 16, S.storage = 12) : E.isVector4 ? (S.boundary = 16, S.storage = 16) : E.isMatrix3 ? (S.boundary = 48, S.storage = 48) : E.isMatrix4 ? (S.boundary = 64, S.storage = 64) : E.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", E), S;
  }
  function m(E) {
    const S = E.target;
    S.removeEventListener("dispose", m);
    const g = o.indexOf(S.__bindingPointIndex);
    o.splice(g, 1), i.deleteBuffer(s[S.id]), delete s[S.id], delete r[S.id];
  }
  function d() {
    for (const E in s)
      i.deleteBuffer(s[E]);
    o = [], s = {}, r = {};
  }
  return {
    bind: c,
    update: l,
    dispose: d
  };
}
class Um {
  constructor(t = {}) {
    const {
      canvas: e = Sh(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: c = !0,
      preserveDrawingBuffer: l = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reverseDepthBuffer: p = !1
    } = t;
    this.isWebGLRenderer = !0;
    let f;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      f = n.getContextAttributes().alpha;
    } else
      f = o;
    const _ = new Uint32Array(4), v = new Int32Array(4);
    let m = null, d = null;
    const E = [], S = [];
    this.domElement = e, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Ge, this.toneMapping = Ln, this.toneMappingExposure = 1;
    const g = this;
    let R = !1, T = 0, w = 0, C = null, y = -1, x = null;
    const P = new de(), B = new de();
    let O = null;
    const z = new Wt(0);
    let X = 0, G = e.width, Q = e.height, V = 1, rt = null, ut = null;
    const vt = new de(0, 0, G, Q), Tt = new de(0, 0, G, Q);
    let At = !1;
    const q = new ko();
    let et = !1, xt = !1;
    const at = new ie(), Pt = new ie(), Dt = new L(), Ht = new de(), se = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    let Xt = !1;
    function ae() {
      return C === null ? V : 1;
    }
    let N = n;
    function Pe(b, I) {
      return e.getContext(b, I);
    }
    try {
      const b = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: a,
        premultipliedAlpha: c,
        preserveDrawingBuffer: l,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${Lo}`), e.addEventListener("webglcontextlost", Z, !1), e.addEventListener("webglcontextrestored", pt, !1), e.addEventListener("webglcontextcreationerror", dt, !1), N === null) {
        const I = "webgl2";
        if (N = Pe(I, b), N === null)
          throw Pe(I) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
    } catch (b) {
      throw console.error("THREE.WebGLRenderer: " + b.message), b;
    }
    let $, st, tt, wt, ot, A, M, F, K, J, j, Mt, ht, mt, Yt, nt, _t, Lt, Ut, gt, qt, kt, ee, D;
    function lt() {
      $ = new zf(N), $.init(), kt = new bm(N, $), st = new If(N, $, t, kt), tt = new Sm(N, $), st.reverseDepthBuffer && p && tt.buffers.depth.setReversed(!0), wt = new Gf(N), ot = new om(), A = new Em(N, $, tt, ot, st, kt, wt), M = new Nf(g), F = new Bf(g), K = new jh(N), ee = new Df(N, K), J = new Hf(N, K, wt, ee), j = new Wf(N, J, K, wt), Ut = new Vf(N, st, A), nt = new Uf(ot), Mt = new rm(g, M, F, $, st, ee, nt), ht = new Lm(g, ot), mt = new cm(), Yt = new pm($), Lt = new Pf(g, M, F, tt, j, f, c), _t = new xm(g, j, st), D = new Im(N, wt, st, tt), gt = new Lf(N, $, wt), qt = new kf(N, $, wt), wt.programs = Mt.programs, g.capabilities = st, g.extensions = $, g.properties = ot, g.renderLists = mt, g.shadowMap = _t, g.state = tt, g.info = wt;
    }
    lt();
    const W = new Pm(g, N);
    this.xr = W, this.getContext = function() {
      return N;
    }, this.getContextAttributes = function() {
      return N.getContextAttributes();
    }, this.forceContextLoss = function() {
      const b = $.get("WEBGL_lose_context");
      b && b.loseContext();
    }, this.forceContextRestore = function() {
      const b = $.get("WEBGL_lose_context");
      b && b.restoreContext();
    }, this.getPixelRatio = function() {
      return V;
    }, this.setPixelRatio = function(b) {
      b !== void 0 && (V = b, this.setSize(G, Q, !1));
    }, this.getSize = function(b) {
      return b.set(G, Q);
    }, this.setSize = function(b, I, H = !0) {
      if (W.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      G = b, Q = I, e.width = Math.floor(b * V), e.height = Math.floor(I * V), H === !0 && (e.style.width = b + "px", e.style.height = I + "px"), this.setViewport(0, 0, b, I);
    }, this.getDrawingBufferSize = function(b) {
      return b.set(G * V, Q * V).floor();
    }, this.setDrawingBufferSize = function(b, I, H) {
      G = b, Q = I, V = H, e.width = Math.floor(b * H), e.height = Math.floor(I * H), this.setViewport(0, 0, b, I);
    }, this.getCurrentViewport = function(b) {
      return b.copy(P);
    }, this.getViewport = function(b) {
      return b.copy(vt);
    }, this.setViewport = function(b, I, H, k) {
      b.isVector4 ? vt.set(b.x, b.y, b.z, b.w) : vt.set(b, I, H, k), tt.viewport(P.copy(vt).multiplyScalar(V).round());
    }, this.getScissor = function(b) {
      return b.copy(Tt);
    }, this.setScissor = function(b, I, H, k) {
      b.isVector4 ? Tt.set(b.x, b.y, b.z, b.w) : Tt.set(b, I, H, k), tt.scissor(B.copy(Tt).multiplyScalar(V).round());
    }, this.getScissorTest = function() {
      return At;
    }, this.setScissorTest = function(b) {
      tt.setScissorTest(At = b);
    }, this.setOpaqueSort = function(b) {
      rt = b;
    }, this.setTransparentSort = function(b) {
      ut = b;
    }, this.getClearColor = function(b) {
      return b.copy(Lt.getClearColor());
    }, this.setClearColor = function() {
      Lt.setClearColor.apply(Lt, arguments);
    }, this.getClearAlpha = function() {
      return Lt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Lt.setClearAlpha.apply(Lt, arguments);
    }, this.clear = function(b = !0, I = !0, H = !0) {
      let k = 0;
      if (b) {
        let U = !1;
        if (C !== null) {
          const it = C.texture.format;
          U = it === zo || it === Bo || it === Oo;
        }
        if (U) {
          const it = C.texture.type, ft = it === xn || it === Yn || it === es || it === Pi || it === Uo || it === No, St = Lt.getClearColor(), yt = Lt.getClearAlpha(), Nt = St.r, Bt = St.g, Et = St.b;
          ft ? (_[0] = Nt, _[1] = Bt, _[2] = Et, _[3] = yt, N.clearBufferuiv(N.COLOR, 0, _)) : (v[0] = Nt, v[1] = Bt, v[2] = Et, v[3] = yt, N.clearBufferiv(N.COLOR, 0, v));
        } else
          k |= N.COLOR_BUFFER_BIT;
      }
      I && (k |= N.DEPTH_BUFFER_BIT), H && (k |= N.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), N.clear(k);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", Z, !1), e.removeEventListener("webglcontextrestored", pt, !1), e.removeEventListener("webglcontextcreationerror", dt, !1), mt.dispose(), Yt.dispose(), ot.dispose(), M.dispose(), F.dispose(), j.dispose(), ee.dispose(), D.dispose(), Mt.dispose(), W.dispose(), W.removeEventListener("sessionstart", Zo), W.removeEventListener("sessionend", Jo), Un.stop();
    };
    function Z(b) {
      b.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), R = !0;
    }
    function pt() {
      console.log("THREE.WebGLRenderer: Context Restored."), R = !1;
      const b = wt.autoReset, I = _t.enabled, H = _t.autoUpdate, k = _t.needsUpdate, U = _t.type;
      lt(), wt.autoReset = b, _t.enabled = I, _t.autoUpdate = H, _t.needsUpdate = k, _t.type = U;
    }
    function dt(b) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", b.statusMessage);
    }
    function Ot(b) {
      const I = b.target;
      I.removeEventListener("dispose", Ot), ue(I);
    }
    function ue(b) {
      Se(b), ot.remove(b);
    }
    function Se(b) {
      const I = ot.get(b).programs;
      I !== void 0 && (I.forEach(function(H) {
        Mt.releaseProgram(H);
      }), b.isShaderMaterial && Mt.releaseShaderCache(b));
    }
    this.renderBufferDirect = function(b, I, H, k, U, it) {
      I === null && (I = se);
      const ft = U.isMesh && U.matrixWorld.determinant() < 0, St = wl(b, I, H, k, U);
      tt.setMaterial(k, ft);
      let yt = H.index, Nt = 1;
      if (k.wireframe === !0) {
        if (yt = J.getWireframeAttribute(H), yt === void 0) return;
        Nt = 2;
      }
      const Bt = H.drawRange, Et = H.attributes.position;
      let Kt = Bt.start * Nt, ne = (Bt.start + Bt.count) * Nt;
      it !== null && (Kt = Math.max(Kt, it.start * Nt), ne = Math.min(ne, (it.start + it.count) * Nt)), yt !== null ? (Kt = Math.max(Kt, 0), ne = Math.min(ne, yt.count)) : Et != null && (Kt = Math.max(Kt, 0), ne = Math.min(ne, Et.count));
      const re = ne - Kt;
      if (re < 0 || re === 1 / 0) return;
      ee.setup(U, k, St, H, yt);
      let De, $t = gt;
      if (yt !== null && (De = K.get(yt), $t = qt, $t.setIndex(De)), U.isMesh)
        k.wireframe === !0 ? (tt.setLineWidth(k.wireframeLinewidth * ae()), $t.setMode(N.LINES)) : $t.setMode(N.TRIANGLES);
      else if (U.isLine) {
        let bt = k.linewidth;
        bt === void 0 && (bt = 1), tt.setLineWidth(bt * ae()), U.isLineSegments ? $t.setMode(N.LINES) : U.isLineLoop ? $t.setMode(N.LINE_LOOP) : $t.setMode(N.LINE_STRIP);
      } else U.isPoints ? $t.setMode(N.POINTS) : U.isSprite && $t.setMode(N.TRIANGLES);
      if (U.isBatchedMesh)
        if (U._multiDrawInstances !== null)
          $t.renderMultiDrawInstances(U._multiDrawStarts, U._multiDrawCounts, U._multiDrawCount, U._multiDrawInstances);
        else if ($.get("WEBGL_multi_draw"))
          $t.renderMultiDraw(U._multiDrawStarts, U._multiDrawCounts, U._multiDrawCount);
        else {
          const bt = U._multiDrawStarts, ln = U._multiDrawCounts, Zt = U._multiDrawCount, qe = yt ? K.get(yt).bytesPerElement : 1, ti = ot.get(k).currentProgram.getUniforms();
          for (let Fe = 0; Fe < Zt; Fe++)
            ti.setValue(N, "_gl_DrawID", Fe), $t.render(bt[Fe] / qe, ln[Fe]);
        }
      else if (U.isInstancedMesh)
        $t.renderInstances(Kt, re, U.count);
      else if (H.isInstancedBufferGeometry) {
        const bt = H._maxInstanceCount !== void 0 ? H._maxInstanceCount : 1 / 0, ln = Math.min(H.instanceCount, bt);
        $t.renderInstances(Kt, re, ln);
      } else
        $t.render(Kt, re);
    };
    function Jt(b, I, H) {
      b.transparent === !0 && b.side === We && b.forceSinglePass === !1 ? (b.side = Ne, b.needsUpdate = !0, as(b, I, H), b.side = In, b.needsUpdate = !0, as(b, I, H), b.side = We) : as(b, I, H);
    }
    this.compile = function(b, I, H = null) {
      H === null && (H = b), d = Yt.get(H), d.init(I), S.push(d), H.traverseVisible(function(U) {
        U.isLight && U.layers.test(I.layers) && (d.pushLight(U), U.castShadow && d.pushShadow(U));
      }), b !== H && b.traverseVisible(function(U) {
        U.isLight && U.layers.test(I.layers) && (d.pushLight(U), U.castShadow && d.pushShadow(U));
      }), d.setupLights();
      const k = /* @__PURE__ */ new Set();
      return b.traverse(function(U) {
        if (!(U.isMesh || U.isPoints || U.isLine || U.isSprite))
          return;
        const it = U.material;
        if (it)
          if (Array.isArray(it))
            for (let ft = 0; ft < it.length; ft++) {
              const St = it[ft];
              Jt(St, H, U), k.add(St);
            }
          else
            Jt(it, H, U), k.add(it);
      }), S.pop(), d = null, k;
    }, this.compileAsync = function(b, I, H = null) {
      const k = this.compile(b, I, H);
      return new Promise((U) => {
        function it() {
          if (k.forEach(function(ft) {
            ot.get(ft).currentProgram.isReady() && k.delete(ft);
          }), k.size === 0) {
            U(b);
            return;
          }
          setTimeout(it, 10);
        }
        $.get("KHR_parallel_shader_compile") !== null ? it() : setTimeout(it, 10);
      });
    };
    let Xe = null;
    function cn(b) {
      Xe && Xe(b);
    }
    function Zo() {
      Un.stop();
    }
    function Jo() {
      Un.start();
    }
    const Un = new ol();
    Un.setAnimationLoop(cn), typeof self < "u" && Un.setContext(self), this.setAnimationLoop = function(b) {
      Xe = b, W.setAnimationLoop(b), b === null ? Un.stop() : Un.start();
    }, W.addEventListener("sessionstart", Zo), W.addEventListener("sessionend", Jo), this.render = function(b, I) {
      if (I !== void 0 && I.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (R === !0) return;
      if (b.matrixWorldAutoUpdate === !0 && b.updateMatrixWorld(), I.parent === null && I.matrixWorldAutoUpdate === !0 && I.updateMatrixWorld(), W.enabled === !0 && W.isPresenting === !0 && (W.cameraAutoUpdate === !0 && W.updateCamera(I), I = W.getCamera()), b.isScene === !0 && b.onBeforeRender(g, b, I, C), d = Yt.get(b, S.length), d.init(I), S.push(d), Pt.multiplyMatrices(I.projectionMatrix, I.matrixWorldInverse), q.setFromProjectionMatrix(Pt), xt = this.localClippingEnabled, et = nt.init(this.clippingPlanes, xt), m = mt.get(b, E.length), m.init(), E.push(m), W.enabled === !0 && W.isPresenting === !0) {
        const it = g.xr.getDepthSensingMesh();
        it !== null && tr(it, I, -1 / 0, g.sortObjects);
      }
      tr(b, I, 0, g.sortObjects), m.finish(), g.sortObjects === !0 && m.sort(rt, ut), Xt = W.enabled === !1 || W.isPresenting === !1 || W.hasDepthSensing() === !1, Xt && Lt.addToRenderList(m, b), this.info.render.frame++, et === !0 && nt.beginShadows();
      const H = d.state.shadowsArray;
      _t.render(H, b, I), et === !0 && nt.endShadows(), this.info.autoReset === !0 && this.info.reset();
      const k = m.opaque, U = m.transmissive;
      if (d.setupLights(), I.isArrayCamera) {
        const it = I.cameras;
        if (U.length > 0)
          for (let ft = 0, St = it.length; ft < St; ft++) {
            const yt = it[ft];
            ta(k, U, b, yt);
          }
        Xt && Lt.render(b);
        for (let ft = 0, St = it.length; ft < St; ft++) {
          const yt = it[ft];
          Qo(m, b, yt, yt.viewport);
        }
      } else
        U.length > 0 && ta(k, U, b, I), Xt && Lt.render(b), Qo(m, b, I);
      C !== null && (A.updateMultisampleRenderTarget(C), A.updateRenderTargetMipmap(C)), b.isScene === !0 && b.onAfterRender(g, b, I), ee.resetDefaultState(), y = -1, x = null, S.pop(), S.length > 0 ? (d = S[S.length - 1], et === !0 && nt.setGlobalState(g.clippingPlanes, d.state.camera)) : d = null, E.pop(), E.length > 0 ? m = E[E.length - 1] : m = null;
    };
    function tr(b, I, H, k) {
      if (b.visible === !1) return;
      if (b.layers.test(I.layers)) {
        if (b.isGroup)
          H = b.renderOrder;
        else if (b.isLOD)
          b.autoUpdate === !0 && b.update(I);
        else if (b.isLight)
          d.pushLight(b), b.castShadow && d.pushShadow(b);
        else if (b.isSprite) {
          if (!b.frustumCulled || q.intersectsSprite(b)) {
            k && Ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pt);
            const ft = j.update(b), St = b.material;
            St.visible && m.push(b, ft, St, H, Ht.z, null);
          }
        } else if ((b.isMesh || b.isLine || b.isPoints) && (!b.frustumCulled || q.intersectsObject(b))) {
          const ft = j.update(b), St = b.material;
          if (k && (b.boundingSphere !== void 0 ? (b.boundingSphere === null && b.computeBoundingSphere(), Ht.copy(b.boundingSphere.center)) : (ft.boundingSphere === null && ft.computeBoundingSphere(), Ht.copy(ft.boundingSphere.center)), Ht.applyMatrix4(b.matrixWorld).applyMatrix4(Pt)), Array.isArray(St)) {
            const yt = ft.groups;
            for (let Nt = 0, Bt = yt.length; Nt < Bt; Nt++) {
              const Et = yt[Nt], Kt = St[Et.materialIndex];
              Kt && Kt.visible && m.push(b, ft, Kt, H, Ht.z, Et);
            }
          } else St.visible && m.push(b, ft, St, H, Ht.z, null);
        }
      }
      const it = b.children;
      for (let ft = 0, St = it.length; ft < St; ft++)
        tr(it[ft], I, H, k);
    }
    function Qo(b, I, H, k) {
      const U = b.opaque, it = b.transmissive, ft = b.transparent;
      d.setupLightsView(H), et === !0 && nt.setGlobalState(g.clippingPlanes, H), k && tt.viewport(P.copy(k)), U.length > 0 && os(U, I, H), it.length > 0 && os(it, I, H), ft.length > 0 && os(ft, I, H), tt.buffers.depth.setTest(!0), tt.buffers.depth.setMask(!0), tt.buffers.color.setMask(!0), tt.setPolygonOffset(!1);
    }
    function ta(b, I, H, k) {
      if ((H.isScene === !0 ? H.overrideMaterial : null) !== null)
        return;
      d.state.transmissionRenderTarget[k.id] === void 0 && (d.state.transmissionRenderTarget[k.id] = new jn(1, 1, {
        generateMipmaps: !0,
        type: $.has("EXT_color_buffer_half_float") || $.has("EXT_color_buffer_float") ? is : xn,
        minFilter: qn,
        samples: 4,
        stencilBuffer: r,
        resolveDepthBuffer: !1,
        resolveStencilBuffer: !1,
        colorSpace: jt.workingColorSpace
      }));
      const it = d.state.transmissionRenderTarget[k.id], ft = k.viewport || P;
      it.setSize(ft.z, ft.w);
      const St = g.getRenderTarget();
      g.setRenderTarget(it), g.getClearColor(z), X = g.getClearAlpha(), X < 1 && g.setClearColor(16777215, 0.5), g.clear(), Xt && Lt.render(H);
      const yt = g.toneMapping;
      g.toneMapping = Ln;
      const Nt = k.viewport;
      if (k.viewport !== void 0 && (k.viewport = void 0), d.setupLightsView(k), et === !0 && nt.setGlobalState(g.clippingPlanes, k), os(b, H, k), A.updateMultisampleRenderTarget(it), A.updateRenderTargetMipmap(it), $.has("WEBGL_multisampled_render_to_texture") === !1) {
        let Bt = !1;
        for (let Et = 0, Kt = I.length; Et < Kt; Et++) {
          const ne = I[Et], re = ne.object, De = ne.geometry, $t = ne.material, bt = ne.group;
          if ($t.side === We && re.layers.test(k.layers)) {
            const ln = $t.side;
            $t.side = Ne, $t.needsUpdate = !0, ea(re, H, k, De, $t, bt), $t.side = ln, $t.needsUpdate = !0, Bt = !0;
          }
        }
        Bt === !0 && (A.updateMultisampleRenderTarget(it), A.updateRenderTargetMipmap(it));
      }
      g.setRenderTarget(St), g.setClearColor(z, X), Nt !== void 0 && (k.viewport = Nt), g.toneMapping = yt;
    }
    function os(b, I, H) {
      const k = I.isScene === !0 ? I.overrideMaterial : null;
      for (let U = 0, it = b.length; U < it; U++) {
        const ft = b[U], St = ft.object, yt = ft.geometry, Nt = k === null ? ft.material : k, Bt = ft.group;
        St.layers.test(H.layers) && ea(St, I, H, yt, Nt, Bt);
      }
    }
    function ea(b, I, H, k, U, it) {
      b.onBeforeRender(g, I, H, k, U, it), b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse, b.matrixWorld), b.normalMatrix.getNormalMatrix(b.modelViewMatrix), U.onBeforeRender(g, I, H, k, b, it), U.transparent === !0 && U.side === We && U.forceSinglePass === !1 ? (U.side = Ne, U.needsUpdate = !0, g.renderBufferDirect(H, I, k, U, b, it), U.side = In, U.needsUpdate = !0, g.renderBufferDirect(H, I, k, U, b, it), U.side = We) : g.renderBufferDirect(H, I, k, U, b, it), b.onAfterRender(g, I, H, k, U, it);
    }
    function as(b, I, H) {
      I.isScene !== !0 && (I = se);
      const k = ot.get(b), U = d.state.lights, it = d.state.shadowsArray, ft = U.state.version, St = Mt.getParameters(b, U.state, it, I, H), yt = Mt.getProgramCacheKey(St);
      let Nt = k.programs;
      k.environment = b.isMeshStandardMaterial ? I.environment : null, k.fog = I.fog, k.envMap = (b.isMeshStandardMaterial ? F : M).get(b.envMap || k.environment), k.envMapRotation = k.environment !== null && b.envMap === null ? I.environmentRotation : b.envMapRotation, Nt === void 0 && (b.addEventListener("dispose", Ot), Nt = /* @__PURE__ */ new Map(), k.programs = Nt);
      let Bt = Nt.get(yt);
      if (Bt !== void 0) {
        if (k.currentProgram === Bt && k.lightsStateVersion === ft)
          return ia(b, St), Bt;
      } else
        St.uniforms = Mt.getUniforms(b), b.onBeforeCompile(St, g), Bt = Mt.acquireProgram(St, yt), Nt.set(yt, Bt), k.uniforms = St.uniforms;
      const Et = k.uniforms;
      return (!b.isShaderMaterial && !b.isRawShaderMaterial || b.clipping === !0) && (Et.clippingPlanes = nt.uniform), ia(b, St), k.needsLights = Cl(b), k.lightsStateVersion = ft, k.needsLights && (Et.ambientLightColor.value = U.state.ambient, Et.lightProbe.value = U.state.probe, Et.directionalLights.value = U.state.directional, Et.directionalLightShadows.value = U.state.directionalShadow, Et.spotLights.value = U.state.spot, Et.spotLightShadows.value = U.state.spotShadow, Et.rectAreaLights.value = U.state.rectArea, Et.ltc_1.value = U.state.rectAreaLTC1, Et.ltc_2.value = U.state.rectAreaLTC2, Et.pointLights.value = U.state.point, Et.pointLightShadows.value = U.state.pointShadow, Et.hemisphereLights.value = U.state.hemi, Et.directionalShadowMap.value = U.state.directionalShadowMap, Et.directionalShadowMatrix.value = U.state.directionalShadowMatrix, Et.spotShadowMap.value = U.state.spotShadowMap, Et.spotLightMatrix.value = U.state.spotLightMatrix, Et.spotLightMap.value = U.state.spotLightMap, Et.pointShadowMap.value = U.state.pointShadowMap, Et.pointShadowMatrix.value = U.state.pointShadowMatrix), k.currentProgram = Bt, k.uniformsList = null, Bt;
    }
    function na(b) {
      if (b.uniformsList === null) {
        const I = b.currentProgram.getUniforms();
        b.uniformsList = ks.seqWithValue(I.seq, b.uniforms);
      }
      return b.uniformsList;
    }
    function ia(b, I) {
      const H = ot.get(b);
      H.outputColorSpace = I.outputColorSpace, H.batching = I.batching, H.batchingColor = I.batchingColor, H.instancing = I.instancing, H.instancingColor = I.instancingColor, H.instancingMorph = I.instancingMorph, H.skinning = I.skinning, H.morphTargets = I.morphTargets, H.morphNormals = I.morphNormals, H.morphColors = I.morphColors, H.morphTargetsCount = I.morphTargetsCount, H.numClippingPlanes = I.numClippingPlanes, H.numIntersection = I.numClipIntersection, H.vertexAlphas = I.vertexAlphas, H.vertexTangents = I.vertexTangents, H.toneMapping = I.toneMapping;
    }
    function wl(b, I, H, k, U) {
      I.isScene !== !0 && (I = se), A.resetTextureUnits();
      const it = I.fog, ft = k.isMeshStandardMaterial ? I.environment : null, St = C === null ? g.outputColorSpace : C.isXRRenderTarget === !0 ? C.texture.colorSpace : Ui, yt = (k.isMeshStandardMaterial ? F : M).get(k.envMap || ft), Nt = k.vertexColors === !0 && !!H.attributes.color && H.attributes.color.itemSize === 4, Bt = !!H.attributes.tangent && (!!k.normalMap || k.anisotropy > 0), Et = !!H.morphAttributes.position, Kt = !!H.morphAttributes.normal, ne = !!H.morphAttributes.color;
      let re = Ln;
      k.toneMapped && (C === null || C.isXRRenderTarget === !0) && (re = g.toneMapping);
      const De = H.morphAttributes.position || H.morphAttributes.normal || H.morphAttributes.color, $t = De !== void 0 ? De.length : 0, bt = ot.get(k), ln = d.state.lights;
      if (et === !0 && (xt === !0 || b !== x)) {
        const He = b === x && k.id === y;
        nt.setState(k, b, He);
      }
      let Zt = !1;
      k.version === bt.__version ? (bt.needsLights && bt.lightsStateVersion !== ln.state.version || bt.outputColorSpace !== St || U.isBatchedMesh && bt.batching === !1 || !U.isBatchedMesh && bt.batching === !0 || U.isBatchedMesh && bt.batchingColor === !0 && U.colorTexture === null || U.isBatchedMesh && bt.batchingColor === !1 && U.colorTexture !== null || U.isInstancedMesh && bt.instancing === !1 || !U.isInstancedMesh && bt.instancing === !0 || U.isSkinnedMesh && bt.skinning === !1 || !U.isSkinnedMesh && bt.skinning === !0 || U.isInstancedMesh && bt.instancingColor === !0 && U.instanceColor === null || U.isInstancedMesh && bt.instancingColor === !1 && U.instanceColor !== null || U.isInstancedMesh && bt.instancingMorph === !0 && U.morphTexture === null || U.isInstancedMesh && bt.instancingMorph === !1 && U.morphTexture !== null || bt.envMap !== yt || k.fog === !0 && bt.fog !== it || bt.numClippingPlanes !== void 0 && (bt.numClippingPlanes !== nt.numPlanes || bt.numIntersection !== nt.numIntersection) || bt.vertexAlphas !== Nt || bt.vertexTangents !== Bt || bt.morphTargets !== Et || bt.morphNormals !== Kt || bt.morphColors !== ne || bt.toneMapping !== re || bt.morphTargetsCount !== $t) && (Zt = !0) : (Zt = !0, bt.__version = k.version);
      let qe = bt.currentProgram;
      Zt === !0 && (qe = as(k, I, U));
      let ti = !1, Fe = !1, Bi = !1;
      const oe = qe.getUniforms(), Qe = bt.uniforms;
      if (tt.useProgram(qe.program) && (ti = !0, Fe = !0, Bi = !0), k.id !== y && (y = k.id, Fe = !0), ti || x !== b) {
        tt.buffers.depth.getReversed() ? (at.copy(b.projectionMatrix), Eh(at), bh(at), oe.setValue(N, "projectionMatrix", at)) : oe.setValue(N, "projectionMatrix", b.projectionMatrix), oe.setValue(N, "viewMatrix", b.matrixWorldInverse);
        const Mn = oe.map.cameraPosition;
        Mn !== void 0 && Mn.setValue(N, Dt.setFromMatrixPosition(b.matrixWorld)), st.logarithmicDepthBuffer && oe.setValue(
          N,
          "logDepthBufFC",
          2 / (Math.log(b.far + 1) / Math.LN2)
        ), (k.isMeshPhongMaterial || k.isMeshToonMaterial || k.isMeshLambertMaterial || k.isMeshBasicMaterial || k.isMeshStandardMaterial || k.isShaderMaterial) && oe.setValue(N, "isOrthographic", b.isOrthographicCamera === !0), x !== b && (x = b, Fe = !0, Bi = !0);
      }
      if (U.isSkinnedMesh) {
        oe.setOptional(N, U, "bindMatrix"), oe.setOptional(N, U, "bindMatrixInverse");
        const He = U.skeleton;
        He && (He.boneTexture === null && He.computeBoneTexture(), oe.setValue(N, "boneTexture", He.boneTexture, A));
      }
      U.isBatchedMesh && (oe.setOptional(N, U, "batchingTexture"), oe.setValue(N, "batchingTexture", U._matricesTexture, A), oe.setOptional(N, U, "batchingIdTexture"), oe.setValue(N, "batchingIdTexture", U._indirectTexture, A), oe.setOptional(N, U, "batchingColorTexture"), U._colorsTexture !== null && oe.setValue(N, "batchingColorTexture", U._colorsTexture, A));
      const zi = H.morphAttributes;
      if ((zi.position !== void 0 || zi.normal !== void 0 || zi.color !== void 0) && Ut.update(U, H, qe), (Fe || bt.receiveShadow !== U.receiveShadow) && (bt.receiveShadow = U.receiveShadow, oe.setValue(N, "receiveShadow", U.receiveShadow)), k.isMeshGouraudMaterial && k.envMap !== null && (Qe.envMap.value = yt, Qe.flipEnvMap.value = yt.isCubeTexture && yt.isRenderTargetTexture === !1 ? -1 : 1), k.isMeshStandardMaterial && k.envMap === null && I.environment !== null && (Qe.envMapIntensity.value = I.environmentIntensity), Fe && (oe.setValue(N, "toneMappingExposure", g.toneMappingExposure), bt.needsLights && Rl(Qe, Bi), it && k.fog === !0 && ht.refreshFogUniforms(Qe, it), ht.refreshMaterialUniforms(Qe, k, V, Q, d.state.transmissionRenderTarget[b.id]), ks.upload(N, na(bt), Qe, A)), k.isShaderMaterial && k.uniformsNeedUpdate === !0 && (ks.upload(N, na(bt), Qe, A), k.uniformsNeedUpdate = !1), k.isSpriteMaterial && oe.setValue(N, "center", U.center), oe.setValue(N, "modelViewMatrix", U.modelViewMatrix), oe.setValue(N, "normalMatrix", U.normalMatrix), oe.setValue(N, "modelMatrix", U.matrixWorld), k.isShaderMaterial || k.isRawShaderMaterial) {
        const He = k.uniformsGroups;
        for (let Mn = 0, Sn = He.length; Mn < Sn; Mn++) {
          const sa = He[Mn];
          D.update(sa, qe), D.bind(sa, qe);
        }
      }
      return qe;
    }
    function Rl(b, I) {
      b.ambientLightColor.needsUpdate = I, b.lightProbe.needsUpdate = I, b.directionalLights.needsUpdate = I, b.directionalLightShadows.needsUpdate = I, b.pointLights.needsUpdate = I, b.pointLightShadows.needsUpdate = I, b.spotLights.needsUpdate = I, b.spotLightShadows.needsUpdate = I, b.rectAreaLights.needsUpdate = I, b.hemisphereLights.needsUpdate = I;
    }
    function Cl(b) {
      return b.isMeshLambertMaterial || b.isMeshToonMaterial || b.isMeshPhongMaterial || b.isMeshStandardMaterial || b.isShadowMaterial || b.isShaderMaterial && b.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return T;
    }, this.getActiveMipmapLevel = function() {
      return w;
    }, this.getRenderTarget = function() {
      return C;
    }, this.setRenderTargetTextures = function(b, I, H) {
      ot.get(b.texture).__webglTexture = I, ot.get(b.depthTexture).__webglTexture = H;
      const k = ot.get(b);
      k.__hasExternalTextures = !0, k.__autoAllocateDepthBuffer = H === void 0, k.__autoAllocateDepthBuffer || $.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), k.__useRenderToTexture = !1);
    }, this.setRenderTargetFramebuffer = function(b, I) {
      const H = ot.get(b);
      H.__webglFramebuffer = I, H.__useDefaultFramebuffer = I === void 0;
    }, this.setRenderTarget = function(b, I = 0, H = 0) {
      C = b, T = I, w = H;
      let k = !0, U = null, it = !1, ft = !1;
      if (b) {
        const yt = ot.get(b);
        if (yt.__useDefaultFramebuffer !== void 0)
          tt.bindFramebuffer(N.FRAMEBUFFER, null), k = !1;
        else if (yt.__webglFramebuffer === void 0)
          A.setupRenderTarget(b);
        else if (yt.__hasExternalTextures)
          A.rebindTextures(b, ot.get(b.texture).__webglTexture, ot.get(b.depthTexture).__webglTexture);
        else if (b.depthBuffer) {
          const Et = b.depthTexture;
          if (yt.__boundDepthTexture !== Et) {
            if (Et !== null && ot.has(Et) && (b.width !== Et.image.width || b.height !== Et.image.height))
              throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");
            A.setupDepthRenderbuffer(b);
          }
        }
        const Nt = b.texture;
        (Nt.isData3DTexture || Nt.isDataArrayTexture || Nt.isCompressedArrayTexture) && (ft = !0);
        const Bt = ot.get(b).__webglFramebuffer;
        b.isWebGLCubeRenderTarget ? (Array.isArray(Bt[I]) ? U = Bt[I][H] : U = Bt[I], it = !0) : b.samples > 0 && A.useMultisampledRTT(b) === !1 ? U = ot.get(b).__webglMultisampledFramebuffer : Array.isArray(Bt) ? U = Bt[H] : U = Bt, P.copy(b.viewport), B.copy(b.scissor), O = b.scissorTest;
      } else
        P.copy(vt).multiplyScalar(V).floor(), B.copy(Tt).multiplyScalar(V).floor(), O = At;
      if (tt.bindFramebuffer(N.FRAMEBUFFER, U) && k && tt.drawBuffers(b, U), tt.viewport(P), tt.scissor(B), tt.setScissorTest(O), it) {
        const yt = ot.get(b.texture);
        N.framebufferTexture2D(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, N.TEXTURE_CUBE_MAP_POSITIVE_X + I, yt.__webglTexture, H);
      } else if (ft) {
        const yt = ot.get(b.texture), Nt = I || 0;
        N.framebufferTextureLayer(N.FRAMEBUFFER, N.COLOR_ATTACHMENT0, yt.__webglTexture, H || 0, Nt);
      }
      y = -1;
    }, this.readRenderTargetPixels = function(b, I, H, k, U, it, ft) {
      if (!(b && b.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let St = ot.get(b).__webglFramebuffer;
      if (b.isWebGLCubeRenderTarget && ft !== void 0 && (St = St[ft]), St) {
        tt.bindFramebuffer(N.FRAMEBUFFER, St);
        try {
          const yt = b.texture, Nt = yt.format, Bt = yt.type;
          if (!st.textureFormatReadable(Nt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          if (!st.textureTypeReadable(Bt)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          I >= 0 && I <= b.width - k && H >= 0 && H <= b.height - U && N.readPixels(I, H, k, U, kt.convert(Nt), kt.convert(Bt), it);
        } finally {
          const yt = C !== null ? ot.get(C).__webglFramebuffer : null;
          tt.bindFramebuffer(N.FRAMEBUFFER, yt);
        }
      }
    }, this.readRenderTargetPixelsAsync = async function(b, I, H, k, U, it, ft) {
      if (!(b && b.isWebGLRenderTarget))
        throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
      let St = ot.get(b).__webglFramebuffer;
      if (b.isWebGLCubeRenderTarget && ft !== void 0 && (St = St[ft]), St) {
        const yt = b.texture, Nt = yt.format, Bt = yt.type;
        if (!st.textureFormatReadable(Nt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
        if (!st.textureTypeReadable(Bt))
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
        if (I >= 0 && I <= b.width - k && H >= 0 && H <= b.height - U) {
          tt.bindFramebuffer(N.FRAMEBUFFER, St);
          const Et = N.createBuffer();
          N.bindBuffer(N.PIXEL_PACK_BUFFER, Et), N.bufferData(N.PIXEL_PACK_BUFFER, it.byteLength, N.STREAM_READ), N.readPixels(I, H, k, U, kt.convert(Nt), kt.convert(Bt), 0);
          const Kt = C !== null ? ot.get(C).__webglFramebuffer : null;
          tt.bindFramebuffer(N.FRAMEBUFFER, Kt);
          const ne = N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE, 0);
          return N.flush(), await yh(N, ne, 4), N.bindBuffer(N.PIXEL_PACK_BUFFER, Et), N.getBufferSubData(N.PIXEL_PACK_BUFFER, 0, it), N.deleteBuffer(Et), N.deleteSync(ne), it;
        } else
          throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
      }
    }, this.copyFramebufferToTexture = function(b, I = null, H = 0) {
      b.isTexture !== !0 && (Ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."), I = arguments[0] || null, b = arguments[1]);
      const k = Math.pow(2, -H), U = Math.floor(b.image.width * k), it = Math.floor(b.image.height * k), ft = I !== null ? I.x : 0, St = I !== null ? I.y : 0;
      A.setTexture2D(b, 0), N.copyTexSubImage2D(N.TEXTURE_2D, H, 0, 0, ft, St, U, it), tt.unbindTexture();
    }, this.copyTextureToTexture = function(b, I, H = null, k = null, U = 0) {
      b.isTexture !== !0 && (Ki("WebGLRenderer: copyTextureToTexture function signature has changed."), k = arguments[0] || null, b = arguments[1], I = arguments[2], U = arguments[3] || 0, H = null);
      let it, ft, St, yt, Nt, Bt, Et, Kt, ne;
      const re = b.isCompressedTexture ? b.mipmaps[U] : b.image;
      H !== null ? (it = H.max.x - H.min.x, ft = H.max.y - H.min.y, St = H.isBox3 ? H.max.z - H.min.z : 1, yt = H.min.x, Nt = H.min.y, Bt = H.isBox3 ? H.min.z : 0) : (it = re.width, ft = re.height, St = re.depth || 1, yt = 0, Nt = 0, Bt = 0), k !== null ? (Et = k.x, Kt = k.y, ne = k.z) : (Et = 0, Kt = 0, ne = 0);
      const De = kt.convert(I.format), $t = kt.convert(I.type);
      let bt;
      I.isData3DTexture ? (A.setTexture3D(I, 0), bt = N.TEXTURE_3D) : I.isDataArrayTexture || I.isCompressedArrayTexture ? (A.setTexture2DArray(I, 0), bt = N.TEXTURE_2D_ARRAY) : (A.setTexture2D(I, 0), bt = N.TEXTURE_2D), N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL, I.flipY), N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL, I.premultiplyAlpha), N.pixelStorei(N.UNPACK_ALIGNMENT, I.unpackAlignment);
      const ln = N.getParameter(N.UNPACK_ROW_LENGTH), Zt = N.getParameter(N.UNPACK_IMAGE_HEIGHT), qe = N.getParameter(N.UNPACK_SKIP_PIXELS), ti = N.getParameter(N.UNPACK_SKIP_ROWS), Fe = N.getParameter(N.UNPACK_SKIP_IMAGES);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, re.width), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, re.height), N.pixelStorei(N.UNPACK_SKIP_PIXELS, yt), N.pixelStorei(N.UNPACK_SKIP_ROWS, Nt), N.pixelStorei(N.UNPACK_SKIP_IMAGES, Bt);
      const Bi = b.isDataArrayTexture || b.isData3DTexture, oe = I.isDataArrayTexture || I.isData3DTexture;
      if (b.isRenderTargetTexture || b.isDepthTexture) {
        const Qe = ot.get(b), zi = ot.get(I), He = ot.get(Qe.__renderTarget), Mn = ot.get(zi.__renderTarget);
        tt.bindFramebuffer(N.READ_FRAMEBUFFER, He.__webglFramebuffer), tt.bindFramebuffer(N.DRAW_FRAMEBUFFER, Mn.__webglFramebuffer);
        for (let Sn = 0; Sn < St; Sn++)
          Bi && N.framebufferTextureLayer(N.READ_FRAMEBUFFER, N.COLOR_ATTACHMENT0, ot.get(b).__webglTexture, U, Bt + Sn), b.isDepthTexture ? (oe && N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER, N.COLOR_ATTACHMENT0, ot.get(I).__webglTexture, U, ne + Sn), N.blitFramebuffer(yt, Nt, it, ft, Et, Kt, it, ft, N.DEPTH_BUFFER_BIT, N.NEAREST)) : oe ? N.copyTexSubImage3D(bt, U, Et, Kt, ne + Sn, yt, Nt, it, ft) : N.copyTexSubImage2D(bt, U, Et, Kt, ne + Sn, yt, Nt, it, ft);
        tt.bindFramebuffer(N.READ_FRAMEBUFFER, null), tt.bindFramebuffer(N.DRAW_FRAMEBUFFER, null);
      } else
        oe ? b.isDataTexture || b.isData3DTexture ? N.texSubImage3D(bt, U, Et, Kt, ne, it, ft, St, De, $t, re.data) : I.isCompressedArrayTexture ? N.compressedTexSubImage3D(bt, U, Et, Kt, ne, it, ft, St, De, re.data) : N.texSubImage3D(bt, U, Et, Kt, ne, it, ft, St, De, $t, re) : b.isDataTexture ? N.texSubImage2D(N.TEXTURE_2D, U, Et, Kt, it, ft, De, $t, re.data) : b.isCompressedTexture ? N.compressedTexSubImage2D(N.TEXTURE_2D, U, Et, Kt, re.width, re.height, De, re.data) : N.texSubImage2D(N.TEXTURE_2D, U, Et, Kt, it, ft, De, $t, re);
      N.pixelStorei(N.UNPACK_ROW_LENGTH, ln), N.pixelStorei(N.UNPACK_IMAGE_HEIGHT, Zt), N.pixelStorei(N.UNPACK_SKIP_PIXELS, qe), N.pixelStorei(N.UNPACK_SKIP_ROWS, ti), N.pixelStorei(N.UNPACK_SKIP_IMAGES, Fe), U === 0 && I.generateMipmaps && N.generateMipmap(bt), tt.unbindTexture();
    }, this.copyTextureToTexture3D = function(b, I, H = null, k = null, U = 0) {
      return b.isTexture !== !0 && (Ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."), H = arguments[0] || null, k = arguments[1] || null, b = arguments[2], I = arguments[3], U = arguments[4] || 0), Ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'), this.copyTextureToTexture(b, I, H, k, U);
    }, this.initRenderTarget = function(b) {
      ot.get(b).__webglFramebuffer === void 0 && A.setupRenderTarget(b);
    }, this.initTexture = function(b) {
      b.isCubeTexture ? A.setTextureCube(b, 0) : b.isData3DTexture ? A.setTexture3D(b, 0) : b.isDataArrayTexture || b.isCompressedArrayTexture ? A.setTexture2DArray(b, 0) : A.setTexture2D(b, 0), tt.unbindTexture();
    }, this.resetState = function() {
      T = 0, w = 0, C = null, tt.reset(), ee.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return gn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    const e = this.getContext();
    e.drawingBufferColorspace = jt._getDrawingBufferColorSpace(t), e.unpackColorSpace = jt._getUnpackColorSpace();
  }
}
class Nm extends me {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new on(), this.environmentIntensity = 1, this.environmentRotation = new on(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, this.backgroundRotation.copy(t.backgroundRotation), this.environmentIntensity = t.environmentIntensity, this.environmentRotation.copy(t.environmentRotation), t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e.object.backgroundRotation = this.backgroundRotation.toArray(), this.environmentIntensity !== 1 && (e.object.environmentIntensity = this.environmentIntensity), e.object.environmentRotation = this.environmentRotation.toArray(), e;
  }
}
class Fm extends be {
  constructor(t = null, e = 1, n = 1, s, r, o, a, c, l = ze, h = ze, u, p) {
    super(null, o, a, c, l, h, s, r, u, p), this.isDataTexture = !0, this.image = { data: t, width: e, height: n }, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class ic extends Re {
  constructor(t, e, n, s = 1) {
    super(t, e, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = s;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t;
  }
}
const mi = /* @__PURE__ */ new ie(), sc = /* @__PURE__ */ new ie(), Cs = [], rc = /* @__PURE__ */ new Jn(), Om = /* @__PURE__ */ new ie(), Xi = /* @__PURE__ */ new ge(), qi = /* @__PURE__ */ new Ni();
class fl extends ge {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new ic(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++)
      this.setMatrixAt(s, Om);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Jn()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, mi), rc.copy(t.boundingBox).applyMatrix4(mi), this.boundingBox.union(rc);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new Ni()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, mi), qi.copy(t.boundingSphere).applyMatrix4(mi), this.boundingSphere.union(qi);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.morphTexture !== null && (this.morphTexture = t.morphTexture.clone()), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  getMorphAt(t, e) {
    const n = e.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, o = t * r + 1;
    for (let a = 0; a < n.length; a++)
      n[a] = s[o + a];
  }
  raycast(t, e) {
    const n = this.matrixWorld, s = this.count;
    if (Xi.geometry = this.geometry, Xi.material = this.material, Xi.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), qi.copy(this.boundingSphere), qi.applyMatrix4(n), t.ray.intersectsSphere(qi) !== !1))
      for (let r = 0; r < s; r++) {
        this.getMatrixAt(r, mi), sc.multiplyMatrices(n, mi), Xi.matrixWorld = sc, Xi.raycast(t, Cs);
        for (let o = 0, a = Cs.length; o < a; o++) {
          const c = Cs[o];
          c.instanceId = r, c.object = this, e.push(c);
        }
        Cs.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new ic(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  setMorphAt(t, e) {
    const n = e.morphTargetInfluences, s = n.length + 1;
    this.morphTexture === null && (this.morphTexture = new Fm(new Float32Array(s * this.count), s, this.count, Fo, sn));
    const r = this.morphTexture.source.data.data;
    let o = 0;
    for (let l = 0; l < n.length; l++)
      o += n[l];
    const a = this.geometry.morphTargetsRelative ? 1 : 1 - o, c = s * t;
    r[c] = a, r.set(n, c + 1);
  }
  updateMorphTargets() {
  }
  dispose() {
    return this.dispatchEvent({ type: "dispose" }), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this;
  }
}
class Bm extends Fi {
  static get type() {
    return "PointsMaterial";
  }
  constructor(t) {
    super(), this.isPointsMaterial = !0, this.color = new Wt(16777215), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.alphaMap = t.alphaMap, this.size = t.size, this.sizeAttenuation = t.sizeAttenuation, this.fog = t.fog, this;
  }
}
const oc = /* @__PURE__ */ new ie(), Po = /* @__PURE__ */ new Ho(), Ps = /* @__PURE__ */ new Ni(), Ds = /* @__PURE__ */ new L();
class pl extends me {
  constructor(t = new Ce(), e = new Bm()) {
    super(), this.isPoints = !0, this.type = "Points", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.matrixWorld, r = t.params.Points.threshold, o = n.drawRange;
    if (n.boundingSphere === null && n.computeBoundingSphere(), Ps.copy(n.boundingSphere), Ps.applyMatrix4(s), Ps.radius += r, t.ray.intersectsSphere(Ps) === !1) return;
    oc.copy(s).invert(), Po.copy(t.ray).applyMatrix4(oc);
    const a = r / ((this.scale.x + this.scale.y + this.scale.z) / 3), c = a * a, l = n.index, u = n.attributes.position;
    if (l !== null) {
      const p = Math.max(0, o.start), f = Math.min(l.count, o.start + o.count);
      for (let _ = p, v = f; _ < v; _++) {
        const m = l.getX(_);
        Ds.fromBufferAttribute(u, m), ac(Ds, m, c, s, t, e, this);
      }
    } else {
      const p = Math.max(0, o.start), f = Math.min(u.count, o.start + o.count);
      for (let _ = p, v = f; _ < v; _++)
        Ds.fromBufferAttribute(u, _), ac(Ds, _, c, s, t, e, this);
    }
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, o = s.length; r < o; r++) {
          const a = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[a] = r;
        }
      }
    }
  }
}
function ac(i, t, e, n, s, r, o) {
  const a = Po.distanceSqToPoint(i);
  if (a < e) {
    const c = new L();
    Po.closestPointToPoint(i, c), c.applyMatrix4(n);
    const l = s.ray.origin.distanceTo(c);
    if (l < s.near || l > s.far) return;
    r.push({
      distance: l,
      distanceToRay: Math.sqrt(a),
      point: c,
      index: t,
      face: null,
      faceIndex: null,
      barycoord: null,
      object: o
    });
  }
}
class zm extends be {
  constructor(t, e, n, s, r, o, a, c, l) {
    super(t, e, n, s, r, o, a, c, l), this.isCanvasTexture = !0, this.needsUpdate = !0;
  }
}
class Vo extends Ce {
  constructor(t = 1, e = 32, n = 0, s = Math.PI * 2) {
    super(), this.type = "CircleGeometry", this.parameters = {
      radius: t,
      segments: e,
      thetaStart: n,
      thetaLength: s
    }, e = Math.max(3, e);
    const r = [], o = [], a = [], c = [], l = new L(), h = new It();
    o.push(0, 0, 0), a.push(0, 0, 1), c.push(0.5, 0.5);
    for (let u = 0, p = 3; u <= e; u++, p += 3) {
      const f = n + u / e * s;
      l.x = t * Math.cos(f), l.y = t * Math.sin(f), o.push(l.x, l.y, l.z), a.push(0, 0, 1), h.x = (o[p] / t + 1) / 2, h.y = (o[p + 1] / t + 1) / 2, c.push(h.x, h.y);
    }
    for (let u = 1; u <= e; u++)
      r.push(u, u + 1, 0);
    this.setIndex(r), this.setAttribute("position", new fe(o, 3)), this.setAttribute("normal", new fe(a, 3)), this.setAttribute("uv", new fe(c, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Vo(t.radius, t.segments, t.thetaStart, t.thetaLength);
  }
}
class Wo extends Ce {
  constructor(t = 1, e = 1, n = 1, s = 32, r = 1, o = !1, a = 0, c = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: t,
      radiusBottom: e,
      height: n,
      radialSegments: s,
      heightSegments: r,
      openEnded: o,
      thetaStart: a,
      thetaLength: c
    };
    const l = this;
    s = Math.floor(s), r = Math.floor(r);
    const h = [], u = [], p = [], f = [];
    let _ = 0;
    const v = [], m = n / 2;
    let d = 0;
    E(), o === !1 && (t > 0 && S(!0), e > 0 && S(!1)), this.setIndex(h), this.setAttribute("position", new fe(u, 3)), this.setAttribute("normal", new fe(p, 3)), this.setAttribute("uv", new fe(f, 2));
    function E() {
      const g = new L(), R = new L();
      let T = 0;
      const w = (e - t) / n;
      for (let C = 0; C <= r; C++) {
        const y = [], x = C / r, P = x * (e - t) + t;
        for (let B = 0; B <= s; B++) {
          const O = B / s, z = O * c + a, X = Math.sin(z), G = Math.cos(z);
          R.x = P * X, R.y = -x * n + m, R.z = P * G, u.push(R.x, R.y, R.z), g.set(X, w, G).normalize(), p.push(g.x, g.y, g.z), f.push(O, 1 - x), y.push(_++);
        }
        v.push(y);
      }
      for (let C = 0; C < s; C++)
        for (let y = 0; y < r; y++) {
          const x = v[y][C], P = v[y + 1][C], B = v[y + 1][C + 1], O = v[y][C + 1];
          (t > 0 || y !== 0) && (h.push(x, P, O), T += 3), (e > 0 || y !== r - 1) && (h.push(P, B, O), T += 3);
        }
      l.addGroup(d, T, 0), d += T;
    }
    function S(g) {
      const R = _, T = new It(), w = new L();
      let C = 0;
      const y = g === !0 ? t : e, x = g === !0 ? 1 : -1;
      for (let B = 1; B <= s; B++)
        u.push(0, m * x, 0), p.push(0, x, 0), f.push(0.5, 0.5), _++;
      const P = _;
      for (let B = 0; B <= s; B++) {
        const z = B / s * c + a, X = Math.cos(z), G = Math.sin(z);
        w.x = y * G, w.y = m * x, w.z = y * X, u.push(w.x, w.y, w.z), p.push(0, x, 0), T.x = X * 0.5 + 0.5, T.y = G * 0.5 * x + 0.5, f.push(T.x, T.y), _++;
      }
      for (let B = 0; B < s; B++) {
        const O = R + B, z = P + B;
        g === !0 ? h.push(z, z + 1, O) : h.push(z + 1, z, O), C += 3;
      }
      l.addGroup(d, C, g === !0 ? 1 : 2), d += C;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Wo(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class Xo extends Ce {
  constructor(t = [], e = [], n = 1, s = 0) {
    super(), this.type = "PolyhedronGeometry", this.parameters = {
      vertices: t,
      indices: e,
      radius: n,
      detail: s
    };
    const r = [], o = [];
    a(s), l(n), h(), this.setAttribute("position", new fe(r, 3)), this.setAttribute("normal", new fe(r.slice(), 3)), this.setAttribute("uv", new fe(o, 2)), s === 0 ? this.computeVertexNormals() : this.normalizeNormals();
    function a(E) {
      const S = new L(), g = new L(), R = new L();
      for (let T = 0; T < e.length; T += 3)
        f(e[T + 0], S), f(e[T + 1], g), f(e[T + 2], R), c(S, g, R, E);
    }
    function c(E, S, g, R) {
      const T = R + 1, w = [];
      for (let C = 0; C <= T; C++) {
        w[C] = [];
        const y = E.clone().lerp(g, C / T), x = S.clone().lerp(g, C / T), P = T - C;
        for (let B = 0; B <= P; B++)
          B === 0 && C === T ? w[C][B] = y : w[C][B] = y.clone().lerp(x, B / P);
      }
      for (let C = 0; C < T; C++)
        for (let y = 0; y < 2 * (T - C) - 1; y++) {
          const x = Math.floor(y / 2);
          y % 2 === 0 ? (p(w[C][x + 1]), p(w[C + 1][x]), p(w[C][x])) : (p(w[C][x + 1]), p(w[C + 1][x + 1]), p(w[C + 1][x]));
        }
    }
    function l(E) {
      const S = new L();
      for (let g = 0; g < r.length; g += 3)
        S.x = r[g + 0], S.y = r[g + 1], S.z = r[g + 2], S.normalize().multiplyScalar(E), r[g + 0] = S.x, r[g + 1] = S.y, r[g + 2] = S.z;
    }
    function h() {
      const E = new L();
      for (let S = 0; S < r.length; S += 3) {
        E.x = r[S + 0], E.y = r[S + 1], E.z = r[S + 2];
        const g = m(E) / 2 / Math.PI + 0.5, R = d(E) / Math.PI + 0.5;
        o.push(g, 1 - R);
      }
      _(), u();
    }
    function u() {
      for (let E = 0; E < o.length; E += 6) {
        const S = o[E + 0], g = o[E + 2], R = o[E + 4], T = Math.max(S, g, R), w = Math.min(S, g, R);
        T > 0.9 && w < 0.1 && (S < 0.2 && (o[E + 0] += 1), g < 0.2 && (o[E + 2] += 1), R < 0.2 && (o[E + 4] += 1));
      }
    }
    function p(E) {
      r.push(E.x, E.y, E.z);
    }
    function f(E, S) {
      const g = E * 3;
      S.x = t[g + 0], S.y = t[g + 1], S.z = t[g + 2];
    }
    function _() {
      const E = new L(), S = new L(), g = new L(), R = new L(), T = new It(), w = new It(), C = new It();
      for (let y = 0, x = 0; y < r.length; y += 9, x += 6) {
        E.set(r[y + 0], r[y + 1], r[y + 2]), S.set(r[y + 3], r[y + 4], r[y + 5]), g.set(r[y + 6], r[y + 7], r[y + 8]), T.set(o[x + 0], o[x + 1]), w.set(o[x + 2], o[x + 3]), C.set(o[x + 4], o[x + 5]), R.copy(E).add(S).add(g).divideScalar(3);
        const P = m(R);
        v(T, x + 0, E, P), v(w, x + 2, S, P), v(C, x + 4, g, P);
      }
    }
    function v(E, S, g, R) {
      R < 0 && E.x === 1 && (o[S] = E.x - 1), g.x === 0 && g.z === 0 && (o[S] = R / 2 / Math.PI + 0.5);
    }
    function m(E) {
      return Math.atan2(E.z, -E.x);
    }
    function d(E) {
      return Math.atan2(-E.y, Math.sqrt(E.x * E.x + E.z * E.z));
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Xo(t.vertices, t.indices, t.radius, t.details);
  }
}
class qo extends Xo {
  constructor(t = 1, e = 0) {
    const n = (1 + Math.sqrt(5)) / 2, s = [
      -1,
      n,
      0,
      1,
      n,
      0,
      -1,
      -n,
      0,
      1,
      -n,
      0,
      0,
      -1,
      n,
      0,
      1,
      n,
      0,
      -1,
      -n,
      0,
      1,
      -n,
      n,
      0,
      -1,
      n,
      0,
      1,
      -n,
      0,
      -1,
      -n,
      0,
      1
    ], r = [
      0,
      11,
      5,
      0,
      5,
      1,
      0,
      1,
      7,
      0,
      7,
      10,
      0,
      10,
      11,
      1,
      5,
      9,
      5,
      11,
      4,
      11,
      10,
      2,
      10,
      7,
      6,
      7,
      1,
      8,
      3,
      9,
      4,
      3,
      4,
      2,
      3,
      2,
      6,
      3,
      6,
      8,
      3,
      8,
      9,
      4,
      9,
      5,
      2,
      4,
      11,
      6,
      2,
      10,
      8,
      6,
      7,
      9,
      8,
      1
    ];
    super(s, r, t, e), this.type = "IcosahedronGeometry", this.parameters = {
      radius: t,
      detail: e
    };
  }
  static fromJSON(t) {
    return new qo(t.radius, t.detail);
  }
}
class Js extends Ce {
  constructor(t = 0.5, e = 1, n = 32, s = 1, r = 0, o = Math.PI * 2) {
    super(), this.type = "RingGeometry", this.parameters = {
      innerRadius: t,
      outerRadius: e,
      thetaSegments: n,
      phiSegments: s,
      thetaStart: r,
      thetaLength: o
    }, n = Math.max(3, n), s = Math.max(1, s);
    const a = [], c = [], l = [], h = [];
    let u = t;
    const p = (e - t) / s, f = new L(), _ = new It();
    for (let v = 0; v <= s; v++) {
      for (let m = 0; m <= n; m++) {
        const d = r + m / n * o;
        f.x = u * Math.cos(d), f.y = u * Math.sin(d), c.push(f.x, f.y, f.z), l.push(0, 0, 1), _.x = (f.x / e + 1) / 2, _.y = (f.y / e + 1) / 2, h.push(_.x, _.y);
      }
      u += p;
    }
    for (let v = 0; v < s; v++) {
      const m = v * (n + 1);
      for (let d = 0; d < n; d++) {
        const E = d + m, S = E, g = E + n + 1, R = E + n + 2, T = E + 1;
        a.push(S, g, T), a.push(g, R, T);
      }
    }
    this.setIndex(a), this.setAttribute("position", new fe(c, 3)), this.setAttribute("normal", new fe(l, 3)), this.setAttribute("uv", new fe(h, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Js(t.innerRadius, t.outerRadius, t.thetaSegments, t.phiSegments, t.thetaStart, t.thetaLength);
  }
}
class Qs extends Ce {
  constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, o = 0, a = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: t,
      widthSegments: e,
      heightSegments: n,
      phiStart: s,
      phiLength: r,
      thetaStart: o,
      thetaLength: a
    }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    const c = Math.min(o + a, Math.PI);
    let l = 0;
    const h = [], u = new L(), p = new L(), f = [], _ = [], v = [], m = [];
    for (let d = 0; d <= n; d++) {
      const E = [], S = d / n;
      let g = 0;
      d === 0 && o === 0 ? g = 0.5 / e : d === n && c === Math.PI && (g = -0.5 / e);
      for (let R = 0; R <= e; R++) {
        const T = R / e;
        u.x = -t * Math.cos(s + T * r) * Math.sin(o + S * a), u.y = t * Math.cos(o + S * a), u.z = t * Math.sin(s + T * r) * Math.sin(o + S * a), _.push(u.x, u.y, u.z), p.copy(u).normalize(), v.push(p.x, p.y, p.z), m.push(T + g, 1 - S), E.push(l++);
      }
      h.push(E);
    }
    for (let d = 0; d < n; d++)
      for (let E = 0; E < e; E++) {
        const S = h[d][E + 1], g = h[d][E], R = h[d + 1][E], T = h[d + 1][E + 1];
        (d !== 0 || o > 0) && f.push(S, g, T), (d !== n - 1 || c < Math.PI) && f.push(g, R, T);
      }
    this.setIndex(f), this.setAttribute("position", new fe(_, 3)), this.setAttribute("normal", new fe(v, 3)), this.setAttribute("uv", new fe(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new Qs(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class Qi extends Fi {
  static get type() {
    return "MeshStandardMaterial";
  }
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.color = new Wt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Wt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = jc, this.normalScale = new It(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new on(), this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapRotation.copy(t.envMapRotation), this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class ml extends me {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new Wt(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), this.target !== void 0 && (e.object.target = this.target.uuid), e;
  }
}
class Hm extends ml {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(me.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Wt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const Pr = /* @__PURE__ */ new ie(), cc = /* @__PURE__ */ new L(), lc = /* @__PURE__ */ new L();
class km {
  constructor(t) {
    this.camera = t, this.intensity = 1, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new It(512, 512), this.map = null, this.mapPass = null, this.matrix = new ie(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new ko(), this._frameExtents = new It(1, 1), this._viewportCount = 1, this._viewports = [
      new de(0, 0, 1, 1)
    ];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    const e = this.camera, n = this.matrix;
    cc.setFromMatrixPosition(t.matrixWorld), e.position.copy(cc), lc.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(lc), e.updateMatrixWorld(), Pr.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Pr), n.set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1
    ), n.multiply(Pr);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.intensity = t.intensity, this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = {};
    return this.intensity !== 1 && (t.intensity = this.intensity), this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
  }
}
class Gm extends km {
  constructor() {
    super(new al(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class Vm extends ml {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(me.DEFAULT_UP), this.updateMatrix(), this.target = new me(), this.shadow = new Gm();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class hc {
  constructor(t = 1, e = 0, n = 0) {
    return this.radius = t, this.phi = e, this.theta = n, this;
  }
  set(t, e, n) {
    return this.radius = t, this.phi = e, this.theta = n, this;
  }
  copy(t) {
    return this.radius = t.radius, this.phi = t.phi, this.theta = t.theta, this;
  }
  // restrict phi to be between EPS and PI-EPS
  makeSafe() {
    return this.phi = Math.max(1e-6, Math.min(Math.PI - 1e-6, this.phi)), this;
  }
  setFromVector3(t) {
    return this.setFromCartesianCoords(t.x, t.y, t.z);
  }
  setFromCartesianCoords(t, e, n) {
    return this.radius = Math.sqrt(t * t + e * e + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(t, n), this.phi = Math.acos(we(e / this.radius, -1, 1))), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class Wm extends Zn {
  constructor(t, e = null) {
    super(), this.object = t, this.domElement = e, this.enabled = !0, this.state = -1, this.keys = {}, this.mouseButtons = { LEFT: null, MIDDLE: null, RIGHT: null }, this.touches = { ONE: null, TWO: null };
  }
  connect() {
  }
  disconnect() {
  }
  dispose() {
  }
  update() {
  }
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: Lo
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = Lo);
function Xm(i, t = 1e-4) {
  t = Math.max(t, Number.EPSILON);
  const e = {}, n = i.getIndex(), s = i.getAttribute("position"), r = n ? n.count : s.count;
  let o = 0;
  const a = Object.keys(i.attributes), c = {}, l = {}, h = [], u = ["getX", "getY", "getZ", "getW"], p = ["setX", "setY", "setZ", "setW"];
  for (let E = 0, S = a.length; E < S; E++) {
    const g = a[E], R = i.attributes[g];
    c[g] = new R.constructor(
      new R.array.constructor(R.count * R.itemSize),
      R.itemSize,
      R.normalized
    );
    const T = i.morphAttributes[g];
    T && (l[g] || (l[g] = []), T.forEach((w, C) => {
      const y = new w.array.constructor(w.count * w.itemSize);
      l[g][C] = new w.constructor(y, w.itemSize, w.normalized);
    }));
  }
  const f = t * 0.5, _ = Math.log10(1 / t), v = Math.pow(10, _), m = f * v;
  for (let E = 0; E < r; E++) {
    const S = n ? n.getX(E) : E;
    let g = "";
    for (let R = 0, T = a.length; R < T; R++) {
      const w = a[R], C = i.getAttribute(w), y = C.itemSize;
      for (let x = 0; x < y; x++)
        g += `${~~(C[u[x]](S) * v + m)},`;
    }
    if (g in e)
      h.push(e[g]);
    else {
      for (let R = 0, T = a.length; R < T; R++) {
        const w = a[R], C = i.getAttribute(w), y = i.morphAttributes[w], x = C.itemSize, P = c[w], B = l[w];
        for (let O = 0; O < x; O++) {
          const z = u[O], X = p[O];
          if (P[X](o, C[z](S)), y)
            for (let G = 0, Q = y.length; G < Q; G++)
              B[G][X](o, y[G][z](S));
        }
      }
      e[g] = o, h.push(o), o++;
    }
  }
  const d = i.clone();
  for (const E in i.attributes) {
    const S = c[E];
    if (d.setAttribute(E, new S.constructor(
      S.array.slice(0, o * S.itemSize),
      S.itemSize,
      S.normalized
    )), E in l)
      for (let g = 0; g < l[E].length; g++) {
        const R = l[E][g];
        d.morphAttributes[E][g] = new R.constructor(
          R.array.slice(0, o * R.itemSize),
          R.itemSize,
          R.normalized
        );
      }
  }
  return d.setIndex(h), d;
}
const qm = 5, Ym = 4, jm = 24, Km = 8, $m = 8, Zm = 8, Jm = 0.75, Qm = 327, t_ = 96, e_ = 0.25, n_ = 0.09, i_ = 200, s_ = 0.0225, r_ = 3, o_ = 0.1, a_ = 0.45, c_ = 1.6, l_ = 6e-3, h_ = 0.012, u_ = 0.012, d_ = 75e-4, f_ = 0.04, p_ = 0.04, m_ = 0.5, __ = 0.3, g_ = 0.2, v_ = 45e-4, x_ = 2, M_ = 75e-4, S_ = 0.06, y_ = 0.7, E_ = 2, b_ = -0.05, T_ = -1, A_ = 1, w_ = 0.05, R_ = 0.08, C_ = 0.01, P_ = 470, D_ = 1e-9, L_ = 0, I_ = {
  h_per_reach: 1.8181818181818181,
  head_radius: 0.07,
  neck_to_head: 0.13,
  torso_radius: 0.09,
  shoulder_up: 0.15,
  shoulder_half: 0.115,
  hip_down: 0.15,
  hip_half: 0.075,
  upper_arm: 0.2,
  forearm: 0.2,
  thigh: 0.24,
  shin: 0.24,
  arm_radius: 0.025,
  leg_radius: 0.035,
  bend_min_deg: 10,
  bend_max_deg: 170,
  horizontal_blend: 0.3,
  posture_min: -0.25,
  posture_max: 0.25,
  posture_step: 0.05,
  posture_target: 0.85
}, Rt = {
  version: qm,
  limbs: Ym,
  k: jm,
  k_near: Km,
  k_far: $m,
  k_foot: Zm,
  foot_zone_leg_frac: Jm,
  obs_dim: Qm,
  n_actions: t_,
  reach: e_,
  body_offset: n_,
  max_steps: i_,
  fall_scale: s_,
  fall_exp: r_,
  fall_unstable: o_,
  dyno_reach_com: a_,
  dyno_reach_factor: c_,
  energy_move_base: l_,
  energy_move_diff: h_,
  energy_regen: u_,
  fatigue_fall: d_,
  energy_dyno_base: f_,
  energy_dyno_diff: p_,
  diff_w_reach: m_,
  diff_w_hold: __,
  diff_w_steep: g_,
  fail_diff: v_,
  fatigue_gain: x_,
  dyno_fail_base: M_,
  dyno_fail_poor: S_,
  start_hand_rise: y_,
  height_reward: E_,
  invalid_penalty: b_,
  fall_penalty: T_,
  topout_bonus: A_,
  topout_margin: w_,
  hold_min_sep: R_,
  hold_min_sep_floor: C_,
  default_n_holds: P_,
  feas_eps: D_,
  cross_tol: L_,
  body: I_
};
function Qn(i) {
  let t = i >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let e = t;
    return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
  };
}
function U_(i, t, e, n) {
  let s = Math.imul(i, 374761393) ^ Math.imul(t, 668265263) ^ Math.imul(e, 1274126177) ^ Math.imul(n, 2147483647);
  return s = Math.imul(s ^ s >>> 13, 1274126177), s ^= s >>> 16, (s >>> 0) / 4294967296;
}
const Dr = (i) => i * i * (3 - 2 * i), kn = (i, t, e) => i + (t - i) * e;
function N_(i, t, e, n) {
  const s = Math.floor(i), r = Math.floor(t), o = Math.floor(e), a = Dr(i - s), c = Dr(t - r), l = Dr(e - o), h = (u, p, f) => U_(s + u, r + p, o + f, n);
  return kn(
    kn(kn(h(0, 0, 0), h(1, 0, 0), a), kn(h(0, 1, 0), h(1, 1, 0), a), c),
    kn(kn(h(0, 0, 1), h(1, 0, 1), a), kn(h(0, 1, 1), h(1, 1, 1), a), c),
    l
  );
}
function Do(i, t, e, n, s = 4) {
  let r = 0.5, o = 1, a = 0, c = 0;
  for (let l = 0; l < s; l++)
    a += r * N_(i * o, t * o, e * o, n + l * 101), c += r, r *= 0.5, o *= 2;
  return a / c;
}
const uc = { seed: 1, roughness: 0.35, elongation: 1.1, holdCount: Rt.default_n_holds, detail: 5 };
function dc(i) {
  const { seed: t, roughness: e, elongation: n, holdCount: s, detail: r } = i;
  let o = new qo(1, r);
  o.deleteAttribute("normal"), o.deleteAttribute("uv"), o = Xm(o);
  const a = o.getAttribute("position"), c = new L(), l = n, h = 0.9, u = 1 / Math.sqrt(n);
  for (let p = 0; p < a.count; p++) {
    c.fromBufferAttribute(a, p).normalize();
    const f = Do(c.x * 1.6 + 5, c.y * 1.6 + 5, c.z * 1.6 + 5, t, 2) - 0.5, _ = Do(c.x * 5 + 9, c.y * 5 + 9, c.z * 5 + 9, t + 7, 4) - 0.5, v = 1 + e * (1.2 * f + 0.5 * _);
    let m = c.y * v * h;
    m < -0.35 && (m = -0.35 + (m + 0.35) * 0.05), a.setXYZ(p, c.x * v * l, m, c.z * v * u);
  }
  return o.computeBoundingBox(), o.translate(0, -o.boundingBox.min.y, 0), o.computeVertexNormals(), a.needsUpdate = !0, { params: i, geometry: o, holds: F_(o, t, s) };
}
function F_(i, t, e) {
  const n = i.getAttribute("position"), s = i.getAttribute("normal"), r = i.getIndex(), o = r ? r.count / 3 : n.count / 3, a = (S, g) => r ? r.getX(S * 3 + g) : S * 3 + g, c = Qn(t ^ 2654435769), l = 0.05 * i.boundingBox.max.y, h = new Float64Array(o), u = new L(), p = new L(), f = new L();
  let _ = 0;
  for (let S = 0; S < o; S++)
    u.fromBufferAttribute(n, a(S, 0)), p.fromBufferAttribute(n, a(S, 1)), f.fromBufferAttribute(n, a(S, 2)), _ += p.clone().sub(u).cross(f.clone().sub(u)).length() / 2, h[S] = _;
  const v = [], m = e * 12;
  for (let S = 0; S < m; S++) {
    const g = c() * _;
    let R = 0, T = o - 1;
    for (; R < T; ) {
      const At = R + T >> 1;
      h[At] < g ? R = At + 1 : T = At;
    }
    let w = c(), C = c();
    w + C > 1 && (w = 1 - w, C = 1 - C);
    const y = 1 - w - C, x = a(R, 0), P = a(R, 1), B = a(R, 2), O = [0, 0, 0], z = [0, 0, 0], X = (At, q) => [At.getX(q), At.getY(q), At.getZ(q)], G = X(n, x), Q = X(n, P), V = X(n, B), rt = X(s, x), ut = X(s, P), vt = X(s, B);
    for (let At = 0; At < 3; At++)
      O[At] = y * G[At] + w * Q[At] + C * V[At], z[At] = y * rt[At] + w * ut[At] + C * vt[At];
    const Tt = Math.hypot(z[0], z[1], z[2]) || 1;
    z[0] /= Tt, z[1] /= Tt, z[2] /= Tt, O[1] > l && z[1] > -0.3 && v.push({ p: O, n: z });
  }
  const d = [];
  let E = Rt.hold_min_sep;
  for (; d.length < e && E > Rt.hold_min_sep_floor; ) {
    for (const { p: S, n: g } of v) {
      if (d.length >= e) break;
      d.some((R) => Math.hypot(R.position[0] - S[0], R.position[1] - S[1], R.position[2] - S[2]) < E) || d.push({
        position: S,
        normal: g,
        quality: 0.2 + 0.8 * Do(S[0] * 4, S[1] * 4, S[2] * 4, t + 31, 3)
      });
    }
    E *= 0.85;
  }
  return d;
}
const Zi = Rt.limbs, le = Rt.k, fc = Rt.k_near, pc = Rt.k_far, O_ = Rt.k_foot, Xs = Rt.obs_dim, Pn = Rt.n_actions, qs = Rt.reach, Lr = Rt.body_offset, mc = Rt.max_steps, Vt = Rt.body, Je = qs * Vt.h_per_reach, Ir = (Vt.hip_down + Rt.foot_zone_leg_frac * (Vt.thigh + Vt.shin)) * Je, B_ = Rt.start_hand_rise * Je, z_ = Math.round(Vt.posture_min / Vt.posture_step), H_ = Math.round((Vt.posture_max - Vt.posture_min) / Vt.posture_step) + 1, k_ = Array.from({ length: H_ }, (i, t) => (z_ + t) * Vt.posture_step), G_ = Vt.posture_target, _l = (i, t, e) => Math.sqrt(i * i + t * t + 2 * i * t * Math.cos(e * Math.PI / 180)), gl = [Vt.upper_arm * Je, Vt.forearm * Je], vl = [Vt.thigh * Je, Vt.shin * Je], ts = [0, 1, 2, 3].map((i) => _l(...i < 2 ? gl : vl, Vt.bend_min_deg)), V_ = [0, 1, 2, 3].map((i) => _l(...i < 2 ? gl : vl, Vt.bend_max_deg));
function Yi(i) {
  return i.map((t, e) => e).sort((t, e) => i[t] < i[e] ? -1 : i[t] > i[e] ? 1 : t - e);
}
class xl extends Error {
  constructor(t = "no feasible start pose with a valid move") {
    super(t), this.name = "InfeasibleStartError";
  }
}
const Ls = (i, t) => Math.hypot(i[0] - t[0], i[1] - t[1], i[2] - t[2]), _i = [0, 1, 0], Ur = (i, t) => i[0] * t[0] + i[1] * t[1] + i[2] * t[2];
function Nr(i, t) {
  const e = Math.sqrt(i[0] * i[0] + i[1] * i[1] + i[2] * i[2]);
  return e > 1e-9 ? [i[0] / e, i[1] / e, i[2] / e] : [...t];
}
function W_(i, t) {
  const e = t.filter((S) => S >= 0), n = e.length, s = [0, 0, 0], r = [0, 0, 0];
  for (let S = 0; S < 3; S++) {
    let g = 0, R = 0;
    for (const T of e)
      g += i[T].position[S], R += i[T].normal[S];
    s[S] = g / n, r[S] = R / n;
  }
  const o = Math.sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2]), a = o > 1e-6 ? [r[0] / o, r[1] / o, r[2] / o] : _i, c = [s[0] + a[0] * Lr, s[1] + a[1] * Lr, s[2] + a[2] * Lr], l = Nr(r, [0, 0, 1]), h = Ur(_i, l), u = [_i[0] - l[0] * h, _i[1] - l[1] * h, _i[2] - l[2] * h], p = Math.max(0, Vt.horizontal_blend - Math.sqrt(Ur(u, u))), f = Nr([u[0], u[1] + p, u[2]], _i), _ = [-l[0], -l[1], -l[2]], v = Ur(_, f), m = Nr([_[0] - f[0] * v, _[1] - f[1] * v, _[2] - f[2] * v], [0, 0, -1]), d = [
    m[1] * f[2] - m[2] * f[1],
    m[2] * f[0] - m[0] * f[2],
    m[0] * f[1] - m[1] * f[0]
  ];
  let E = null;
  for (const S of k_) {
    const g = S * Je, R = [c[0] + f[0] * g, c[1] + f[1] * g, c[2] + f[2] * g], T = _c(R, f, d);
    let w = 0, C = !0;
    const y = [];
    for (let P = 0; P < Zi; P++) {
      const B = i[t[P]].position, O = T[P], z = B[0] - O[0], X = B[1] - O[1], G = B[2] - O[2], Q = Math.sqrt(z * z + X * X + G * G);
      if (Q > ts[P] + Rt.feas_eps || Q < V_[P] - Rt.feas_eps) {
        C = !1;
        break;
      }
      if (P >= 2 && z * f[0] + X * f[1] + G * f[2] > -0.05454545454545454 + Rt.feas_eps) {
        C = !1;
        break;
      }
      const V = Q / ts[P] - G_;
      w = w + V * V, y.push((B[0] - R[0]) * d[0] + (B[1] - R[1]) * d[1] + (B[2] - R[2]) * d[2]);
    }
    if (!C || !(y[0] <= y[1] + Rt.cross_tol && y[2] <= y[3] + Rt.cross_tol)) continue;
    const x = Math.abs(S);
    (E === null || w < E.cost || w === E.cost && (x < E.abs || x === E.abs && S < E.tp)) && (E = { cost: w, abs: x, tp: S, com: R, anchors: T });
  }
  return E === null ? { com: c, fwd: m, up: f, right: d, anchors: _c(c, f, d), feasible: !1 } : { com: E.com, fwd: m, up: f, right: d, anchors: E.anchors, feasible: !0 };
}
function _c(i, t, e) {
  const n = Vt.shoulder_up * Je, s = Vt.shoulder_half * Je, r = Vt.hip_down * Je, o = Vt.hip_half * Je, a = [i[0] + t[0] * n, i[1] + t[1] * n, i[2] + t[2] * n], c = [i[0] - t[0] * r, i[1] - t[1] * r, i[2] - t[2] * r];
  return [
    [a[0] - e[0] * s, a[1] - e[1] * s, a[2] - e[2] * s],
    [a[0] + e[0] * s, a[1] + e[1] * s, a[2] + e[2] * s],
    [c[0] - e[0] * o, c[1] - e[1] * o, c[2] - e[2] * o],
    [c[0] + e[0] * o, c[1] + e[1] * o, c[2] + e[2] * o]
  ];
}
class X_ {
  constructor(t, e, n = {}) {
    Y(this, "attached", [-1, -1, -1, -1]);
    Y(this, "steps", 0);
    Y(this, "baseY");
    Y(this, "topY");
    /** poses reached this episode (heuristic anti-cycling only) */
    Y(this, "visited", /* @__PURE__ */ new Set());
    /** Energy E in [0, 1]; 1 at reset. */
    Y(this, "energy", 1);
    Y(this, "maskCache");
    Y(this, "frameCache", /* @__PURE__ */ new Map());
    /** Fall-term multiplier this sim was built with (1 = spec). */
    Y(this, "fallScale");
    Y(this, "fallK");
    this.holds = t, this.rng = e;
    const s = n.fallScale ?? 1;
    if (!(s >= 0) || !Number.isFinite(s)) throw new Error("fallScale must be a finite number >= 0");
    if (this.fallScale = s, this.fallK = {
      scale: Rt.fall_scale * s,
      diff: Rt.fail_diff * s,
      fatigue: Rt.fatigue_fall * s,
      dynoBase: Rt.dyno_fail_base * s,
      dynoPoor: Rt.dyno_fail_poor * s
    }, t.length < fc + Zi) throw new Error("need at least K_NEAR + LIMBS holds");
    const r = t.map((o) => o.position[1]);
    this.baseY = Math.min(...r), this.topY = Math.max(...r), this.reset();
  }
  /** Torso frame for `attached` (default: current). Single definition shared by sim and Skeleton. */
  bodyFrame(t = this.attached) {
    const e = t.join(",");
    let n = this.frameCache.get(e);
    return n || (n = W_(this.holds, t), this.frameCache.size > 2e4 && this.frameCache.clear(), this.frameCache.set(e, n)), n;
  }
  /**
   * Some torso posture offset makes the pose feasible: every limb within [min_fold, max_ext] of its
   * anchor, feet at least FOOT_BELOW_HIP below their hip anchor along `up`, no hand/foot crossing.
   */
  poseFeasible(t) {
    return this.bodyFrame(t).feasible;
  }
  /**
   * Start pose rule (deterministic, v5). For each seed hold in ascending height (stable): feet = the
   * seed and its nearest hold; hands = the two holds nearest (excluding the feet) to the point
   * START_HAND_RISE straight above the seed. Each pair is sorted by height (stable). Try the 4
   * left/right swap variants (none, swap hands, swap feet, swap both) and take the first pose that is
   * feasible AND has at least one valid move. Throws InfeasibleStartError if nothing works.
   */
  reset() {
    const t = this.holds.map((n) => n.position[1]), e = Yi(t);
    for (const n of e) {
      const s = this.holds.map((p, f) => f === n ? 1 / 0 : Ls(p.position, this.holds[n].position)), r = Yi(s)[0], o = this.holds[n].position, a = [o[0], o[1] + B_, o[2]], c = this.holds.map((p, f) => f === n || f === r ? 1 / 0 : Ls(p.position, a)), l = Yi(c).slice(0, 2), h = [n, r].sort((p, f) => t[p] - t[f]), u = [...l].sort((p, f) => t[p] - t[f]);
      for (const [p, f] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const _ = p ? [u[1], u[0]] : u, v = f ? [h[1], h[0]] : h, m = [..._, ...v];
        if (this.poseFeasible(m) && this.movesFor(m).mask.some(Boolean)) {
          this.attached = m, this.visited = /* @__PURE__ */ new Set([m.join(",")]), this.steps = 0, this.energy = 1;
          return;
        }
      }
    }
    throw new xl();
  }
  com(t = this.attached) {
    return this.bodyFrame(t).com;
  }
  /** Candidate slots and the distance of every hold to `com`. Slots hold -1 when empty (sentinel). */
  candD(t, e, n) {
    const s = this.holds.map((f) => Ls(f.position, t)), r = s.slice();
    for (const f of n) f >= 0 && (r[f] = 1 / 0);
    const o = Yi(r).slice(0, fc).map((f) => Number.isFinite(r[f]) ? f : -1), a = new Set(o.filter((f) => f >= 0));
    for (const f of n) f >= 0 && a.add(f);
    const c = [];
    for (let f = 0; f < s.length; f++) s[f] <= Rt.dyno_reach_com && !a.has(f) && c.push(f);
    c.sort((f, _) => this.holds[_].position[1] - this.holds[f].position[1] || f - _);
    const l = c.slice(0, pc);
    for (; l.length < pc; ) l.push(-1);
    for (const f of l) f >= 0 && a.add(f);
    const h = [t[0] - e[0] * Ir, t[1] - e[1] * Ir, t[2] - e[2] * Ir], u = this.holds.map((f, _) => a.has(_) ? 1 / 0 : Ls(f.position, h)), p = Yi(u).slice(0, O_).map((f) => Number.isFinite(u[f]) ? f : -1);
    return { cand: [...o, ...l, ...p], d: s };
  }
  /** K candidate slots: near | highest within dyno_reach_com | foot zone. Empty slot = -1. */
  candidates(t, e = this.attached) {
    return this.candD(t, this.bodyFrame(e).up, e).cand;
  }
  /**
   * For pose `att`: mask (allowed moves), kind (0 none, 1 static, 2 dyno), dist (anchor-to-target
   * distance of each allowed move), cand (K slots, -1 empty), diff (difficulty D in [0, 1] for every
   * limb/slot with a candidate; 1 for dyno-range moves).
   */
  movesFor(t) {
    const e = t.join(",");
    if (this.maskCache && this.maskCache.key === e) return this.maskCache.moves;
    const n = this.bodyFrame(t), { cand: s } = this.candD(n.com, n.up, t), r = new Array(Pn).fill(!1), o = new Array(Pn).fill(0), a = new Array(Pn).fill(0), c = new Array(Pn).fill(0);
    s.forEach((h, u) => {
      if (h < 0) return;
      const p = this.holds[h].position, f = Math.max(0, -this.holds[h].normal[1]);
      for (let _ = 0; _ < Zi; _++) {
        const v = n.anchors[_], m = p[0] - v[0], d = p[1] - v[1], E = p[2] - v[2], S = Math.sqrt(m * m + d * d + E * E);
        let g;
        if (S <= ts[_] + Rt.feas_eps ? g = 1 : g = _ < 2 && S <= Rt.dyno_reach_factor * ts[_] ? 2 : 0, g === 2) c[_ * le + u] = 1;
        else {
          const T = S / ts[_], w = Rt.diff_w_reach * (T * T) + Rt.diff_w_hold * (1 - this.holds[h].quality) + Rt.diff_w_steep * f;
          c[_ * le + u] = Math.min(1, Math.max(0, w));
        }
        if (g === 0) continue;
        const R = [...t];
        R[_] = h, this.poseFeasible(R) && (r[_ * le + u] = !0, o[_ * le + u] = g, a[_ * le + u] = S);
      }
    });
    const l = { mask: r, kind: o, dist: a, cand: s, diff: c };
    return this.maskCache = { key: e, moves: l }, l;
  }
  /** 'move' (static), 'dyno' or null (not allowed) for an action in the current pose. */
  moveKind(t) {
    const e = this.movesFor(this.attached).kind[t];
    return e === 1 ? "move" : e === 2 ? "dyno" : null;
  }
  /**
   * Per-limb: action = limb * K + slot is valid iff the slot holds a candidate, the move is static or a
   * (hand) dyno and the pose after the move is feasible.
   * Moves back to a pose already visited this episode are masked out unless every feasible move is a revisit,
   * so neither the policy (no memory) nor the heuristic can ping-pong. step() still accepts any feasible move.
   */
  validMask() {
    const { mask: t, cand: e } = this.movesFor(this.attached), n = t.slice(), s = n.map((r, o) => {
      if (!r) return !1;
      const a = [...this.attached];
      return a[Math.floor(o / le)] = e[o % le], !this.visited.has(a.join(","));
    });
    return s.some(Boolean) ? s : n;
  }
  /**
   * Layout (OBS_DIM = 15 + 13K): [0:12] limb holds rel. to COM / REACH; [12:12+3K] candidate rel. pos / REACH;
   * K qualities; 3K normals; K LH-dyno flags; K RH-dyno flags; 4K move difficulties D (limb * K + slot);
   * E; steps / MAX_STEPS; COM height fraction. Empty (-1) slots are all zeros.
   */
  observation() {
    const t = this.com(), { kind: e, cand: n, diff: s } = this.movesFor(this.attached), r = new Float32Array(Xs);
    return this.attached.forEach((o, a) => {
      if (!(o < 0))
        for (let c = 0; c < 3; c++) r[a * 3 + c] = (this.holds[o].position[c] - t[c]) / qs;
    }), n.forEach((o, a) => {
      if (!(o < 0)) {
        for (let c = 0; c < 3; c++)
          r[12 + a * 3 + c] = (this.holds[o].position[c] - t[c]) / qs, r[12 + 4 * le + a * 3 + c] = this.holds[o].normal[c];
        r[12 + 3 * le + a] = this.holds[o].quality, r[12 + 7 * le + a] = e[a] === 2 ? 1 : 0, r[12 + 8 * le + a] = e[le + a] === 2 ? 1 : 0;
        for (let c = 0; c < Zi; c++) r[12 + 9 * le + c * le + a] = s[c * le + a];
      }
    }), r[12 + 13 * le] = this.energy, r[13 + 13 * le] = this.steps / mc, r[Xs - 1] = (t[1] - this.baseY) / Math.max(this.topY - this.baseY, 1e-6), r;
  }
  step(t) {
    this.steps += 1;
    const e = this.steps >= mc, { mask: n, kind: s, cand: r, diff: o } = this.movesFor(this.attached);
    if (!Number.isInteger(t) || t < 0 || t >= Pn || !n[t])
      return { reward: Rt.invalid_penalty, terminated: !1, truncated: e, event: "invalid" };
    const a = Math.floor(t / le), c = t % le, l = r[c], h = s[t] === 2, u = this.com(), p = this.attached.filter((y, x) => x !== a && y >= 0), f = p.length ? Math.min(...p.map((y) => this.holds[y].quality)) : 0, _ = o[t], v = 1 - this.energy, m = this.fallK;
    let d = m.scale * Math.pow(1 - f, Rt.fall_exp);
    if (d = d + m.diff * _ * (1 + Rt.fatigue_gain * v), d = d + m.fatigue * (v * v), d = d + (p.length < 3 ? Rt.fall_unstable : 0), this.rng() < d) return { reward: Rt.fall_penalty, terminated: !0, truncated: !1, event: "fall" };
    if (h) {
      const y = this.holds[l].quality, x = this.fallK.dynoBase + this.fallK.dynoPoor * ((1 - y) * (1 - y));
      if (this.rng() < x) return { reward: Rt.fall_penalty, terminated: !0, truncated: !1, event: "dyno_fail" };
    }
    const E = h ? Rt.energy_dyno_base + Rt.energy_dyno_diff * _ : Rt.energy_move_base + Rt.energy_move_diff * _, S = this.energy - E;
    if (S <= 0)
      return this.energy = 0, { reward: Rt.fall_penalty, terminated: !0, truncated: !1, event: "pumped" };
    const g = u[1];
    this.attached[a] = l, this.visited.add(this.attached.join(","));
    const R = this.attached, T = (this.holds[R[0]].quality + this.holds[R[1]].quality + this.holds[R[2]].quality + this.holds[R[3]].quality) / 4;
    this.energy = Math.min(1, Math.max(0, S + Rt.energy_regen * T));
    const w = this.com()[1], C = Rt.height_reward * (w - g);
    return w >= this.topY - Rt.topout_margin ? { reward: C + Rt.topout_bonus, terminated: !0, truncated: !1, event: "topout" } : this.movesFor(this.attached).mask.some(Boolean) ? { reward: C, terminated: !1, truncated: e, event: h ? "dyno" : "move" } : { reward: Rt.fall_penalty, terminated: !0, truncated: !1, event: "stuck" };
  }
  /**
   * Greedy baseline over valid moves; also the fallback policy until a trained ONNX model exists.
   * Greedy over validMask(), which already excludes revisits when it can.
   * Only call while validMask() has a true entry (stuck ends the episode).
   */
  heuristicAction() {
    const t = this.movesFor(this.attached).cand, e = this.validMask();
    let n = -1 / 0, s = 0;
    for (let r = 0; r < Zi; r++) {
      const o = this.holds[this.attached[r]].position[1];
      t.forEach((a, c) => {
        if (a < 0 || !e[r * le + c]) return;
        const l = this.holds[a].position[1] - o + 0.3 * this.holds[a].quality;
        l > n + 1e-9 && (n = l, s = r * le + c);
      });
    }
    return s;
  }
}
function gc(i, t) {
  const e = atob(i);
  if (e.length !== t * 4) throw new Error(`expected ${t} floats, got ${e.length / 4}`);
  const n = new Uint8Array(e.length);
  for (let s = 0; s < e.length; s++) n[s] = e.charCodeAt(s);
  return new Float32Array(n.buffer);
}
class q_ {
  constructor(t) {
    Y(this, "layers");
    if (t.format !== "mlp-v1") throw new Error(`unknown weights format ${t.format}`);
    this.layers = t.layers.map((e) => ({
      inN: e.in,
      outN: e.out,
      tanh: e.act === "tanh",
      w: gc(e.w, e.in * e.out),
      b: gc(e.b, e.out)
    }));
    for (let e = 1; e < this.layers.length; e++)
      if (this.layers[e].inN !== this.layers[e - 1].outN) throw new Error("layer sizes do not chain");
  }
  /** logits = W_n(...tanh(W_1 x + b_1)...) + b_n */
  forward(t) {
    let e = t;
    for (const n of this.layers) {
      const s = new Float32Array(n.outN);
      for (let r = 0; r < n.outN; r++) {
        let o = n.b[r];
        const a = r * n.inN;
        for (let c = 0; c < n.inN; c++) o += n.w[a + c] * e[c];
        s[r] = n.tanh ? Math.tanh(o) : o;
      }
      e = s;
    }
    return e;
  }
}
function Y_(i) {
  if (!i.heldout) return null;
  const t = (n) => `${Math.round(n.success_rate * 100)}%`, e = i.baseline_heldout ? ` vs heuristic ${t(i.baseline_heldout)}` : "";
  return `Held-out boulders: tops out ${t(i.heldout)}${e} (${i.heldout.episodes} climbs)`;
}
function j_(i) {
  return i ? i.spec_version !== Rt.version ? `model spec v${i.spec_version}, sim spec v${Rt.version}` : i.obs_dim !== Xs || i.n_actions !== Pn ? "obs/action shape mismatch" : null : "missing climber.meta.json";
}
class Ml {
  constructor() {
    Y(this, "name", "heuristic baseline");
  }
  async act(t) {
    return t.heuristicAction();
  }
}
function Sl(i, t) {
  let e = -1 / 0, n = 0;
  for (let s = 0; s < Pn; s++)
    t[s] && i[s] > e && (e = i[s], n = s);
  return n;
}
class yl {
  constructor(t, e) {
    Y(this, "name", "trained policy");
    this.mlp = t, this.meta = e;
  }
  async act(t) {
    return Sl(this.mlp.forward(t.observation()), t.validMask());
  }
}
async function K_() {
  {
    const i = await import(
      /* @vite-ignore */
      `${vc}ort.wasm.min.mjs`
    );
    return i.env.wasm.wasmPaths = vc, i.env.wasm.numThreads = 1, i;
  }
}
const vc = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/";
class El {
  constructor(t, e, n) {
    Y(this, "name", "trained policy (ONNX)");
    this.ort = t, this.session = e, this.meta = n;
  }
  async act(t) {
    const e = t.observation(), n = await this.session.run({ obs: new this.ort.Tensor("float32", e, [1, e.length]) });
    return Sl(n.logits.data, t.validMask());
  }
}
function Fr(i) {
  return i instanceof yl || i instanceof El;
}
async function $_(i) {
  try {
    const t = await fetch(i.replace(/\.onnx$/, ".meta.json")), e = t.ok ? await t.json() : null, n = j_(e);
    if (n)
      return console.warn(`[boulder-climber] ignoring ${i}: ${n}`), null;
    const s = await fetch(i.replace(/\.onnx$/, ".weights.json")).catch(() => null);
    if (s != null && s.ok) {
      const o = await s.json();
      if (o.spec_version === e.spec_version && o.obs_dim === Xs && o.n_actions === Pn)
        return new yl(new q_(o), e);
      console.warn("[boulder-climber] climber.weights.json does not match the meta; using ONNX");
    }
    const r = await K_();
    return new El(r, await r.InferenceSession.create(i), e);
  } catch {
    return null;
  }
}
async function Z_(i) {
  if (i) {
    const t = await $_(i);
    if (t) return t;
  }
  return new Ml();
}
function J_(i, t) {
  const e = i.candidates(i.com()), n = i.validMask(), s = /* @__PURE__ */ new Set();
  for (let o = 0; o < n.length; o++) {
    const a = e[o % le];
    n[o] && a >= 0 && s.add(a);
  }
  const r = n[t] && e[t % le] >= 0 ? e[t % le] : -1;
  return { holds: [...s], chosen: r };
}
const xc = { type: "change" }, Yo = { type: "start" }, bl = { type: "end" }, Is = new Ho(), Mc = new Rn(), Q_ = Math.cos(70 * Mh.DEG2RAD), _e = new L(), Ie = 2 * Math.PI, te = {
  NONE: -1,
  ROTATE: 0,
  DOLLY: 1,
  PAN: 2,
  TOUCH_ROTATE: 3,
  TOUCH_PAN: 4,
  TOUCH_DOLLY_PAN: 5,
  TOUCH_DOLLY_ROTATE: 6
}, Or = 1e-6;
class tg extends Wm {
  constructor(t, e = null) {
    super(t, e), this.state = te.NONE, this.enabled = !0, this.target = new L(), this.cursor = new L(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = !1, this.dampingFactor = 0.05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: Si.ROTATE, MIDDLE: Si.DOLLY, RIGHT: Si.PAN }, this.touches = { ONE: xi.ROTATE, TWO: xi.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._domElementKeyEvents = null, this._lastPosition = new L(), this._lastQuaternion = new Kn(), this._lastTargetPosition = new L(), this._quat = new Kn().setFromUnitVectors(t.up, new L(0, 1, 0)), this._quatInverse = this._quat.clone().invert(), this._spherical = new hc(), this._sphericalDelta = new hc(), this._scale = 1, this._panOffset = new L(), this._rotateStart = new It(), this._rotateEnd = new It(), this._rotateDelta = new It(), this._panStart = new It(), this._panEnd = new It(), this._panDelta = new It(), this._dollyStart = new It(), this._dollyEnd = new It(), this._dollyDelta = new It(), this._dollyDirection = new L(), this._mouse = new It(), this._performCursorZoom = !1, this._pointers = [], this._pointerPositions = {}, this._controlActive = !1, this._onPointerMove = ng.bind(this), this._onPointerDown = eg.bind(this), this._onPointerUp = ig.bind(this), this._onContextMenu = hg.bind(this), this._onMouseWheel = og.bind(this), this._onKeyDown = ag.bind(this), this._onTouchStart = cg.bind(this), this._onTouchMove = lg.bind(this), this._onMouseDown = sg.bind(this), this._onMouseMove = rg.bind(this), this._interceptControlDown = ug.bind(this), this._interceptControlUp = dg.bind(this), this.domElement !== null && this.connect(), this.update();
  }
  connect() {
    this.domElement.addEventListener("pointerdown", this._onPointerDown), this.domElement.addEventListener("pointercancel", this._onPointerUp), this.domElement.addEventListener("contextmenu", this._onContextMenu), this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: !1 }), this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, { passive: !0, capture: !0 }), this.domElement.style.touchAction = "none";
  }
  disconnect() {
    this.domElement.removeEventListener("pointerdown", this._onPointerDown), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.domElement.removeEventListener("pointercancel", this._onPointerUp), this.domElement.removeEventListener("wheel", this._onMouseWheel), this.domElement.removeEventListener("contextmenu", this._onContextMenu), this.stopListenToKeyEvents(), this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, { capture: !0 }), this.domElement.style.touchAction = "auto";
  }
  dispose() {
    this.disconnect();
  }
  getPolarAngle() {
    return this._spherical.phi;
  }
  getAzimuthalAngle() {
    return this._spherical.theta;
  }
  getDistance() {
    return this.object.position.distanceTo(this.target);
  }
  listenToKeyEvents(t) {
    t.addEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = t;
  }
  stopListenToKeyEvents() {
    this._domElementKeyEvents !== null && (this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown), this._domElementKeyEvents = null);
  }
  saveState() {
    this.target0.copy(this.target), this.position0.copy(this.object.position), this.zoom0 = this.object.zoom;
  }
  reset() {
    this.target.copy(this.target0), this.object.position.copy(this.position0), this.object.zoom = this.zoom0, this.object.updateProjectionMatrix(), this.dispatchEvent(xc), this.update(), this.state = te.NONE;
  }
  update(t = null) {
    const e = this.object.position;
    _e.copy(e).sub(this.target), _e.applyQuaternion(this._quat), this._spherical.setFromVector3(_e), this.autoRotate && this.state === te.NONE && this._rotateLeft(this._getAutoRotationAngle(t)), this.enableDamping ? (this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor, this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor) : (this._spherical.theta += this._sphericalDelta.theta, this._spherical.phi += this._sphericalDelta.phi);
    let n = this.minAzimuthAngle, s = this.maxAzimuthAngle;
    isFinite(n) && isFinite(s) && (n < -Math.PI ? n += Ie : n > Math.PI && (n -= Ie), s < -Math.PI ? s += Ie : s > Math.PI && (s -= Ie), n <= s ? this._spherical.theta = Math.max(n, Math.min(s, this._spherical.theta)) : this._spherical.theta = this._spherical.theta > (n + s) / 2 ? Math.max(n, this._spherical.theta) : Math.min(s, this._spherical.theta)), this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi)), this._spherical.makeSafe(), this.enableDamping === !0 ? this.target.addScaledVector(this._panOffset, this.dampingFactor) : this.target.add(this._panOffset), this.target.sub(this.cursor), this.target.clampLength(this.minTargetRadius, this.maxTargetRadius), this.target.add(this.cursor);
    let r = !1;
    if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera)
      this._spherical.radius = this._clampDistance(this._spherical.radius);
    else {
      const o = this._spherical.radius;
      this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale), r = o != this._spherical.radius;
    }
    if (_e.setFromSpherical(this._spherical), _e.applyQuaternion(this._quatInverse), e.copy(this.target).add(_e), this.object.lookAt(this.target), this.enableDamping === !0 ? (this._sphericalDelta.theta *= 1 - this.dampingFactor, this._sphericalDelta.phi *= 1 - this.dampingFactor, this._panOffset.multiplyScalar(1 - this.dampingFactor)) : (this._sphericalDelta.set(0, 0, 0), this._panOffset.set(0, 0, 0)), this.zoomToCursor && this._performCursorZoom) {
      let o = null;
      if (this.object.isPerspectiveCamera) {
        const a = _e.length();
        o = this._clampDistance(a * this._scale);
        const c = a - o;
        this.object.position.addScaledVector(this._dollyDirection, c), this.object.updateMatrixWorld(), r = !!c;
      } else if (this.object.isOrthographicCamera) {
        const a = new L(this._mouse.x, this._mouse.y, 0);
        a.unproject(this.object);
        const c = this.object.zoom;
        this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), this.object.updateProjectionMatrix(), r = c !== this.object.zoom;
        const l = new L(this._mouse.x, this._mouse.y, 0);
        l.unproject(this.object), this.object.position.sub(l).add(a), this.object.updateMatrixWorld(), o = _e.length();
      } else
        console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), this.zoomToCursor = !1;
      o !== null && (this.screenSpacePanning ? this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position) : (Is.origin.copy(this.object.position), Is.direction.set(0, 0, -1).transformDirection(this.object.matrix), Math.abs(this.object.up.dot(Is.direction)) < Q_ ? this.object.lookAt(this.target) : (Mc.setFromNormalAndCoplanarPoint(this.object.up, this.target), Is.intersectPlane(Mc, this.target))));
    } else if (this.object.isOrthographicCamera) {
      const o = this.object.zoom;
      this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale)), o !== this.object.zoom && (this.object.updateProjectionMatrix(), r = !0);
    }
    return this._scale = 1, this._performCursorZoom = !1, r || this._lastPosition.distanceToSquared(this.object.position) > Or || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > Or || this._lastTargetPosition.distanceToSquared(this.target) > Or ? (this.dispatchEvent(xc), this._lastPosition.copy(this.object.position), this._lastQuaternion.copy(this.object.quaternion), this._lastTargetPosition.copy(this.target), !0) : !1;
  }
  _getAutoRotationAngle(t) {
    return t !== null ? Ie / 60 * this.autoRotateSpeed * t : Ie / 60 / 60 * this.autoRotateSpeed;
  }
  _getZoomScale(t) {
    const e = Math.abs(t * 0.01);
    return Math.pow(0.95, this.zoomSpeed * e);
  }
  _rotateLeft(t) {
    this._sphericalDelta.theta -= t;
  }
  _rotateUp(t) {
    this._sphericalDelta.phi -= t;
  }
  _panLeft(t, e) {
    _e.setFromMatrixColumn(e, 0), _e.multiplyScalar(-t), this._panOffset.add(_e);
  }
  _panUp(t, e) {
    this.screenSpacePanning === !0 ? _e.setFromMatrixColumn(e, 1) : (_e.setFromMatrixColumn(e, 0), _e.crossVectors(this.object.up, _e)), _e.multiplyScalar(t), this._panOffset.add(_e);
  }
  // deltaX and deltaY are in pixels; right and down are positive
  _pan(t, e) {
    const n = this.domElement;
    if (this.object.isPerspectiveCamera) {
      const s = this.object.position;
      _e.copy(s).sub(this.target);
      let r = _e.length();
      r *= Math.tan(this.object.fov / 2 * Math.PI / 180), this._panLeft(2 * t * r / n.clientHeight, this.object.matrix), this._panUp(2 * e * r / n.clientHeight, this.object.matrix);
    } else this.object.isOrthographicCamera ? (this._panLeft(t * (this.object.right - this.object.left) / this.object.zoom / n.clientWidth, this.object.matrix), this._panUp(e * (this.object.top - this.object.bottom) / this.object.zoom / n.clientHeight, this.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), this.enablePan = !1);
  }
  _dollyOut(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale /= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _dollyIn(t) {
    this.object.isPerspectiveCamera || this.object.isOrthographicCamera ? this._scale *= t : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), this.enableZoom = !1);
  }
  _updateZoomParameters(t, e) {
    if (!this.zoomToCursor)
      return;
    this._performCursorZoom = !0;
    const n = this.domElement.getBoundingClientRect(), s = t - n.left, r = e - n.top, o = n.width, a = n.height;
    this._mouse.x = s / o * 2 - 1, this._mouse.y = -(r / a) * 2 + 1, this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
  }
  _clampDistance(t) {
    return Math.max(this.minDistance, Math.min(this.maxDistance, t));
  }
  //
  // event callbacks - update the object state
  //
  _handleMouseDownRotate(t) {
    this._rotateStart.set(t.clientX, t.clientY);
  }
  _handleMouseDownDolly(t) {
    this._updateZoomParameters(t.clientX, t.clientX), this._dollyStart.set(t.clientX, t.clientY);
  }
  _handleMouseDownPan(t) {
    this._panStart.set(t.clientX, t.clientY);
  }
  _handleMouseMoveRotate(t) {
    this._rotateEnd.set(t.clientX, t.clientY), this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const e = this.domElement;
    this._rotateLeft(Ie * this._rotateDelta.x / e.clientHeight), this._rotateUp(Ie * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd), this.update();
  }
  _handleMouseMoveDolly(t) {
    this._dollyEnd.set(t.clientX, t.clientY), this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart), this._dollyDelta.y > 0 ? this._dollyOut(this._getZoomScale(this._dollyDelta.y)) : this._dollyDelta.y < 0 && this._dollyIn(this._getZoomScale(this._dollyDelta.y)), this._dollyStart.copy(this._dollyEnd), this.update();
  }
  _handleMouseMovePan(t) {
    this._panEnd.set(t.clientX, t.clientY), this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd), this.update();
  }
  _handleMouseWheel(t) {
    this._updateZoomParameters(t.clientX, t.clientY), t.deltaY < 0 ? this._dollyIn(this._getZoomScale(t.deltaY)) : t.deltaY > 0 && this._dollyOut(this._getZoomScale(t.deltaY)), this.update();
  }
  _handleKeyDown(t) {
    let e = !1;
    switch (t.code) {
      case this.keys.UP:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateUp(Ie * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, this.keyPanSpeed), e = !0;
        break;
      case this.keys.BOTTOM:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateUp(-Ie * this.rotateSpeed / this.domElement.clientHeight) : this._pan(0, -this.keyPanSpeed), e = !0;
        break;
      case this.keys.LEFT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateLeft(Ie * this.rotateSpeed / this.domElement.clientHeight) : this._pan(this.keyPanSpeed, 0), e = !0;
        break;
      case this.keys.RIGHT:
        t.ctrlKey || t.metaKey || t.shiftKey ? this._rotateLeft(-Ie * this.rotateSpeed / this.domElement.clientHeight) : this._pan(-this.keyPanSpeed, 0), e = !0;
        break;
    }
    e && (t.preventDefault(), this.update());
  }
  _handleTouchStartRotate(t) {
    if (this._pointers.length === 1)
      this._rotateStart.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), s = 0.5 * (t.pageY + e.y);
      this._rotateStart.set(n, s);
    }
  }
  _handleTouchStartPan(t) {
    if (this._pointers.length === 1)
      this._panStart.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), s = 0.5 * (t.pageY + e.y);
      this._panStart.set(n, s);
    }
  }
  _handleTouchStartDolly(t) {
    const e = this._getSecondPointerPosition(t), n = t.pageX - e.x, s = t.pageY - e.y, r = Math.sqrt(n * n + s * s);
    this._dollyStart.set(0, r);
  }
  _handleTouchStartDollyPan(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enablePan && this._handleTouchStartPan(t);
  }
  _handleTouchStartDollyRotate(t) {
    this.enableZoom && this._handleTouchStartDolly(t), this.enableRotate && this._handleTouchStartRotate(t);
  }
  _handleTouchMoveRotate(t) {
    if (this._pointers.length == 1)
      this._rotateEnd.set(t.pageX, t.pageY);
    else {
      const n = this._getSecondPointerPosition(t), s = 0.5 * (t.pageX + n.x), r = 0.5 * (t.pageY + n.y);
      this._rotateEnd.set(s, r);
    }
    this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
    const e = this.domElement;
    this._rotateLeft(Ie * this._rotateDelta.x / e.clientHeight), this._rotateUp(Ie * this._rotateDelta.y / e.clientHeight), this._rotateStart.copy(this._rotateEnd);
  }
  _handleTouchMovePan(t) {
    if (this._pointers.length === 1)
      this._panEnd.set(t.pageX, t.pageY);
    else {
      const e = this._getSecondPointerPosition(t), n = 0.5 * (t.pageX + e.x), s = 0.5 * (t.pageY + e.y);
      this._panEnd.set(n, s);
    }
    this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed), this._pan(this._panDelta.x, this._panDelta.y), this._panStart.copy(this._panEnd);
  }
  _handleTouchMoveDolly(t) {
    const e = this._getSecondPointerPosition(t), n = t.pageX - e.x, s = t.pageY - e.y, r = Math.sqrt(n * n + s * s);
    this._dollyEnd.set(0, r), this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed)), this._dollyOut(this._dollyDelta.y), this._dollyStart.copy(this._dollyEnd);
    const o = (t.pageX + e.x) * 0.5, a = (t.pageY + e.y) * 0.5;
    this._updateZoomParameters(o, a);
  }
  _handleTouchMoveDollyPan(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enablePan && this._handleTouchMovePan(t);
  }
  _handleTouchMoveDollyRotate(t) {
    this.enableZoom && this._handleTouchMoveDolly(t), this.enableRotate && this._handleTouchMoveRotate(t);
  }
  // pointers
  _addPointer(t) {
    this._pointers.push(t.pointerId);
  }
  _removePointer(t) {
    delete this._pointerPositions[t.pointerId];
    for (let e = 0; e < this._pointers.length; e++)
      if (this._pointers[e] == t.pointerId) {
        this._pointers.splice(e, 1);
        return;
      }
  }
  _isTrackingPointer(t) {
    for (let e = 0; e < this._pointers.length; e++)
      if (this._pointers[e] == t.pointerId) return !0;
    return !1;
  }
  _trackPointer(t) {
    let e = this._pointerPositions[t.pointerId];
    e === void 0 && (e = new It(), this._pointerPositions[t.pointerId] = e), e.set(t.pageX, t.pageY);
  }
  _getSecondPointerPosition(t) {
    const e = t.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
    return this._pointerPositions[e];
  }
  //
  _customWheelEvent(t) {
    const e = t.deltaMode, n = {
      clientX: t.clientX,
      clientY: t.clientY,
      deltaY: t.deltaY
    };
    switch (e) {
      case 1:
        n.deltaY *= 16;
        break;
      case 2:
        n.deltaY *= 100;
        break;
    }
    return t.ctrlKey && !this._controlActive && (n.deltaY *= 10), n;
  }
}
function eg(i) {
  this.enabled !== !1 && (this._pointers.length === 0 && (this.domElement.setPointerCapture(i.pointerId), this.domElement.addEventListener("pointermove", this._onPointerMove), this.domElement.addEventListener("pointerup", this._onPointerUp)), !this._isTrackingPointer(i) && (this._addPointer(i), i.pointerType === "touch" ? this._onTouchStart(i) : this._onMouseDown(i)));
}
function ng(i) {
  this.enabled !== !1 && (i.pointerType === "touch" ? this._onTouchMove(i) : this._onMouseMove(i));
}
function ig(i) {
  switch (this._removePointer(i), this._pointers.length) {
    case 0:
      this.domElement.releasePointerCapture(i.pointerId), this.domElement.removeEventListener("pointermove", this._onPointerMove), this.domElement.removeEventListener("pointerup", this._onPointerUp), this.dispatchEvent(bl), this.state = te.NONE;
      break;
    case 1:
      const t = this._pointers[0], e = this._pointerPositions[t];
      this._onTouchStart({ pointerId: t, pageX: e.x, pageY: e.y });
      break;
  }
}
function sg(i) {
  let t;
  switch (i.button) {
    case 0:
      t = this.mouseButtons.LEFT;
      break;
    case 1:
      t = this.mouseButtons.MIDDLE;
      break;
    case 2:
      t = this.mouseButtons.RIGHT;
      break;
    default:
      t = -1;
  }
  switch (t) {
    case Si.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseDownDolly(i), this.state = te.DOLLY;
      break;
    case Si.ROTATE:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = te.PAN;
      } else {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = te.ROTATE;
      }
      break;
    case Si.PAN:
      if (i.ctrlKey || i.metaKey || i.shiftKey) {
        if (this.enableRotate === !1) return;
        this._handleMouseDownRotate(i), this.state = te.ROTATE;
      } else {
        if (this.enablePan === !1) return;
        this._handleMouseDownPan(i), this.state = te.PAN;
      }
      break;
    default:
      this.state = te.NONE;
  }
  this.state !== te.NONE && this.dispatchEvent(Yo);
}
function rg(i) {
  switch (this.state) {
    case te.ROTATE:
      if (this.enableRotate === !1) return;
      this._handleMouseMoveRotate(i);
      break;
    case te.DOLLY:
      if (this.enableZoom === !1) return;
      this._handleMouseMoveDolly(i);
      break;
    case te.PAN:
      if (this.enablePan === !1) return;
      this._handleMouseMovePan(i);
      break;
  }
}
function og(i) {
  this.enabled === !1 || this.enableZoom === !1 || this.state !== te.NONE || (i.preventDefault(), this.dispatchEvent(Yo), this._handleMouseWheel(this._customWheelEvent(i)), this.dispatchEvent(bl));
}
function ag(i) {
  this.enabled === !1 || this.enablePan === !1 || this._handleKeyDown(i);
}
function cg(i) {
  switch (this._trackPointer(i), this._pointers.length) {
    case 1:
      switch (this.touches.ONE) {
        case xi.ROTATE:
          if (this.enableRotate === !1) return;
          this._handleTouchStartRotate(i), this.state = te.TOUCH_ROTATE;
          break;
        case xi.PAN:
          if (this.enablePan === !1) return;
          this._handleTouchStartPan(i), this.state = te.TOUCH_PAN;
          break;
        default:
          this.state = te.NONE;
      }
      break;
    case 2:
      switch (this.touches.TWO) {
        case xi.DOLLY_PAN:
          if (this.enableZoom === !1 && this.enablePan === !1) return;
          this._handleTouchStartDollyPan(i), this.state = te.TOUCH_DOLLY_PAN;
          break;
        case xi.DOLLY_ROTATE:
          if (this.enableZoom === !1 && this.enableRotate === !1) return;
          this._handleTouchStartDollyRotate(i), this.state = te.TOUCH_DOLLY_ROTATE;
          break;
        default:
          this.state = te.NONE;
      }
      break;
    default:
      this.state = te.NONE;
  }
  this.state !== te.NONE && this.dispatchEvent(Yo);
}
function lg(i) {
  switch (this._trackPointer(i), this.state) {
    case te.TOUCH_ROTATE:
      if (this.enableRotate === !1) return;
      this._handleTouchMoveRotate(i), this.update();
      break;
    case te.TOUCH_PAN:
      if (this.enablePan === !1) return;
      this._handleTouchMovePan(i), this.update();
      break;
    case te.TOUCH_DOLLY_PAN:
      if (this.enableZoom === !1 && this.enablePan === !1) return;
      this._handleTouchMoveDollyPan(i), this.update();
      break;
    case te.TOUCH_DOLLY_ROTATE:
      if (this.enableZoom === !1 && this.enableRotate === !1) return;
      this._handleTouchMoveDollyRotate(i), this.update();
      break;
    default:
      this.state = te.NONE;
  }
}
function hg(i) {
  this.enabled !== !1 && i.preventDefault();
}
function ug(i) {
  i.key === "Control" && (this._controlActive = !0, this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
function dg(i) {
  i.key === "Control" && (this._controlActive = !1, this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, { passive: !0, capture: !0 }));
}
const Ft = {
  headRadius: Vt.head_radius,
  neckToHead: Vt.neck_to_head,
  comToNeck: Vt.shoulder_up,
  torsoLength: Vt.shoulder_up + Vt.hip_down,
  torsoRadius: Vt.torso_radius,
  shoulderHalf: Vt.shoulder_half,
  hipDown: Vt.hip_down,
  hipHalf: Vt.hip_half,
  upperArm: Vt.upper_arm,
  forearm: Vt.forearm,
  thigh: Vt.thigh,
  shin: Vt.shin,
  armRadius: Vt.arm_radius,
  legRadius: Vt.leg_radius,
  minBendDeg: Vt.bend_min_deg,
  maxBendDeg: Vt.bend_max_deg
}, fg = (i = qs) => i * Vt.h_per_reach, Ct = {
  COM: 0,
  NECK: 1,
  HEAD: 2,
  PELVIS: 3,
  L_SHOULDER: 4,
  R_SHOULDER: 5,
  L_ELBOW: 6,
  R_ELBOW: 7,
  L_HAND: 8,
  R_HAND: 9,
  L_HIP: 10,
  R_HIP: 11,
  L_KNEE: 12,
  R_KNEE: 13,
  L_FOOT: 14,
  R_FOOT: 15
}, Sc = 16, Ii = [
  { from: Ct.PELVIS, to: Ct.NECK, length: Ft.torsoLength, radius: Ft.torsoRadius, part: "torso" },
  // 0
  { from: Ct.NECK, to: Ct.HEAD, length: Ft.neckToHead, radius: Ft.headRadius, part: "head" },
  // 1
  { from: Ct.L_SHOULDER, to: Ct.R_SHOULDER, length: 2 * Ft.shoulderHalf, radius: Ft.armRadius, part: "girdle" },
  // 2
  { from: Ct.L_HIP, to: Ct.R_HIP, length: 2 * Ft.hipHalf, radius: Ft.legRadius, part: "girdle" },
  // 3
  { from: Ct.L_SHOULDER, to: Ct.L_ELBOW, length: Ft.upperArm, radius: Ft.armRadius, part: "arm" },
  // 4
  { from: Ct.L_ELBOW, to: Ct.L_HAND, length: Ft.forearm, radius: Ft.armRadius, part: "arm" },
  // 5
  { from: Ct.R_SHOULDER, to: Ct.R_ELBOW, length: Ft.upperArm, radius: Ft.armRadius, part: "arm" },
  // 6
  { from: Ct.R_ELBOW, to: Ct.R_HAND, length: Ft.forearm, radius: Ft.armRadius, part: "arm" },
  // 7
  { from: Ct.L_HIP, to: Ct.L_KNEE, length: Ft.thigh, radius: Ft.legRadius, part: "leg" },
  // 8
  { from: Ct.L_KNEE, to: Ct.L_FOOT, length: Ft.shin, radius: Ft.legRadius, part: "leg" },
  // 9
  { from: Ct.R_HIP, to: Ct.R_KNEE, length: Ft.thigh, radius: Ft.legRadius, part: "leg" },
  // 10
  { from: Ct.R_KNEE, to: Ct.R_FOOT, length: Ft.shin, radius: Ft.legRadius, part: "leg" }
  // 11
], jo = [
  { root: Ct.L_SHOULDER, mid: Ct.L_ELBOW, end: Ct.L_HAND, upperBone: 4, lowerBone: 5, side: -1, arm: !0 },
  { root: Ct.R_SHOULDER, mid: Ct.R_ELBOW, end: Ct.R_HAND, upperBone: 6, lowerBone: 7, side: 1, arm: !0 },
  { root: Ct.L_HIP, mid: Ct.L_KNEE, end: Ct.L_FOOT, upperBone: 8, lowerBone: 9, side: -1, arm: !1 },
  { root: Ct.R_HIP, mid: Ct.R_KNEE, end: Ct.R_FOOT, upperBone: 10, lowerBone: 11, side: 1, arm: !1 }
], Ae = (i, t) => [i[0] + t[0], i[1] + t[1], i[2] + t[2]], _n = (i, t) => [i[0] - t[0], i[1] - t[1], i[2] - t[2]], he = (i, t) => [i[0] * t, i[1] * t, i[2] * t], ns = (i, t) => i[0] * t[0] + i[1] * t[1] + i[2] * t[2], Ji = (i, t) => [i[1] * t[2] - i[2] * t[1], i[2] * t[0] - i[0] * t[2], i[0] * t[1] - i[1] * t[0]], Ys = (i) => Math.hypot(i[0], i[1], i[2]), ce = (i, t, e) => [i[0] + t[0] * e, i[1] + t[1] * e, i[2] + t[2] * e];
function Ue(i, t = [0, 1, 0]) {
  const e = Ys(i);
  return e > 1e-9 ? [i[0] / e, i[1] / e, i[2] / e] : [...t];
}
function yc(i, t, e) {
  const n = Math.cos(e), s = Math.sin(e);
  return Ae(Ae(he(i, n), he(Ji(t, i), s)), he(t, ns(t, i) * (1 - n)));
}
function pg(i, t, e = Ft.minBendDeg, n = Ft.maxBendDeg) {
  const s = (r) => Math.sqrt(i * i + t * t + 2 * i * t * Math.cos(r * Math.PI / 180));
  return { max: s(e), min: s(n) };
}
function mg(i, t, e, n, s, r) {
  const { max: o, min: a } = pg(e, n), c = _n(t, i), l = Ys(c), h = Ue(c, Ue(he(s, -1), [0, -1, 0])), u = Math.min(o, Math.max(a, l));
  let p = _n(s, he(h, ns(s, h)));
  Ys(p) < 1e-6 && (p = _n(r, he(h, ns(r, h)))), p = Ue(p, [1, 0, 0]);
  const f = Math.min(1, Math.max(-1, (e * e + u * u - n * n) / (2 * e * u))), _ = Math.sqrt(1 - f * f), v = Ae(i, Ae(he(h, e * f), he(p, e * _))), m = ce(i, h, u);
  return { mid: v, end: m, reached: u === l };
}
const _g = 0.22, gg = 2.5, vg = 0.9, xg = 6, Ko = { mantle: 0.7, stand: 1.6 }, Ec = 0.08, Mg = 0.465, Sg = 0.26, yg = 0.06, Eg = 0.1, bc = 0.13, Tc = 0.15, bg = 0.5, Tg = 0.7, Ag = 0.035, Br = 0.5, gi = (i) => {
  const t = Math.min(1, Math.max(0, i));
  return t * t * (3 - 2 * t);
}, vi = (i, t, e) => [i[0] + (t[0] - i[0]) * e, i[1] + (t[1] - i[1]) * e, i[2] + (t[2] - i[2]) * e], tn = [0, 1, 0];
class wg {
  constructor(t = {}) {
    Y(this, "H");
    /** joint positions, JOINT_COUNT * 3, world units */
    Y(this, "joints", new Float64Array(Sc * 3));
    /** current torso frame (unit vectors) */
    Y(this, "fwd", [0, 0, -1]);
    Y(this, "up", [0, 1, 0]);
    Y(this, "right", [1, 0, 0]);
    /** which limbs currently have the end effector exactly on their eased target */
    Y(this, "reached", [!1, !1, !1, !1]);
    Y(this, "cur");
    Y(this, "tgt");
    Y(this, "easeRate");
    Y(this, "maxLimbSpeed");
    Y(this, "maxComSpeed");
    Y(this, "snapNext", !0);
    Y(this, "fall");
    /** dyno in progress: the torso arcs up and off the wall while the limbs move faster */
    Y(this, "hop");
    Y(this, "hopOffset", [0, 0, 0]);
    /** topout sequence in progress (mantle, stand, hold); the sim no longer drives the pose */
    Y(this, "topout");
    this.H = t.height ?? fg(), this.easeRate = t.easeRate ?? 10, this.maxLimbSpeed = (t.maxLimbSpeed ?? 4) * this.H, this.maxComSpeed = (t.maxComSpeed ?? 2.5) * this.H;
  }
  /** Bone length in world units. */
  boneLength(t) {
    return Ii[t].length * this.H;
  }
  joint(t) {
    return [this.joints[t * 3], this.joints[t * 3 + 1], this.joints[t * 3 + 2]];
  }
  get falling() {
    return !!this.fall;
  }
  /** Next setTarget jumps straight to the pose (new boulder, reset). Also ends a fall. */
  snap() {
    this.snapNext = !0, this.fall = void 0, this.hop = void 0, this.hopOffset = [0, 0, 0], this.topout = void 0;
  }
  /**
   * New targets from the sim: the torso frame (ClimbSim.bodyFrame, the single definition shared
   * with the feasibility rule) and the attached hold positions (LH, RH, LF, RF).
   */
  setTarget(t, e) {
    const { com: n, fwd: s, up: r } = t;
    this.tgt = { com: [...n], fwd: [...s], up: [...r], eff: e.map((o) => [...o]) }, (this.snapNext || !this.cur) && (this.cur = { com: [...n], fwd: [...s], up: [...r], eff: e.map((o) => [...o]) }, this.snapNext = !1, this.fall = void 0, this.solve());
  }
  /** A dyno: over `duration` seconds the torso arcs up and away from the wall and back, and the
   * limbs travel faster. Bones are still rebuilt by IK every frame, so nothing stretches. */
  startHop(t = 0.4) {
    this.cur && (this.hop = { t: 0, duration: t });
  }
  get hopping() {
    return !!this.hop;
  }
  /** Start a rigid fall from the current pose. The body moves as one piece; nothing deforms. */
  startFall(t = 0) {
    this.cur && (this.fall = {
      t: 0,
      pivot: this.joint(Ct.COM),
      axis: [...this.right],
      away: he(this.fwd, -1),
      frozen: Float64Array.from(this.joints),
      floor: t
    });
  }
  /**
   * Topout: mantle up and over the lip onto `summit` (COM arcs up, then in; hands press on the lip,
   * then the feet step up), then stand upright on it facing `facing` (horizontal direction the chest
   * should face) with the arms up in a V, and hold that pose until snap(). `instant` (reduced motion)
   * jumps straight to the final standing pose. Every joint is still rebuilt by solve(), so no bone
   * ever changes length. View-only: the sim has already ended the episode.
   */
  startTopout(t, e, n = Ko, s = !1) {
    if (!this.cur) return;
    this.fall = void 0, this.hop = void 0, this.hopOffset = [0, 0, 0];
    const r = this.cur, o = this.H, a = { com: [...r.com], fwd: [...r.fwd], up: [...r.up], eff: r.eff.map((m) => [...m]) }, c = Ue([r.fwd[0], 0, r.fwd[2]], Ue([-e[0], 0, -e[2]], [0, 0, -1])), l = Ue([e[0], 0, e[2]], he(c, -1)), h = Ji(c, tn), u = Math.atan2(c[0], c[2]);
    let p = Math.atan2(l[0], l[2]) - u;
    for (; p > Math.PI; ) p -= 2 * Math.PI;
    for (; p < -Math.PI; ) p += 2 * Math.PI;
    const f = Ue([r.com[0] - t[0], 0, r.com[2] - t[2]], he(c, -1)), _ = ce(t, f, Eg * o), v = Ec * o;
    this.topout = {
      t: s ? n.mantle + n.stand : 0,
      d: { ...n },
      summit: [...t],
      start: a,
      h0: c,
      r0: h,
      yaw0: u,
      turn: p,
      crouch: ce(t, tn, (Sg + Ft.hipDown) * o),
      stand: ce(t, tn, (Mg + Ft.hipDown) * o),
      press: [ce(_, h, -bc * o), ce(_, h, bc * o)],
      feet0: [ce(t, h, -v), ce(t, h, v)]
    }, this.poseTopout();
  }
  /** Current topout phase, or null when no topout is playing. */
  get topoutPhase() {
    const t = this.topout;
    return t ? t.t < t.d.mantle ? "mantle" : t.t < t.d.mantle + t.d.stand ? "stand" : "hold" : null;
  }
  /** Advance easing (or the fall, or the topout) by dt seconds and recompute joints. */
  update(t) {
    if (!this.cur || !this.tgt) return;
    if (this.topout)
      return this.topout.t += t, this.poseTopout();
    if (this.fall) return this.updateFall(t);
    const e = this.cur, n = this.tgt;
    let s = 1;
    if (this.hopOffset = [0, 0, 0], this.hop) {
      this.hop.t += t;
      const o = Math.min(1, this.hop.t / this.hop.duration), a = Math.sin(Math.PI * o);
      this.hopOffset = Ae(he(e.up, _g * this.H * a), he(e.fwd, -0.08 * this.H * a)), s = gg, o >= 1 && (this.hop = void 0);
    }
    const r = 1 - Math.exp(-this.easeRate * s * t);
    e.com = Ac(e.com, n.com, r, this.maxComSpeed * s * t), e.eff = e.eff.map((o, a) => Ac(o, n.eff[a], r, this.maxLimbSpeed * s * t)), e.up = Ue(Ae(e.up, he(_n(n.up, e.up), r))), e.fwd = Ue(Ae(e.fwd, he(_n(n.fwd, e.fwd), r)), n.fwd), this.solve();
  }
  /** Write the topout pose for the current sequence time into `cur`, then solve. */
  poseTopout() {
    const t = this.topout, e = this.cur, n = this.H, s = t.start, { mantle: r, stand: o } = t.d;
    if (t.t < r) {
      const a = t.t / r, c = 1 - (1 - a) ** 2, l = gi((a - 0.25) / 0.75);
      e.com = [
        s.com[0] + (t.crouch[0] - s.com[0]) * l,
        s.com[1] + (t.crouch[1] - s.com[1]) * c + yg * n * Math.sin(Math.PI * a),
        s.com[2] + (t.crouch[2] - s.com[2]) * l
      ];
      const h = gi(a);
      e.up = Ue(vi(s.up, tn, h)), e.fwd = Ue(vi(s.fwd, t.h0, h), t.h0);
      const u = (f, _, v, m) => ce(vi(f, _, v), tn, m * n * Math.sin(Math.PI * v)), p = gi(a / 0.4);
      e.eff = [
        u(s.eff[0], t.press[0], p, 0.08),
        u(s.eff[1], t.press[1], p, 0.08),
        u(s.eff[2], t.feet0[0], gi((a - 0.45) / 0.35), Tc),
        u(s.eff[3], t.feet0[1], gi((a - 0.6) / 0.4), Tc)
      ];
    } else {
      const a = Math.min(t.t - r, o), c = Math.min(0.45, 0.3 * o), l = gi(a / c), h = t.yaw0 + t.turn * l, u = [Math.sin(h), 0, Math.cos(h)], p = Ji(u, tn), f = Math.min(2, Math.floor(Math.max(0, o - c) / Br)) * Br, _ = a - c, v = _ > 0 && _ < f ? Ag * n * Math.sin(Math.PI * _ / Br) ** 2 : 0;
      e.com = ce(vi(t.crouch, t.stand, l), tn, -v), e.up = [...tn], e.fwd = u;
      const m = Ec * n, d = ce(t.stand, tn, Ft.comToNeck * n), E = (S) => {
        const g = ce(d, p, S * Ft.shoulderHalf * n);
        return ce(g, Ue(ce(tn, p, S * bg)), Tg * n);
      };
      e.eff = [
        vi(t.press[0], E(-1), l),
        vi(t.press[1], E(1), l),
        ce(t.summit, p, -m),
        ce(t.summit, p, m)
      ];
    }
    this.solve();
  }
  set(t, e) {
    this.joints[t * 3] = e[0], this.joints[t * 3 + 1] = e[1], this.joints[t * 3 + 2] = e[2];
  }
  /** Rebuild every joint from the current (eased) targets. Bone lengths come only from FIGURE. */
  solve() {
    const t = this.cur, e = this.H, n = t.up, s = Ue(_n(t.fwd, he(n, ns(t.fwd, n))), [0, 0, -1]), r = Ji(s, n);
    this.up = n, this.fwd = s, this.right = r;
    const o = Ae(t.com, this.hopOffset), a = ce(o, n, Ft.comToNeck * e), c = ce(o, n, -0.15 * e);
    this.set(Ct.COM, o), this.set(Ct.NECK, a), this.set(Ct.HEAD, ce(a, n, Ft.neckToHead * e)), this.set(Ct.PELVIS, c), this.set(Ct.L_SHOULDER, ce(a, r, -0.115 * e)), this.set(Ct.R_SHOULDER, ce(a, r, Ft.shoulderHalf * e)), this.set(Ct.L_HIP, ce(c, r, -0.075 * e)), this.set(Ct.R_HIP, ce(c, r, Ft.hipHalf * e));
    const l = he(s, -1);
    jo.forEach((h, u) => {
      const p = he(r, h.side), f = h.arm ? Ae(l, Ae(he(p, 0.5), he(n, -0.5))) : Ae(p, Ae(he(n, 0.3), he(s, 0.3))), _ = h.arm ? l : p, v = mg(
        this.joint(h.root),
        t.eff[u],
        this.boneLength(h.upperBone),
        this.boneLength(h.lowerBone),
        f,
        _
      );
      this.set(h.mid, v.mid), this.set(h.end, v.end), this.reached[u] = v.reached;
    });
  }
  updateFall(t) {
    const e = this.fall;
    e.t += t;
    const n = Math.min(1, e.t / 0.8), s = vg * n * n * (3 - 2 * n);
    let r = 1 / 0;
    const o = [];
    for (let h = 0; h < Sc; h++) {
      const u = [e.frozen[h * 3], e.frozen[h * 3 + 1], e.frozen[h * 3 + 2]], p = Ae(e.pivot, yc(_n(u, e.pivot), e.axis, s));
      o.push(p), r = Math.min(r, p[1]);
    }
    const a = Math.min(0.5 * xg * e.t * e.t, Math.max(0, r - e.floor)), c = Ae(he(e.away, 0.35 * this.H * n), [0, -a, 0]);
    o.forEach((h, u) => this.set(u, Ae(h, c)));
    const l = (h) => yc(h, e.axis, s);
    this.up = l(this.cur.up), this.fwd = l(Ue(_n(this.cur.fwd, he(this.cur.up, ns(this.cur.fwd, this.cur.up))))), this.right = Ji(this.fwd, this.up);
  }
}
function Ac(i, t, e, n) {
  const s = _n(t, i), r = Ys(s);
  if (r < 1e-7) return [...t];
  const o = Math.min(r * e, n);
  return ce(i, s, o / r);
}
const Rg = 12655422, zr = { head: 0.12, arm: 0.12, leg: 0.18 }, wc = 0.3, ji = 0.15, Cg = 1, Pg = 0;
function Dg(i) {
  const t = Math.round(i * zr.head), e = Math.round(i * zr.arm), n = Math.round(i * zr.leg), s = i - t - 2 * e - 2 * n;
  return { head: t, torso: s, arm: e, leg: n };
}
function Lg(i, t, e = Rg) {
  const n = Qn(e), s = new Uint8Array(i), r = new Float32Array(i), o = new Float32Array(i * 3);
  let a = 0;
  const c = (f, _, v) => {
    s[a] = f, r[a] = _, o.set(v, a * 3), a++;
  }, l = (f) => {
    const _ = n() * Math.PI * 2, v = f * (0.85 + 0.15 * n());
    return [v * Math.cos(_), v * Math.sin(_), 0];
  }, h = Dg(i), u = Ft.headRadius * t;
  for (let f = 0; f < h.head; f++) {
    const _ = 2 * ((f + n()) / h.head) - 1, v = n() * Math.PI * 2, m = Math.sqrt(1 - _ * _), d = u * (0.85 + 0.15 * n());
    c(Cg, 1, [d * m * Math.cos(v), d * m * Math.sin(v), d * _]);
  }
  for (let f = 0; f < h.torso; f++) c(Pg, (f + n()) / h.torso, l(Ft.torsoRadius * t));
  const p = 1 - ji + ji * (1 + wc);
  for (const f of jo) {
    const _ = f.arm ? h.arm : h.leg, v = Ii[f.upperBone].length, m = Ii[f.lowerBone].length, d = (f.arm ? Ft.armRadius : Ft.legRadius) * t;
    for (let E = 0; E < _; E++) {
      const S = (E + n()) / _ * p, R = (S < 1 - ji ? S : 1 - ji + (S - (1 - ji)) / (1 + wc)) * (v + m);
      R < v ? c(f.upperBone, R / v, l(d)) : c(f.lowerBone, Math.min(1, (R - v) / m), l(d));
    }
  }
  return { count: i, bone: s, t: r, offset: o };
}
function Rc(i, t, e) {
  const n = Ii.map((s) => {
    const r = i.joint(s.from), o = i.joint(s.to);
    let a = [o[0] - r[0], o[1] - r[1], o[2] - r[2]];
    const c = Math.hypot(a[0], a[1], a[2]);
    a = c > 1e-12 ? [a[0] / c, a[1] / c, a[2] / c] : [...i.up];
    let l = i.right;
    Math.abs(l[0] * a[0] + l[1] * a[1] + l[2] * a[2]) > 0.95 && (l = i.fwd);
    const h = l[0] * a[0] + l[1] * a[1] + l[2] * a[2];
    let u = [l[0] - h * a[0], l[1] - h * a[1], l[2] - h * a[2]];
    const p = Math.hypot(u[0], u[1], u[2]);
    u = p > 1e-12 ? [u[0] / p, u[1] / p, u[2] / p] : [...i.fwd];
    const f = [a[1] * u[2] - a[2] * u[1], a[2] * u[0] - a[0] * u[2], a[0] * u[1] - a[1] * u[0]];
    return { a: r, b: o, ax: a, e1: u, e2: f };
  });
  for (let s = 0; s < t.count; s++) {
    const r = n[t.bone[s]], o = t.t[s], a = t.offset[s * 3], c = t.offset[s * 3 + 1], l = t.offset[s * 3 + 2];
    for (let h = 0; h < 3; h++)
      e[s * 3 + h] = r.a[h] + (r.b[h] - r.a[h]) * o + r.e1[h] * a + r.e2[h] * c + r.ax[h] * l;
  }
}
function Ti(i, t, e) {
  return new an({
    uniforms: {
      uColor: { value: new Wt(i) },
      uSize: { value: t },
      uViewportH: e
    },
    vertexShader: (
      /* glsl */
      `
      uniform float uSize;
      uniform float uViewportH;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = max(1.0, uSize * projectionMatrix[1][1] * 0.5 * uViewportH / max(-mv.z, 1e-3));
      }`
    ),
    fragmentShader: (
      /* glsl */
      `
      uniform vec3 uColor;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        if (dot(c, c) > 0.25) discard;
        gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }`
    )
  });
}
function Ai(i, t, e = !1) {
  const n = new Ce(), s = new Re(i, 3);
  e && s.setUsage(wo), n.setAttribute("position", s), e || n.computeBoundingSphere();
  const r = new pl(n, t);
  return e && (r.frustumCulled = !1), r;
}
const Ig = [16739179, 16755021, 5090295, 6937468], Ug = new L(0, 1, 0);
class Ng {
  constructor(t) {
    Y(this, "group", new rn());
    Y(this, "cyl", new Wo(1, 1, 1, 14));
    Y(this, "sph", new Qs(1, 16, 12));
    Y(this, "bodyMat", new Qi({ color: 16755021, roughness: 0.6 }));
    Y(this, "skinMat", new Qi({ color: 16767144, roughness: 0.6 }));
    Y(this, "endMats", Ig.map((t) => new Qi({ color: t, roughness: 0.5 })));
    Y(this, "bones", []);
    Y(this, "joints", []);
    Y(this, "tmp", new L());
    Y(this, "tmp2", new L());
    this.sk = t;
    const e = t.H;
    Ii.forEach((s, r) => {
      if (s.part === "head") {
        this.bones.push(new ge());
        return;
      }
      const o = new ge(this.cyl, this.bodyMat);
      o.scale.set(s.radius * e, t.boneLength(r), s.radius * e), this.bones.push(o), this.group.add(o);
    });
    const n = (s, r, o) => {
      const a = new ge(this.sph, o);
      a.scale.setScalar(r * e), this.joints.push({ mesh: a, joint: s }), this.group.add(a);
    };
    n(Ct.HEAD, Ft.headRadius, this.skinMat), n(Ct.NECK, Ft.torsoRadius, this.bodyMat), n(Ct.PELVIS, Ft.torsoRadius, this.bodyMat), jo.forEach((s, r) => {
      const o = s.arm ? Ft.armRadius : Ft.legRadius;
      n(s.root, o, this.bodyMat), n(s.mid, o, this.bodyMat), n(s.end, o * 1.4, this.endMats[r]);
    });
  }
  update() {
    const t = this.sk;
    Ii.forEach((e, n) => {
      if (e.part === "head") return;
      const s = this.bones[n], r = this.tmp.fromArray(t.joints, e.from * 3), o = this.tmp2.fromArray(t.joints, e.to * 3);
      s.position.copy(r).add(o).multiplyScalar(0.5), s.quaternion.setFromUnitVectors(Ug, o.sub(r).normalize());
    });
    for (const e of this.joints) e.mesh.position.fromArray(t.joints, e.joint * 3);
  }
  dispose() {
    this.cyl.dispose(), this.sph.dispose(), this.bodyMat.dispose(), this.skinMat.dispose(), this.endMats.forEach((t) => t.dispose());
  }
}
class Fg {
  constructor(t, e, n, s, r) {
    Y(this, "dots");
    Y(this, "points");
    Y(this, "positions");
    Y(this, "material");
    this.sk = t, this.dots = Lg(e, t.H), this.positions = new Float32Array(e * 3), Rc(t, this.dots, this.positions), this.material = Ti(n, s, r), this.points = Ai(this.positions, this.material, !0);
  }
  update() {
    Rc(this.sk, this.dots, this.positions), this.points.geometry.getAttribute("position").needsUpdate = !0;
  }
  dispose() {
    this.points.geometry.dispose(), this.material.dispose();
  }
}
class Og {
  constructor(t, e, n = !1) {
    Y(this, "group", new rn());
    Y(this, "skeleton", new wg());
    Y(this, "solid");
    Y(this, "dots");
    Y(this, "style", "dots");
    Y(this, "hasPose", !1);
    this.reducedMotion = n, this.solid = new Ng(this.skeleton), this.dots = new Fg(this.skeleton, t.climberCount, t.climberColor, t.climberSize, e), this.group.add(this.solid.group, this.dots.points), this.group.visible = !1, this.setStyle("dots");
  }
  get dotCount() {
    return this.dots.dots.count;
  }
  setStyle(t) {
    this.style = t, this.solid.group.visible = t === "solid", this.dots.points.visible = t === "dots";
  }
  /** Latest sim pose: torso frame (sim.bodyFrame()) and attached hold positions (LH, RH, LF, RF). */
  setPose(t, e) {
    this.reducedMotion && this.skeleton.snap(), this.skeleton.setTarget(t, e), this.hasPose = !0, this.group.visible = !0, this.redraw();
  }
  snap() {
    this.skeleton.snap();
  }
  /** Dyno arc for the move just set with setPose (skipped under reduced motion: the pose snaps). */
  hop() {
    this.reducedMotion || this.skeleton.startHop();
  }
  /**
   * Topout celebration: mantle onto `summit`, stand facing `facing` with the arms up, hold until snap().
   * Under reduced motion the figure jumps straight to the standing pose.
   */
  topout(t, e, n = Ko) {
    this.skeleton.startTopout(t, e, n, this.reducedMotion), this.redraw();
  }
  get topoutPhase() {
    return this.skeleton.topoutPhase;
  }
  /** Rigid fall from the current pose (callers skip this under prefers-reduced-motion). */
  fall() {
    this.skeleton.startFall(0);
  }
  /** Call every frame; eases the skeleton toward the latest pose. */
  update(t) {
    this.hasPose && (this.skeleton.update(t), this.redraw());
  }
  redraw() {
    this.style === "solid" ? this.solid.update() : this.dots.update();
  }
  dispose() {
    this.solid.dispose(), this.dots.dispose();
  }
}
const Bg = 0.5;
function zg(i, t, e = Bg) {
  const n = e * e;
  let s = -1, r = -1 / 0, o = -1, a = -1 / 0;
  for (let l = 0; l + 2 < i.length; l += 3) {
    const h = i[l + 1];
    h > a && (a = h, o = l);
    const u = i[l] - t[0], p = i[l + 2] - t[2];
    u * u + p * p <= n && h > r && (r = h, s = l);
  }
  const c = s >= 0 ? s : o;
  return c < 0 ? [t[0], t[1], t[2]] : [i[c], i[c + 1], i[c + 2]];
}
const Gs = Rt.k, Tl = 25e3, $o = {
  background: "#14161a",
  rockColor: "#d0dae6",
  rockSize: 0.013,
  rockCount: 16e3,
  rockCountNarrow: 8e3,
  narrowWidthPx: 700,
  rockFloor: 0.08,
  light: [0.5, 0.8, 0.35],
  rockLift: 4e-3,
  climberColor: "#ffa94d",
  climberSize: 0.01,
  climberCount: 800,
  groundColor: "#59606b",
  groundSize: 0.011,
  groundCount: 3500,
  groundRadius: 0.35,
  groundFalloff: 0.15,
  holdColor: "#f4f8fc",
  holdSize: 0.013,
  holdDotsMax: 20,
  holdDotsMin: 2,
  holdSpread: 0.035,
  reachColor: "#ffa94d",
  reachChosenColor: "#ffe066",
  reachSize: 0.013,
  reachRingDots: 8,
  reachChosenDots: 14,
  reachRadius: 0.036,
  burstDots: 200,
  burstColor: "#ffa94d",
  burstAltColor: "#f4f8fc",
  burstSize: 0.018,
  maxPoints: Tl
};
function Hg(i = {}) {
  return { ...$o, ...i };
}
function kg(i = $o) {
  return Math.max(0, i.reachRingDots) * (Gs - 1) + Math.max(0, i.reachChosenDots);
}
function Cc(i, t, e = $o) {
  const n = Math.min(e.maxPoints, Tl), s = Math.min(e.climberCount, n), r = Math.min(kg(e), n - s), o = Math.min(Math.max(0, Math.floor(e.burstDots)), n - s - r), a = s + r + o, c = Math.min(e.groundCount, n - a), l = i < e.narrowWidthPx ? e.rockCountNarrow : e.rockCount, h = Math.max(0, Math.min(l, n - a - c)), u = Math.max(0, Math.min(e.rockCount, n - a - c)), p = n - a - c - Math.max(h, u);
  let f = t > 0 ? Math.min(e.holdDotsMax, Math.floor(p / t)) : 0;
  f < e.holdDotsMin && (f = 0);
  const _ = f * t;
  return { rock: h, ground: c, climber: s, reach: r, burst: o, holdsEach: f, holdTotal: _, total: h + c + a + _ };
}
function Gg(i, t, e, n, s, r = 0) {
  const o = i.positions, a = i.normals, c = i.index ? i.index.length / 3 : o.length / 9, l = (E, S) => i.index ? i.index[E * 3 + S] : E * 3 + S, h = new Float64Array(c);
  let u = 0;
  for (let E = 0; E < c; E++) {
    const S = l(E, 0) * 3, g = l(E, 1) * 3, R = l(E, 2) * 3, T = o[g] - o[S], w = o[g + 1] - o[S + 1], C = o[g + 2] - o[S + 2], y = o[R] - o[S], x = o[R + 1] - o[S + 1], P = o[R + 2] - o[S + 2];
    u += 0.5 * Math.hypot(w * P - C * x, C * y - T * P, T * x - w * y), h[E] = u;
  }
  const p = Math.hypot(...n), f = [n[0] / p, n[1] / p, n[2] / p], _ = Qn(e), v = new Float32Array(t * 3);
  let m = 0;
  const d = t * 400;
  for (let E = 0; m < t && E < d && u > 0; E++) {
    const S = _() * u;
    let g = 0, R = c - 1;
    for (; g < R; ) {
      const Q = g + R >> 1;
      h[Q] < S ? g = Q + 1 : R = Q;
    }
    let T = _(), w = _();
    T + w > 1 && (T = 1 - T, w = 1 - w);
    const C = 1 - T - w, y = l(g, 0) * 3, x = l(g, 1) * 3, P = l(g, 2) * 3;
    let B = a[y] * C + a[x] * T + a[P] * w, O = a[y + 1] * C + a[x + 1] * T + a[P + 1] * w, z = a[y + 2] * C + a[x + 2] * T + a[P + 2] * w;
    const X = Math.hypot(B, O, z) || 1;
    B /= X, O /= X, z /= X;
    const G = s + (1 - s) * Math.max(0, B * f[0] + O * f[1] + z * f[2]);
    _() >= G || (v[m * 3] = o[y] * C + o[x] * T + o[P] * w + B * r, v[m * 3 + 1] = o[y + 1] * C + o[x + 1] * T + o[P + 1] * w + O * r, v[m * 3 + 2] = o[y + 2] * C + o[x + 2] * T + o[P + 2] * w + z * r, m++);
  }
  return m === t ? v : v.slice(0, m * 3);
}
function Vg(i, t, e, n, s, r = 2e-3) {
  const o = Qn(t), a = new Float32Array(i * 3);
  let c = 0;
  const l = i * 400;
  for (let h = 0; c < i && h < l; h++) {
    const u = e * o(), p = o() * Math.PI * 2;
    if (o() >= Math.exp(-((u / n) ** 2))) continue;
    const f = s.cx + (s.rx + u) * Math.cos(p), _ = s.cz + (s.rz + u) * Math.sin(p);
    a[c * 3] = f, a[c * 3 + 1] = r, a[c * 3 + 2] = _, c++;
  }
  return c === i ? a : a.slice(0, c * 3);
}
function Al(i) {
  const [t, e, n] = i, s = Math.abs(e) < 0.9 ? [0, 1, 0] : [1, 0, 0];
  let r = [s[1] * n - s[2] * e, s[2] * t - s[0] * n, s[0] * e - s[1] * t];
  const o = Math.hypot(r[0], r[1], r[2]) || 1;
  r = r.map((c) => c / o);
  const a = [e * r[2] - n * r[1], n * r[0] - t * r[2], t * r[1] - e * r[0]];
  return [r, a];
}
function Pc(i, t, e, n, s, r = 0, o = 8e-3) {
  const [a, c] = Al(i.normal);
  for (let l = 0; l < e; l++) {
    const h = r + l / e * Math.PI * 2, u = t * Math.cos(h), p = t * Math.sin(h);
    for (let f = 0; f < 3; f++) n[(s + l) * 3 + f] = i.position[f] + i.normal[f] * o + a[f] * u + c[f] * p;
  }
  return s + e;
}
function Wg(i, t, e, n, s = 6e-3) {
  const r = Qn(e), o = new Float32Array(i.length * t * 3);
  let a = 0;
  for (const c of i) {
    const [l, h] = Al(c.normal), u = n * (1.2 - 0.8 * Math.min(1, Math.max(0, c.quality)));
    for (let p = 0; p < t; p++) {
      const f = u * Math.sqrt(r()), _ = r() * Math.PI * 2, v = f * Math.cos(_), m = f * Math.sin(_);
      for (let d = 0; d < 3; d++) o[a * 3 + d] = c.position[d] + c.normal[d] * s + l[d] * v + h[d] * m;
      a++;
    }
  }
  return o;
}
const Xg = 723543;
function qg(i, t = Xg) {
  const e = Qn(t), n = Math.max(0, Math.floor(i)), s = new Float32Array(n * 3), r = new Float32Array(n), o = new Float32Array(n), a = new Float32Array(n);
  for (let c = 0; c < n; c++) {
    const l = 0.25 + 0.75 * e(), h = e() * Math.PI * 2, u = Math.sqrt(1 - l * l);
    s.set([u * Math.cos(h), l, u * Math.sin(h)], c * 3), r[c] = 0.6 + 0.8 * e(), o[c] = 0.6 + 0.4 * e(), a[c] = c % 2;
  }
  return { count: n, dir: s, speed: r, life: o, alt: a };
}
function Yg(i, t, e, n) {
  const o = e * (1 - Math.exp(-3.5 * n)) / 3.5;
  return [i[t * 3] * o, i[t * 3 + 1] * o - 0.5 * 0.35 * n * n, i[t * 3 + 2] * o];
}
const Dc = 1.35, Hr = 8e-3, jg = new L(0, 0, 1);
class Kg {
  constructor(t, e, n = !1) {
    Y(this, "group", new rn());
    Y(this, "style", "dots");
    Y(this, "targets", []);
    Y(this, "chosen", null);
    Y(this, "t", 0);
    Y(this, "dur", 0);
    // dots
    Y(this, "ringPos");
    Y(this, "chosenPos");
    Y(this, "ringPts");
    Y(this, "chosenPts");
    Y(this, "ringMat");
    Y(this, "chosenMat");
    // solid
    Y(this, "ringGeo", new Js(0.72, 1, 28));
    Y(this, "ringMeshMat");
    Y(this, "chosenMeshMat");
    Y(this, "rings");
    Y(this, "chosenRing");
    Y(this, "tmp", new me());
    Y(this, "nrm", new L());
    this.s = t, this.reducedMotion = n, this.ringPos = new Float32Array(Math.max(1, Gs * t.reachRingDots) * 3), this.chosenPos = new Float32Array(Math.max(1, t.reachChosenDots) * 3), this.ringMat = Ti(t.reachColor, t.reachSize, e), this.chosenMat = Ti(t.reachChosenColor, t.reachSize * 1.3, e), this.ringPts = Ai(this.ringPos, this.ringMat, !0), this.chosenPts = Ai(this.chosenPos, this.chosenMat, !0), this.ringMeshMat = new $n({ color: t.reachColor, side: We }), this.chosenMeshMat = new $n({ color: t.reachChosenColor, side: We }), this.rings = new fl(this.ringGeo, this.ringMeshMat, Gs), this.rings.frustumCulled = !1, this.chosenRing = new ge(this.ringGeo, this.chosenMeshMat), this.group.add(this.ringPts, this.chosenPts, this.rings, this.chosenRing), this.group.visible = !1;
  }
  setStyle(t) {
    this.style = t, this.ringPts.visible = this.chosenPts.visible = t === "dots", this.rings.visible = this.chosenRing.visible = t === "solid", this.group.visible && this.draw();
  }
  /** Show rings for `targets` (the chosen one may be among them; it is drawn once, highlighted) for `ms`. */
  show(t, e, n) {
    this.targets = t.filter((s) => s !== e).slice(0, Gs - (e ? 1 : 0)), this.chosen = e, this.t = 0, this.dur = Math.max(1, n) / 1e3, this.group.visible = !0, this.setStyle(this.style);
  }
  clear() {
    this.group.visible = !1, this.targets = [], this.chosen = null;
  }
  update(t) {
    !this.group.visible || this.reducedMotion || (this.t += t, this.draw());
  }
  /** Grow-in over the first 35% of the window (static under reduced motion). */
  grow() {
    return this.reducedMotion ? 1 : 0.55 + 0.45 * (1 - (1 - Math.min(1, this.t / (0.35 * this.dur))) ** 3);
  }
  draw() {
    const t = this.grow(), e = this.reducedMotion ? 0 : this.t * 2.2, n = this.s.reachRadius * t;
    if (this.style === "dots") {
      let s = 0;
      for (const o of this.targets) s = Pc(o, n, this.s.reachRingDots, this.ringPos, s, e, Hr);
      this.ringPts.geometry.setDrawRange(0, s), this.ringPts.geometry.getAttribute("position").needsUpdate = !0;
      const r = this.chosen ? Pc(this.chosen, n * Dc, this.s.reachChosenDots, this.chosenPos, 0, -e, Hr) : 0;
      this.chosenPts.geometry.setDrawRange(0, r), this.chosenPts.geometry.getAttribute("position").needsUpdate = !0;
      return;
    }
    this.targets.forEach((s, r) => {
      this.place(this.tmp, s, n), this.rings.setMatrixAt(r, this.tmp.matrix);
    }), this.rings.count = this.targets.length, this.rings.instanceMatrix.needsUpdate = !0, this.chosenRing.visible = !!this.chosen, this.chosen && (this.place(this.chosenRing, this.chosen, n * Dc), this.chosenRing.matrixAutoUpdate = !1);
  }
  place(t, e, n) {
    this.nrm.set(e.normal[0], e.normal[1], e.normal[2]).normalize(), t.position.set(e.position[0], e.position[1], e.position[2]).addScaledVector(this.nrm, Hr), t.quaternion.setFromUnitVectors(jg, this.nrm), t.scale.setScalar(n), t.updateMatrix();
  }
  dispose() {
    this.ringPts.geometry.dispose(), this.chosenPts.geometry.dispose(), this.ringMat.dispose(), this.chosenMat.dispose(), this.ringGeo.dispose(), this.ringMeshMat.dispose(), this.chosenMeshMat.dispose(), this.rings.dispose();
  }
}
const Lc = 1, $g = 0.32;
class Zg {
  constructor(t, e) {
    Y(this, "group", new rn());
    Y(this, "p");
    Y(this, "pos");
    Y(this, "fade");
    Y(this, "points");
    Y(this, "mat");
    Y(this, "ringGeo", new Js(0.86, 1, 48));
    Y(this, "ringMat");
    Y(this, "ring");
    Y(this, "origin", new L());
    Y(this, "t", 0);
    Y(this, "style", "dots");
    this.p = qg(t.burstDots);
    const n = Math.max(1, this.p.count);
    this.pos = new Float32Array(n * 3), this.fade = new Float32Array(n);
    const s = new Wt(t.burstColor), r = new Wt(t.burstAltColor), o = new Float32Array(n * 3);
    for (let c = 0; c < this.p.count; c++) (this.p.alt[c] ? r : s).toArray(o, c * 3);
    const a = new Ce();
    a.setAttribute("position", new Re(this.pos, 3).setUsage(wo)), a.setAttribute("aFade", new Re(this.fade, 1).setUsage(wo)), a.setAttribute("aColor", new Re(o, 3)), a.setDrawRange(0, this.p.count), this.mat = new an({
      uniforms: { uSize: { value: t.burstSize }, uViewportH: e },
      transparent: !0,
      depthWrite: !1,
      vertexShader: (
        /* glsl */
        `
        uniform float uSize;
        uniform float uViewportH;
        attribute float aFade;
        attribute vec3 aColor;
        varying float vFade;
        varying vec3 vColor;
        void main() {
          vFade = aFade;
          vColor = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aFade <= 0.0 ? 0.0 : max(1.0, (0.6 + 0.4 * aFade) * uSize * projectionMatrix[1][1] * 0.5 * uViewportH / max(-mv.z, 1e-3));
        }`
      ),
      fragmentShader: (
        /* glsl */
        `
        varying float vFade;
        varying vec3 vColor;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          if (vFade <= 0.0 || dot(c, c) > 0.25) discard;
          gl_FragColor = vec4(vColor, vFade);
          #include <colorspace_fragment>
        }`
      )
    }), this.points = new pl(a, this.mat), this.points.frustumCulled = !1, this.ringMat = new $n({ color: t.burstColor, transparent: !0, depthWrite: !1, side: We }), this.ring = new ge(this.ringGeo, this.ringMat), this.ring.rotation.x = -Math.PI / 2, this.group.add(this.points, this.ring), this.group.visible = !1;
  }
  get active() {
    return this.group.visible;
  }
  setStyle(t) {
    this.style = t, this.ring.visible = t === "solid";
  }
  start(t) {
    this.origin.set(t[0], t[1], t[2]), this.t = 0, this.group.visible = !0, this.setStyle(this.style), this.draw();
  }
  clear() {
    this.group.visible = !1;
  }
  update(t) {
    if (this.group.visible) {
      if (this.t += t, this.t >= Lc) return this.clear();
      this.draw();
    }
  }
  draw() {
    const t = this.origin, e = this.p, n = this.t;
    for (let r = 0; r < e.count; r++) {
      const o = Yg(e.dir, r, e.speed[r], n);
      this.pos[r * 3] = t.x + o[0], this.pos[r * 3 + 1] = t.y + o[1], this.pos[r * 3 + 2] = t.z + o[2];
      const a = Math.min(1, n / e.life[r]);
      this.fade[r] = 1 - a * a * a;
    }
    const s = this.points.geometry;
    if (s.getAttribute("position").needsUpdate = !0, s.getAttribute("aFade").needsUpdate = !0, this.style === "solid") {
      const r = n / Lc, o = 0.03 + ($g - 0.03) * (1 - (1 - r) ** 3);
      this.ring.position.set(t.x, t.y + 0.01, t.z), this.ring.scale.set(o, o, 1), this.ringMat.opacity = 1 - r;
    }
  }
  dispose() {
    this.points.geometry.dispose(), this.mat.dispose(), this.ringGeo.dispose(), this.ringMat.dispose();
  }
}
class Jg {
  constructor(t, e = {}) {
    Y(this, "rig");
    Y(this, "reach");
    Y(this, "burst");
    /** summit where the burst starts once the mantle is over */
    Y(this, "pendingBurst");
    /** pause holds the topout celebration (pose and burst) where it is */
    Y(this, "celebrationPaused", !1);
    Y(this, "dotStyle");
    Y(this, "renderer", new Um({ antialias: !0 }));
    Y(this, "scene", new Nm());
    Y(this, "camera", new Ve(40, 1, 0.02, 50));
    Y(this, "controls");
    Y(this, "viewport", { value: 480 });
    Y(this, "style");
    // solid mode
    Y(this, "solidGroup", new rn());
    Y(this, "rockMat", new Qi({ color: 9276034, roughness: 0.95 }));
    Y(this, "rock");
    Y(this, "holdMarkers");
    Y(this, "ground");
    // dot mode
    Y(this, "dotGroup", new rn());
    Y(this, "depthMat", new $n({ colorWrite: !1, polygonOffset: !0, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
    Y(this, "depthRock");
    Y(this, "rockDotMat");
    Y(this, "groundDotMat");
    Y(this, "holdDotMat");
    Y(this, "dotLayers", []);
    Y(this, "boulder");
    Y(this, "budget");
    // camera follow: orbit target pans toward the climber; new boulders frame the climber's side
    Y(this, "center", new L(0, 0.6, 0));
    Y(this, "frameNext", !0);
    Y(this, "reducedMotion");
    Y(this, "tmpV", new L());
    Y(this, "raf", 0);
    Y(this, "running", !0);
    Y(this, "last", performance.now());
    Y(this, "ro");
    Y(this, "tick", () => {
      const t = performance.now(), e = Math.min((t - this.last) / 1e3, 0.1);
      this.last = t;
      const n = this.celebrationPaused && this.rig.topoutPhase !== null;
      this.rig.update(n ? 0 : e), this.reach.update(e), this.pendingBurst && this.rig.topoutPhase !== "mantle" && (this.burst.start(this.pendingBurst), this.pendingBurst = void 0), this.burst.update(n ? 0 : e);
      const s = this.followTarget(this.tmpV), r = this.reducedMotion ? 1 : 1 - Math.exp(-1.5 * e), o = s.sub(this.controls.target).multiplyScalar(r);
      this.controls.target.add(o), this.camera.position.add(o), this.controls.update(), this.renderer.render(this.scene, this.camera), this.raf = requestAnimationFrame(this.tick);
    });
    this.container = t, this.dotStyle = Hg(e.dots), this.style = e.style ?? "dots", this.reducedMotion = !!e.reducedMotion, this.scene.background = new Wt(this.dotStyle.background), this.camera.position.set(1.2, 1.5, 3), this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2)), t.appendChild(this.renderer.domElement), this.renderer.domElement.style.display = "block", this.controls = new tg(this.camera, this.renderer.domElement), this.controls.target.set(0, 0.6, 0), this.controls.enableDamping = !e.reducedMotion, this.controls.maxPolarAngle = Math.PI * 0.49, this.controls.minDistance = 0.6, this.controls.maxDistance = 8, this.controls.enableZoom = e.zoom !== !1, this.controls.enabled = e.orbit !== !1, e.orbit === !1 && (this.renderer.domElement.style.touchAction = "auto"), this.scene.add(new Hm(14674431, 2760984, 1.1));
    const n = new Vm(16773590, 2.2);
    n.position.set(3, 5, 2), this.scene.add(n), this.ground = new ge(
      new Vo(1, 64),
      new Qi({ color: 2830134, roughness: 1, transparent: !0, depthWrite: !1 })
    ), this.ground.rotation.x = -Math.PI / 2, this.solidGroup.add(this.ground);
    const s = this.dotStyle;
    this.rockDotMat = Ti(s.rockColor, s.rockSize, this.viewport), this.groundDotMat = Ti(s.groundColor, s.groundSize, this.viewport), this.holdDotMat = Ti(s.holdColor, s.holdSize, this.viewport), this.rig = new Og(s, this.viewport, e.reducedMotion), this.reach = new Kg(s, this.viewport, e.reducedMotion), this.burst = new Zg(s, this.viewport), this.scene.add(this.solidGroup, this.dotGroup, this.rig.group, this.reach.group, this.burst.group), this.ro = new ResizeObserver(() => this.resize()), this.ro.observe(t), this.resize(), this.setStyle(this.style), this.raf = requestAnimationFrame(this.tick);
  }
  getStyle() {
    return this.style;
  }
  setStyle(t) {
    this.style = t, this.solidGroup.visible = t === "solid", this.dotGroup.visible = t === "dots", this.rig.setStyle(t), this.reach.setStyle(t), this.burst.setStyle(t);
  }
  /** Total points currently drawn in dot mode (rock + ground + holds + climber). */
  pointCount() {
    return this.dotLayers.reduce((t, e) => t + e.geometry.getAttribute("position").count, 0) + this.rig.dotCount;
  }
  setBoulder(t) {
    this.reach.clear(), this.cancelTopout(), this.boulder && this.boulder.geometry !== t.geometry && this.boulder.geometry.dispose(), this.boulder = t, this.rock && this.solidGroup.remove(this.rock), this.depthRock && this.dotGroup.remove(this.depthRock), this.rock = new ge(t.geometry, this.rockMat), this.solidGroup.add(this.rock), this.depthRock = new ge(t.geometry, this.depthMat), this.depthRock.renderOrder = -1, this.dotGroup.add(this.depthRock), this.holdMarkers && (this.solidGroup.remove(this.holdMarkers), this.holdMarkers.geometry.dispose(), this.holdMarkers.material.dispose(), this.holdMarkers.dispose());
    const e = new fl(new Qs(0.012, 8, 8), new $n(), t.holds.length), n = new me(), s = new Wt();
    t.holds.forEach((o, a) => {
      n.position.set(...o.position), n.updateMatrix(), e.setMatrixAt(a, n.matrix), e.setColorAt(a, s.setHSL(0.02 + 0.3 * o.quality, 0.8, 0.5));
    }), this.holdMarkers = e, this.solidGroup.add(e);
    const r = t.geometry.boundingBox ?? (t.geometry.computeBoundingBox(), t.geometry.boundingBox);
    this.center.set((r.min.x + r.max.x) / 2, (r.max.y - r.min.y) * 0.45, (r.min.z + r.max.z) / 2), this.controls.target.copy(this.center), this.frameNext = !0, this.fitGround(r), this.buildDots();
  }
  /** Solid-mode ground covers only where the rock meets it: the footprint plus groundRadius, fading out. */
  fitGround(t) {
    var o;
    const e = this.dotStyle.groundRadius, n = 0.85 * (t.max.x - t.min.x) / 2, s = 0.85 * (t.max.z - t.min.z) / 2;
    this.ground.position.set((t.min.x + t.max.x) / 2, 0, (t.min.z + t.max.z) / 2), this.ground.scale.set(n + e, s + e, 1);
    const r = this.ground.material;
    (o = r.alphaMap) == null || o.dispose(), r.alphaMap = Qg(Math.min(n / (n + e), s / (s + e))), r.needsUpdate = !0;
  }
  /** (Re)sample rock, ground and hold dots for the current boulder and container width. Seeded: no shimmer. */
  buildDots() {
    var u;
    const t = this.boulder;
    if (!t) return;
    const e = Cc(this.container.clientWidth || 640, t.holds.length, this.dotStyle);
    this.budget = e;
    for (const p of this.dotLayers)
      this.dotGroup.remove(p), p.geometry.dispose();
    this.dotLayers = [];
    const n = this.dotStyle, s = t.params.seed, r = t.geometry, o = Gg(
      { positions: r.getAttribute("position").array, normals: r.getAttribute("normal").array, index: (u = r.index) == null ? void 0 : u.array },
      e.rock,
      (s ^ 24301) >>> 0,
      n.light,
      n.rockFloor,
      n.rockLift
    ), a = r.boundingBox, c = (a.min.x + a.max.x) / 2, l = (a.min.z + a.max.z) / 2, h = Vg(e.ground, s + 39437 >>> 0, n.groundRadius, n.groundFalloff, {
      cx: c,
      cz: l,
      rx: 0.85 * (a.max.x - a.min.x) / 2,
      rz: 0.85 * (a.max.z - a.min.z) / 2
    });
    this.dotLayers.push(Ai(o, this.rockDotMat), Ai(h, this.groundDotMat)), e.holdsEach > 0 && this.dotLayers.push(Ai(Wg(t.holds, e.holdsEach, s + 16413 >>> 0, n.holdSpread), this.holdDotMat)), this.dotGroup.add(...this.dotLayers);
  }
  /** Push the sim's current pose to the rig. */
  syncClimber(t, e = !1) {
    const n = t.bodyFrame(), s = t.attached.map((o) => t.holds[o].position), r = t.attached.map((o) => t.holds[o].normal);
    e && (this.rig.snap(), this.cancelTopout()), this.rig.setPose(n, s), this.frameNext && this.frameClimber(r);
  }
  /** Point the camera at the climber's side of the rock (three-quarter view, slightly above). */
  frameClimber(t) {
    this.frameNext = !1;
    let e = 0, n = 0;
    for (const c of t)
      e += c[0], n += c[2];
    const r = (Math.hypot(e, n) > 1e-6 ? Math.atan2(e, n) : 0) + 0.45, o = this.followTarget(this.tmpV);
    this.controls.target.copy(o);
    const a = 2.5 * Math.max(1, 0.9 / this.camera.aspect);
    this.camera.position.set(o.x + a * Math.sin(r), o.y + 0.36 * a, o.z + a * Math.cos(r)), this.controls.update();
  }
  /** Halfway between the boulder center and the climber's torso. */
  followTarget(t) {
    const e = this.rig.skeleton;
    return t.fromArray(e.joints, Ct.COM * 3).lerp(this.center, 0.5);
  }
  /**
   * Reach arcs: ring every hold in `targets` (the holds the sim's valid moves lead to), highlight `chosen`,
   * for about `ms`. The caller decides what is reachable; the scene only draws it.
   */
  showReach(t, e, n) {
    this.reach.show(t, e, n);
  }
  clearReach() {
    this.reach.clear();
  }
  /** Dyno arc for the move just synced. */
  hop() {
    this.rig.hop();
  }
  /** Rigid fall animation from the current pose. */
  fall() {
    this.rig.fall();
  }
  /**
   * Topout celebration (view-only; the sim has already ended the climb). The summit is the highest
   * rock vertex within 0.5 (horizontally) of the climber's COM, computed once here; the figure mantles
   * onto it, turns to face the camera side and raises its arms, and the burst fires from the summit
   * when the feet land. Under reduced motion it snaps to the standing pose with no burst. Ended by
   * the next snapped sync (reset, new boulder, restart, difficulty, compare) or dispose().
   */
  topout(t) {
    const e = this.boulder;
    if (!e) return;
    const n = this.rig.skeleton, s = zg(e.geometry.getAttribute("position").array, n.joint(Ct.COM));
    let r = this.camera.position.x - s[0], o = this.camera.position.z - s[2];
    Math.hypot(r, o) < 1e-6 && (r = s[0] - this.center.x, o = s[2] - this.center.z), this.rig.topout(s, [r, 0, o], t), this.pendingBurst = this.reducedMotion || this.dotStyle.burstDots <= 0 ? void 0 : s;
  }
  /** Hold (true) or resume the topout celebration. Other animation is unaffected. */
  pauseCelebration(t) {
    this.celebrationPaused = t;
  }
  cancelTopout() {
    this.pendingBurst = void 0, this.burst.clear();
  }
  resize() {
    const t = this.container.clientWidth || 640, e = this.container.clientHeight || 480;
    this.renderer.setSize(t, e), this.viewport.value = this.renderer.getDrawingBufferSize(new It()).y, this.camera.aspect = t / e, this.camera.updateProjectionMatrix(), this.boulder && this.budget && Cc(t, this.boulder.holds.length, this.dotStyle).rock !== this.budget.rock && this.buildDots();
  }
  /** Stop or restart the render loop (e.g. while the widget is off-screen). */
  setRunning(t) {
    t !== this.running && (this.running = t, cancelAnimationFrame(this.raf), t && (this.last = performance.now(), this.raf = requestAnimationFrame(this.tick)));
  }
  dispose() {
    var t, e, n, s, r, o;
    cancelAnimationFrame(this.raf), this.ro.disconnect(), this.controls.dispose();
    for (const a of this.dotLayers) a.geometry.dispose();
    (t = this.boulder) == null || t.geometry.dispose(), (e = this.holdMarkers) == null || e.geometry.dispose(), (s = (n = this.holdMarkers) == null ? void 0 : n.material) == null || s.dispose(), (r = this.holdMarkers) == null || r.dispose(), this.ground.geometry.dispose(), (o = this.ground.material.alphaMap) == null || o.dispose(), this.ground.material.dispose(), [this.rockMat, this.depthMat, this.rockDotMat, this.groundDotMat, this.holdDotMat].forEach((a) => a.dispose()), this.rig.dispose(), this.reach.dispose(), this.burst.dispose(), this.renderer.dispose(), this.renderer.forceContextLoss(), this.renderer.domElement.remove();
  }
}
function Qg(i) {
  const e = document.createElement("canvas");
  e.width = e.height = 128;
  const n = e.getContext("2d"), s = n.createRadialGradient(128 / 2, 128 / 2, 0, 128 / 2, 128 / 2, 128 / 2);
  return s.addColorStop(0, "#fff"), s.addColorStop(i, "#fff"), s.addColorStop(1, "#000"), n.fillStyle = s, n.fillRect(0, 0, 128, 128), new zm(e);
}
const t0 = 1100, e0 = 2500, n0 = 1200, i0 = { mantle: 0.4, stand: 0.6 }, s0 = 560, r0 = /* @__PURE__ */ new Set(["fall", "stuck", "dyno_fail", "pumped"]), Ic = 450, o0 = 250, a0 = 6, c0 = 2500, Uc = { easy: 0.5, normal: 1, hard: 1.6 }, Us = { easy: "Easy", normal: "Normal", hard: "Hard" };
function Nc(i, t) {
  const e = i.event === "topout" ? `topped out in ${t} moves` : i.event === "fall" ? `fell at move ${t}` : i.event === "dyno_fail" ? `missed a dyno at move ${t}` : i.event === "pumped" ? `pumped out at move ${t}` : i.event === "stuck" ? `got stuck after ${t} moves` : `ran out of moves (${t})`;
  return { top: i.event === "topout", text: e };
}
function h0(i, t = {}) {
  i.classList.add("bc-root");
  const e = document.createElement("div");
  e.className = "bc-stage", i.appendChild(e);
  const n = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, s = new Jg(e, {
    style: t.style ?? "dots",
    dots: t.dots,
    reducedMotion: n,
    zoom: t.zoom,
    orbit: t.orbit
  }), r = t.stepMs ?? Ic, o = t.showReach === !0, a = t.celebrate !== !1, c = o ? Math.round(Math.min(o0 * (r / Ic), 0.8 * r)) : 0;
  let l = { ...uc, seed: t.seed ?? uc.seed }, h = t.difficulty && t.difficulty in Uc ? t.difficulty : "normal", u, p;
  const f = new Ml();
  let _, v = !1, m = !1, d = !1, E = !0;
  const S = () => {
    m = t.pauseOffscreen !== !1 && (!E || document.visibilityState === "hidden"), s.setRunning(!m);
  }, g = t.pauseOffscreen !== !1 && typeof IntersectionObserver == "function" ? new IntersectionObserver(($) => {
    E = $.some((st) => st.isIntersecting), S();
  }) : null;
  g == null || g.observe(i), document.addEventListener("visibilitychange", S);
  let R = 0, T = null, w, C, y;
  const x = ($) => w && (w.textContent = $), P = () => T && T.phase === 0 ? f : p, B = ($ = "") => {
    var st;
    return `${((st = P()) == null ? void 0 : st.name) ?? "loading policy…"} · ${Us[h]} · seed ${l.seed}${$ ? " · " + $ : ""}`;
  };
  let O = Promise.resolve();
  const z = ($, st) => {
    const tt = O.then(() => $.act(st));
    return O = tt.catch(() => {
    }), tt;
  };
  let X;
  if (t.showEnergy !== !1) {
    const $ = document.createElement("div");
    $.className = "bc-energy", $.innerHTML = '<span>Energy</span><div class="bc-energy-track"><div class="bc-energy-fill"></div></div>', i.appendChild($), X = $.querySelector(".bc-energy-fill");
  }
  const G = () => {
    if (!X) return;
    const $ = Math.max(0, Math.min(1, u.energy));
    X.style.width = `${($ * 100).toFixed(1)}%`, X.dataset.level = $ < 0.25 ? "low" : $ < 0.5 ? "mid" : "high";
  }, Q = ($, st) => new X_($, Qn(st + 12345), { fallScale: Uc[h] });
  function V($) {
    let st = dc($);
    for (let tt = 0; tt < 50; tt++)
      try {
        return { g: st, params: $, sim: Q(st.holds, $.seed) };
      } catch (wt) {
        if (!(wt instanceof xl)) throw wt;
        $ = { ...$, seed: $.seed + 1 }, st.geometry.dispose(), st = dc($);
      }
    throw st.geometry.dispose(), new Error("no climbable boulder found");
  }
  function rt($) {
    u = $, s.syncClimber(u, !0), G();
  }
  const ut = () => {
    u.reset(), s.syncClimber(u, !0), G();
  };
  function vt() {
    const $ = V(l);
    l = $.params, s.setBoulder($.g), rt($.sim), x(B(`${$.g.holds.length} holds`));
  }
  function Tt($, st = q) {
    window.clearTimeout(_), _ = window.setTimeout(st, $);
  }
  function At($) {
    R++, s.clearReach(), Tt($);
  }
  async function q() {
    if (d) return;
    const $ = P();
    if (v || m || !$) return Tt(300);
    const st = R, tt = await z($, u);
    if (!(st !== R || d))
      if (c > 0) {
        const wt = J_(u, tt);
        s.showReach(wt.holds.map((ot) => u.holds[ot]), wt.chosen >= 0 ? u.holds[wt.chosen] : null, c), Tt(c, () => et(tt, st));
      } else et(tt, st);
  }
  function et($, st) {
    if (st !== R || d) return;
    s.clearReach();
    const tt = u.step($);
    if (s.syncClimber(u), tt.event === "dyno" && s.hop(), G(), x(B(`step ${u.steps} · ${tt.event}`)), !(tt.terminated || tt.truncated)) return Tt(r - c);
    const wt = T ? Pt(Nc(tt, u.steps)) : ut;
    if (tt.event === "topout" && a) {
      const ot = T ? i0 : Ko, A = u.steps;
      s.topout(ot), xt(
        T ? n0 : e0,
        n ? 0 : ot.mantle * 1e3,
        st,
        () => x(`Topped out in ${A} moves!`),
        () => {
          wt(), Tt(700);
        }
      );
      return;
    }
    if (r0.has(tt.event) && !n) {
      s.fall(), Tt(t0, () => {
        st !== R || d || (wt(), Tt(700));
      });
      return;
    }
    wt(), Tt(1500);
  }
  function xt($, st, tt, wt, ot) {
    let A = 0, M = !1, F = performance.now();
    const K = () => {
      if (tt !== R || d) return;
      const J = performance.now();
      if (v || (A += J - F), F = J, !M && A >= st && (M = !0, wt()), A >= $) return ot();
      Tt(Math.min(100, Math.max(16, $ - A)), K);
    };
    K();
  }
  function at() {
    if (!C || !T) return;
    C.hidden = !1;
    const $ = `Compare · seed ${T.seed} · ${Us[h]}`, st = T.searching ? ["Finding a boulder where they differ…"] : [...T.lines, T.lines.length < 2 ? `${T.phase === 0 ? "Heuristic" : "Trained"}: climbing…` : ""];
    C.textContent = [$, ...st].filter(Boolean).join(`
`);
  }
  function Pt($) {
    const st = T;
    return st.lines.push(`${st.phase === 0 ? "Heuristic" : "Trained"}: ${$.text}`), at(), () => {
      T === st && (st.phase === 0 ? (st.phase = 1, rt(Q(u.holds, l.seed)), at(), x(B())) : (T = null, ut()));
    };
  }
  function Dt() {
    T && (T = null, C && (C.hidden = !0));
  }
  async function Ht($, st, tt, wt) {
    const ot = Q(st, tt);
    for (; ; ) {
      const A = await z($, ot);
      if (wt !== R || d) return null;
      const M = ot.step(A);
      if (M.terminated || M.truncated) return Nc(M, ot.steps);
    }
  }
  async function se() {
    const $ = p;
    if (!Fr($)) return;
    Dt(), R++, window.clearTimeout(_), s.clearReach();
    const st = R, tt = { phase: 0, seed: l.seed, lines: [], searching: !0 };
    T = tt, at(), x(B("compare"));
    const wt = performance.now();
    let ot = null;
    for (let M = 0; M < a0 && performance.now() - wt < c0; M++) {
      const F = M === 0 ? null : V({ ...l, seed: l.seed + M }), K = F ? F.g.holds : u.holds, J = F ? F.params.seed : l.seed, j = await Ht(f, K, J, st), Mt = j && await Ht($, K, J, st);
      if (!j || !Mt || T !== tt) {
        F == null || F.g.geometry.dispose();
        return;
      }
      if (Mt.top && !j.top) {
        F && (ot = F);
        break;
      }
      F == null || F.g.geometry.dispose();
    }
    const A = ot ? ot.g.holds : u.holds;
    ot && (l = ot.params, s.setBoulder(ot.g)), tt.seed = l.seed, tt.searching = !1, rt(Q(A, l.seed)), at(), x(B()), Tt(600);
  }
  function Xt($) {
    Dt(), l = { ...l, seed: $ ?? Math.floor(Math.random() * 1e6) }, vt(), At(800);
  }
  function ae() {
    Dt(), ut(), At(700);
  }
  function N($, st) {
    h = $, st == null || st.querySelectorAll("[data-d]").forEach((tt) => tt.setAttribute("aria-pressed", String(tt.dataset.d === $))), Dt(), rt(Q(u.holds, l.seed)), x(B()), At(700);
  }
  if (t.showControls !== !1) {
    const $ = document.createElement("details");
    $.className = "bc-panel", $.open = (i.clientWidth || 640) >= s0;
    const st = Object.keys(Us).map((tt) => `<button data-d="${tt}" aria-pressed="${tt === h}">${Us[tt]}</button>`).join("");
    $.innerHTML = `
      <summary>Controls</summary>
      <div class="bc-panel-body">
        <button data-a="new">New boulder</button>
        <button data-a="restart">Restart climb</button>
        <button data-a="pause">Pause</button>
        <button data-a="style">${s.getStyle() === "dots" ? "Solid view" : "Dot view"}</button>
        <button data-a="compare" hidden title="Replay this boulder with the same fall dice: heuristic first, then the trained policy">Compare</button>
        <div class="bc-seg"><span>Difficulty</span><div role="group" aria-label="Difficulty">${st}</div></div>
        <label>Roughness <input data-p="roughness" type="range" min="0" max="0.8" step="0.05" value="${l.roughness}"></label>
        <label>Elongation <input data-p="elongation" type="range" min="0.7" max="1.6" step="0.05" value="${l.elongation}"></label>
        <div class="bc-status" aria-live="polite"></div>
        <div class="bc-compare" hidden></div>
        <div class="bc-result" hidden></div>
      </div>`, i.appendChild($), w = $.querySelector(".bc-status"), C = $.querySelector(".bc-compare"), y = $.querySelector("[data-a=compare]"), $.addEventListener("click", (tt) => {
      const wt = tt.target, ot = wt.dataset.a;
      if (wt.dataset.d && N(wt.dataset.d, $), ot === "new" && Xt(), ot === "restart" && ae(), ot === "compare" && se(), ot === "style") {
        const A = s.getStyle() === "dots" ? "solid" : "dots";
        s.setStyle(A), wt.textContent = A === "dots" ? "Solid view" : "Dot view";
      }
      ot === "pause" && (v = !v, s.pauseCelebration(v), wt.textContent = v ? "Resume" : "Pause");
    }), $.addEventListener("change", (tt) => {
      const wt = tt.target, ot = wt.dataset.p;
      ot && (Dt(), l = { ...l, [ot]: Number(wt.value) }, vt(), At(800));
    });
  }
  const Pe = {
    newBoulder: Xt,
    restart: ae,
    dispose() {
      d = !0, R++, g == null || g.disconnect(), document.removeEventListener("visibilitychange", S), T = null, window.clearTimeout(_), s.dispose(), i.innerHTML = "", i.classList.remove("bc-root");
    }
  };
  return vt(), Z_(t.modelUrl).then(($) => {
    if (d) return;
    p = $, x(B());
    const st = Fr($) ? Y_($.meta) : null, tt = i.querySelector(".bc-result");
    st && tt && (tt.textContent = st, tt.hidden = !1), y && (y.hidden = !Fr($)), T || Tt(800);
  }), Pe;
}
export {
  Uc as DIFFICULTY_FALL_SCALE,
  $o as DOT_STYLE,
  h0 as mountBoulderClimber
};
