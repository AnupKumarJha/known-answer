// src/core/averaging-table.ts
var limit = 0.3826;
var means = [
  0.5219,
  0.4541,
  0.4309,
  0.4191,
  0.412,
  0.4072,
  0.4037,
  0.401,
  0.3991,
  0.3975,
  0.3961,
  0.395,
  0.3941,
  0.3932,
  0.3926,
  0.3919,
  0.3914,
  0.3909,
  0.3904,
  0.39,
  0.3896,
  0.3893,
  0.389,
  0.3888,
  0.3885,
  0.3883,
  0.3881,
  0.3879,
  0.3878,
  0.3876,
  0.3875,
  0.3873,
  0.3872,
  0.387,
  0.3869,
  0.3868,
  0.3867,
  0.3866,
  0.3865,
  0.3864,
  0.3863,
  0.3862,
  0.3861,
  0.386,
  0.3859,
  0.3859,
  0.3858,
  0.3857,
  0.3857,
  0.3856
];

// src/core/types.ts
var InputProblem = class extends Error {
  problem;
  constructor(code, rows, column) {
    super(code);
    this.problem = { code, rows, column, file: "input", stops: true };
  }
};
var version = "0.1.0";

// src/core/internal/required.ts
function required(value2) {
  if (value2 === null || value2 === void 0) throw new InputProblem("format");
  return value2;
}

// src/core/internal/geo.ts
var levels = [1, 0.1, 0.01, 1e-3];
var rad = Math.PI / 180;
var e2 = 0.00669437999014;
function dist(a, b, c, d) {
  const dl = ((d - b + 540) % 360 - 180) * rad, dy = (c - a) * rad, phi = (a + c) * rad / 2;
  if (Math.max(Math.abs(dl), Math.abs(dy)) > 3 * rad) {
    const h = Math.sin(dy / 2) ** 2 + Math.cos(a * rad) * Math.cos(c * rad) * Math.sin(dl / 2) ** 2;
    return 127420176e-1 * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  const w = 1 - e2 * Math.sin(phi) ** 2, N = 6378137 / Math.sqrt(w);
  return Math.hypot(N * (1 - e2) / w * dy, N * Math.cos(phi) * dl);
}
var diagonal = (a, c) => dist(a - c / 2, 0, a + c / 2, c);
var typical = (a, c) => {
  const s = Math.max(-90, a - c / 2), n = Math.min(90, a + c / 2), mid = (s + n) / 2;
  return 0.3989 * Math.sqrt(dist(s, 0, n, 0) * dist(mid, 0, mid, c));
};
var between = (a, b) => dist(...a, ...b);
function med(v) {
  if (!v.length) return NaN;
  const s = [...v].sort((a, b) => a - b), h = s.length >> 1;
  return s.length % 2 ? required(s[h]) : (required(s[h - 1]) + required(s[h])) / 2;
}
function pct(v, p) {
  if (!v.length) return NaN;
  return required([...v].sort((a, b) => a - b)[Math.floor(v.length * p)]);
}
var middle = (v) => [med(v.map((p) => p[0])), med(v.map((p) => p[1]))];
function cornerReach(latitude2, level) {
  const reach = [-1, 1].map(
    (k) => dist(latitude2, 0, Math.max(-90, Math.min(90, latitude2 + k * level / 2)), level / 2)
  );
  return Math.ceil(Math.max(...reach) * 1.00001);
}
function toSquare(latitude2, longitude2, level) {
  if (!levels.includes(level) || !(Math.abs(latitude2) <= 90 && Math.abs(longitude2) <= 180))
    throw new RangeError("Invalid grid");
  const round = (n) => Math.sign(n) * Math.round(Math.abs(n) * (1 / level) + 1e-11) * level;
  const a = round(latitude2), b = round(longitude2), places = levels.indexOf(level);
  return {
    latitude: a.toFixed(places),
    longitude: (b === 180 ? -180 : b).toFixed(places),
    uncertainty: cornerReach(a, level)
  };
}
function blurredAgain(copies, first2) {
  if (!Number.isInteger(copies) || copies < 1 || copies > 50 || !Number.isFinite(first2) || first2 < 0)
    throw new RangeError("Invalid range");
  return {
    aroundThePlace: first2 / Math.sqrt(copies),
    insideOneSquare: first2 * required(means[copies - 1]) / required(means[0]),
    sameEveryTime: first2
  };
}

// src/core/internal/projection.ts
var D = Math.PI / 180;
var k0 = 0.9996;
function coefficients(a = 6378137, f = 1 / 298.257223563) {
  const n = f / (2 - f), A = a / (1 + n) * (1 + n ** 2 / 4 + n ** 4 / 64);
  const al = [
    n / 2 - 2 * n ** 2 / 3 + 5 * n ** 3 / 16 + 41 * n ** 4 / 180,
    13 * n ** 2 / 48 - 3 * n ** 3 / 5 + 557 * n ** 4 / 1440,
    61 * n ** 3 / 240 - 103 * n ** 4 / 140,
    49561 * n ** 4 / 161280
  ];
  const be = [
    n / 2 - 2 * n ** 2 / 3 + 37 * n ** 3 / 96 - n ** 4 / 360,
    n ** 2 / 48 + n ** 3 / 15 - 437 * n ** 4 / 1440,
    17 * n ** 3 / 480 - 37 * n ** 4 / 840,
    4397 * n ** 4 / 161280
  ];
  const e = Math.sqrt(f * (2 - f));
  return { al, be, e, A };
}
var wgs = coefficients();
var clarke = coefficients(63782064e-1, 1 - Math.sqrt(1 - 676866e-8));
function toUtm(lat, lon, z = Math.min(60, Math.floor((lon + 180) / 6) + 1), historic = false) {
  if (lat < -80 || lat > 84) throw new RangeError("outside UTM");
  const { al, e, A } = historic ? clarke : wgs;
  const p = lat * D, l = (lon - (z * 6 - 183)) * D, t = Math.sinh(Math.atanh(Math.sin(p)) - e * Math.atanh(e * Math.sin(p)));
  const xi = Math.atan2(t, Math.cos(l)), et2 = Math.asinh(Math.sin(l) / Math.hypot(t, Math.cos(l)));
  let X = xi, Y = et2;
  for (let j = 1; j <= 4; j++) {
    X += required(al[j - 1]) * Math.sin(2 * j * xi) * Math.cosh(2 * j * et2);
    Y += required(al[j - 1]) * Math.cos(2 * j * xi) * Math.sinh(2 * j * et2);
  }
  return { zone: z, north: lat >= 0, e: 5e5 + k0 * A * Y, n: k0 * A * X + (lat < 0 ? 1e7 : 0) };
}
function fromUtm(z, north, E, N) {
  const { be, e, A } = wgs;
  const X = (N - (north ? 0 : 1e7)) / (k0 * A), Y = (E - 5e5) / (k0 * A);
  let xi = X, et2 = Y;
  for (let j = 1; j <= 4; j++) {
    xi -= required(be[j - 1]) * Math.sin(2 * j * X) * Math.cosh(2 * j * Y);
    et2 -= required(be[j - 1]) * Math.cos(2 * j * X) * Math.sinh(2 * j * Y);
  }
  const tp = Math.sin(xi) / Math.hypot(Math.sinh(et2), Math.cos(xi)), l = Math.atan2(Math.sinh(et2), Math.cos(xi));
  let t = tp;
  for (let i2 = 0; i2 < 6; i2++) {
    const s = Math.sinh(e * Math.atanh(e * t / Math.hypot(1, t))), tt = t * Math.hypot(1, s) - s * Math.hypot(1, t);
    t += (tp - tt) / Math.hypot(1, tt) * (1 + (1 - e * e) * t * t) / ((1 - e * e) * Math.hypot(1, t));
  }
  return [Math.atan(t) / D, l / D + z * 6 - 183];
}
var BAND = "CDEFGHJKLMNPQRSTUVWX";
var COL = ["ABCDEFGH", "JKLMNPQR", "STUVWXYZ"];
var ROW = "ABCDEFGHJKLMNPQRSTUV";
function utmBand(lat) {
  if (lat < -80 || lat > 84) throw new RangeError("outside UTM");
  return required(BAND[Math.min(BAND.length - 1, Math.floor((lat + 80) / 8))]);
}
function fromMgrs(z, b, sq, d) {
  const bi = BAND.indexOf(b), ri = ROW.indexOf(sq.charAt(1));
  if (bi < 0 || ri < 0 || z < 1 || z > 60) return null;
  const h = d.length / 2, s = 10 ** (5 - h), E = (required(COL[(z - 1) % 3]).indexOf(sq.charAt(0)) + 1) * 1e5 + (+d.slice(0, h) || 0) * s, r = (ri - (z % 2 ? 0 : 5) + 20) % 20 * 1e5 + (+d.slice(h) || 0) * s;
  if (E < 1e5) return null;
  const north = b >= "N", minLat = -80 + 8 * bi, base2 = toUtm(minLat, z * 6 - 183, z).n;
  let N = r;
  while (N < base2 - 1e5) N += 2e6;
  return { p: fromUtm(z, north, E + s / 2, N + s / 2), size: s };
}
function decodePlus(c) {
  const A32 = "23456789CFGHJMPQRVWX";
  c = c.toUpperCase().replace("+", "").replace(/0+$/, "");
  let la = -90, lo = -180, rl = 400, rn = 400;
  let i2 = 0;
  for (; i2 < Math.min(10, c.length); i2 += 2) {
    rl /= 20;
    rn /= 20;
    la += A32.indexOf(c.charAt(i2)) * rl;
    lo += A32.indexOf(c.charAt(i2 + 1)) * rn;
  }
  for (; i2 < c.length; i2++) {
    const v = A32.indexOf(c.charAt(i2));
    rl /= 5;
    rn /= 4;
    la += Math.floor(v / 4) * rl;
    lo += v % 4 * rn;
  }
  return { lat: [la, la + rl], lon: [lo, lo + rn] };
}
function decodeGeohash(h) {
  const B = "0123456789bcdefghjkmnpqrstuvwxyz";
  let a = [-90, 90], o2 = [-180, 180], ev = true;
  for (const c of h.toLowerCase()) {
    const v = B.indexOf(c);
    for (let k = 4; k >= 0; k--) {
      const r = ev ? o2 : a, m = (r[0] + r[1]) / 2;
      if (v >> k & 1) r[0] = m;
      else r[1] = m;
      ev = !ev;
    }
  }
  return { lat: a, lon: o2 };
}

// src/core/internal/coordinates.ts
var num = (s) => +s.replace(",", ".").replace(/\s/g, "");
var dec = (s) => (s.split(/[.,]/)[1] ?? "").length;
var NS = "N|S|NORTH|SOUTH|NORTE|SUR|SUL";
var EW = "E|W|O|EAST|WEST|ESTE|OESTE|LESTE";
var sgn = (h) => /^(S|W|O)/i.test(h) && !/^(NORTE)/i.test(h) ? -1 : 1;
var DEG = "(?:\\s*[\xB0\xBAd\u02DA]\\s*|\\s*deg(?:rees|\\.)?\\s*|\\s*grados?\\s*|\\s*graus?\\s*|[\\s:]+)";
var MIN = "(?:\\s*['\u2032\u2019\xB4]\\s*|\\s*min(?:utes|utos|\\.)?\\s*|\\s*m\\s+|[\\s:]+)";
var SEC = `(?:\\s*["\u2033\u201D]\\s*|\\s*''\\s*|\\s*sec(?:onds|\\.)?\\s*|\\s*seg(?:undos|\\.)?\\s*|\\s*)`;
var ANG = `(\\d{1,3}(?:[.,]\\d+)?)(?:${DEG}(\\d{1,2}(?:[.,]\\d+)?)(?:${MIN}(\\d{1,2}(?:[.,]\\d+)?))?)?(?:${SEC}|${MIN}|${DEG})`;
var dms = new RegExp(`(?<![\\d.])${ANG}\\s*(${NS})(?![A-Z])[\\s,;/|]*${ANG}\\s*(${EW})\\b`, "gi");
var dmsPre = new RegExp(`\\b(${NS})\\s*${ANG}[\\s,;/|]*(${EW})\\s*${ANG}`, "gi");
var val = (d, m, s) => num(d) + (m ? num(m) / 60 : 0) + (s ? num(s) / 3600 : 0);
var hw = (d, m, s) => s ? 0.5 / 3600 / 10 ** dec(s) : m ? 0.5 / 60 / 10 ** dec(m) : 0.5 / 10 ** dec(d);
var ok = (la, lo) => Math.abs(la) <= 90 && Math.abs(lo) <= 180 && !(la === 0 && lo === 0);
var LABEL = "(?:lon(?:g(?:itude?)?)?|lat(?:itude?)?|[xy]|and|y|e|et|und)\\.?\\s*[=:]?\\s*";
var SPLIT = `\\s*(?:[\xB0\xBA]\\s*)?(?:[;\\s/|()]|,(?=\\s)|(?=,))\\s*`;
var decimals = new RegExp(
  `(?<![\\d.,/-])([+-]?\\d{1,3}[.]\\d{3,})${SPLIT},?\\s*(?:${LABEL})?([+-]?\\s?\\d{1,3}[.]\\d{3,})(?![\\d.])`,
  "gi"
);
var commas = new RegExp(
  `(?<![\\d.,])([+-]?\\d{1,3},\\d{3,})${SPLIT}(?:${LABEL})?([+-]?\\d{1,3},\\d{3,})(?![\\d,])`,
  "gi"
);
var AXIS = "(?:[xyen]|este|norte|east(?:ing)?|north(?:ing)?|leste)\\.?\\s*[=:]?\\s*";
var METRES = "([1-9]\\d{5,6}(?:[.,]\\d+)?)(?!\\d|[.,]\\d)\\s*(?:m\\.?\\s*)?(?:(?:[en]|este|norte|easting|northing)\\b)?";
var planar = new RegExp(
  `(?<![\\d.,])(?:\\b${AXIS})?${METRES}[\\s,;/|()]*(?:(?:and|y)\\s+)?(?:${AXIS})?(?<=[^\\d])${METRES}`,
  "gi"
);
var clockwork = (a, b) => /^\d\d(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])$/.test(a) && /^(?:[01]\d|2[0-3])[0-5]\d[0-5]\d$/.test(b);
function unescaped(t) {
  if (!/https?:|maps/i.test(t) || !/%[0-9a-f]{2}|\+/i.test(t)) return t;
  try {
    return decodeURIComponent(t.replaceAll("+", " "));
  } catch {
    return t;
  }
}
function scan(raw) {
  const plain = find(raw), link = unescaped(raw);
  return plain.length || link === raw ? plain : find(link);
}
function find(t) {
  const out = [], put = (kind, lat, lon, h, text2) => {
    if (ok(lat, lon) && !out.some((o2) => Math.abs(o2.lat - lat) < 1e-4 && Math.abs(o2.lon - lon) < 1e-4))
      out.push({ kind, lat, lon, half: h, text: text2 });
  };
  let m;
  t = digits(t).replaceAll("_", " ").replace(/\.(jpe?g|csv|tsv)$/i, "");
  for (m of t.matchAll(/\bgeo:(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)/gi))
    put("geo", +(m[1] ?? ""), +(m[2] ?? ""), 0.5 / 10 ** dec(m[2] ?? ""), m[0]);
  for (m of t.matchAll(
    /(?:@|\/(?:place|search|dir)\/|[?&](?:q|ll|query|center|sll|daddr|destination)=(?:loc:)?|!3d)\s*([+-]?\d{1,2}\.\d+)(?:,|%2C|!4d)[+\s]*(-?\d{1,3}\.\d+)/gi
  ))
    put("map link", +(m[1] ?? ""), +(m[2] ?? ""), 0.5 / 10 ** dec(m[2] ?? ""), m[0]);
  for (m of t.matchAll(/#map=[\d.]+\/(-?\d{1,2}\.\d+)\/(-?\d{1,3}\.\d+)/gi))
    put("map link", +(m[1] ?? ""), +(m[2] ?? ""), 0.5 / 10 ** dec(m[2] ?? ""), m[0]);
  for (m of t.matchAll(/mlat=(-?\d{1,2}\.\d+)&(?:amp;)?mlon=(-?\d{1,3}\.\d+)/gi))
    put("map link", +(m[1] ?? ""), +(m[2] ?? ""), 0.5 / 10 ** dec(m[2] ?? ""), m[0]);
  for (m of t.matchAll(
    /\b(?:POINT|POLYGON|LINESTRING|MULTIPOINT|MULTIPOLYGON|MULTILINESTRING)\s*(?:Z|M|ZM)?\s*\(([^A-Z]*)\)/gi
  )) {
    const p = [...(m[1] ?? "").matchAll(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)].map(
      (x2) => [+(x2[1] ?? ""), +(x2[2] ?? "")]
    );
    if (p.length) {
      const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      put("WKT", (y0 + y1) / 2, (x0 + x1) / 2, Math.max((x1 - x0) / 2, (y1 - y0) / 2), m[0]);
    }
  }
  for (m of t.matchAll(/(?<![\d.])([+-]\d{2}(?:\.\d+)?)([+-]\d{3}(?:\.\d+)?)(?=[+\-/CRS]|$)/g))
    put("ISO 6709", +(m[1] ?? ""), +(m[2] ?? ""), 0.5 / 10 ** dec(m[2] ?? ""), m[0]);
  for (m of t.matchAll(/\b(\d{1,2})\s?([C-HJ-NP-X])\s?([A-HJ-NP-Z][A-HJ-NP-V])\s?(\d{2,5})\s?(\d{2,5})\b/g))
    if ((m[4] ?? "").length === (m[5] ?? "").length && +(m[1] ?? "") >= 1 && +(m[1] ?? "") <= 60) {
      const r = fromMgrs(+(m[1] ?? ""), m[2] ?? "", m[3] ?? "", (m[4] ?? "") + (m[5] ?? ""));
      if (r) put("MGRS", ...r.p, r.size / 2 / 111e3, m[0]);
    }
  for (m of t.matchAll(
    /\b(\d{1,2})\s?([C-HJ-NP-X])\s?([A-HJ-NP-Z][A-HJ-NP-V])\s?(\d{4}|\d{6}|\d{8}|\d{10})\b/g
  ))
    if (+(m[1] ?? "") >= 1 && +(m[1] ?? "") <= 60) {
      const r = fromMgrs(+(m[1] ?? ""), m[2] ?? "", m[3] ?? "", m[4] ?? "");
      if (r) put("MGRS", ...r.p, r.size / 2 / 111e3, m[0]);
    }
  for (m of t.matchAll(
    /\b(?:UTM\s*)?(?:zone|zona|huso)?\s*(\d{1,2})\s?([C-HJ-NP-X])?[\s,:;]*(?:X|E|easting|este)?\s*[=:]?\s*0?(\d{6}(?:[.,]\d+)?)\s*(?:m?\s?(?:easting|este|E))?[\s,;/]+(?:Y|N|northing|norte)?\s*[=:]?\s*(\d{6,7}(?:[.,]\d+)?)(?!\d|[.,]\d)(?:\s*m?\s?(?:northing|norte|N)\b)?/gi
  )) {
    const z = +(m[1] ?? ""), E = num(m[3] ?? ""), N = num(m[4] ?? "");
    if (z < 1 || z > 60 || E < 1e5 || E > 9e5 || N > 1e7 || !m[2]) continue;
    const L = (m[2] ?? "").toUpperCase(), north = L === "S" ? null : L >= "N";
    put("UTM", ...fromUtm(z, north ?? N < 55e5, E, N), 0.5 / 111e3, m[0]);
    if (north === null) {
      put("UTM", ...fromUtm(z, N >= 55e5, E, N), 0.5 / 111e3, m[0]);
    }
  }
  for (m of t.matchAll(
    /\b(?:maps\.app\.goo\.gl|goo\.gl\/maps|(?:map\.)?what3words\.com|w3w\.co|osm\.org\/go)\/[^\s"'<>)]+/gi
  ))
    out.push({ kind: "link", lat: NaN, lon: NaN, half: NaN, text: m[0] });
  if (!out.some((o2) => o2.kind === "UTM" || o2.kind === "MGRS"))
    for (m of t.matchAll(planar)) {
      const [a, b] = [m[1] ?? "", m[2] ?? ""];
      const easting = [a, b].some((x2) => num(x2) >= 166e3 && num(x2) <= 834e3);
      if (clockwork(a, b) || !easting && !/(?:^|[\d\s(.,;])[xyen]/i.test(m[0].replace(/\b(?:and|y)\s/gi, "")))
        continue;
      out.push({ kind: "metres", lat: NaN, lon: NaN, half: NaN, text: m[0] });
    }
  for (m of t.matchAll(
    /\b([23456789CFGHJMPQRV][23456789CFGHJMPQRVWX]{7}\+[23456789CFGHJMPQRVWX]{2,7})\b/gi
  )) {
    const r = decodePlus(m[1] ?? "");
    put("Plus code", (r.lat[0] + r.lat[1]) / 2, (r.lon[0] + r.lon[1]) / 2, (r.lat[1] - r.lat[0]) / 2, m[0]);
  }
  for (m of t.matchAll(/\bgeohash\W{1,3}([0-9b-hjkmnp-z]{5,12})\b/gi)) {
    const r = decodeGeohash(m[1] ?? "");
    put("geohash", (r.lat[0] + r.lat[1]) / 2, (r.lon[0] + r.lon[1]) / 2, (r.lat[1] - r.lat[0]) / 2, m[0]);
  }
  for (m of t.matchAll(dms))
    put(
      "degrees",
      sgn(m[4] ?? "") * val(m[1] ?? "", m[2] ?? "", m[3] ?? ""),
      sgn(m[8] ?? "") * val(m[5] ?? "", m[6] ?? "", m[7] ?? ""),
      Math.min(hw(m[1] ?? "", m[2] ?? "", m[3] ?? ""), hw(m[5] ?? "", m[6] ?? "", m[7] ?? "")),
      m[0]
    );
  for (m of t.matchAll(dmsPre))
    put(
      "degrees",
      sgn(m[1] ?? "") * val(m[2] ?? "", m[3] ?? "", m[4] ?? ""),
      sgn(m[5] ?? "") * val(m[6] ?? "", m[7] ?? "", m[8] ?? ""),
      Math.min(hw(m[2] ?? "", m[3] ?? "", m[4] ?? ""), hw(m[6] ?? "", m[7] ?? "", m[8] ?? "")),
      m[0]
    );
  function decimalPair(match2, kind) {
    const a = match2[1] ?? "", b = match2[2] ?? "";
    const reverse = Math.abs(num(a)) > 90;
    put(kind, num(reverse ? b : a), num(reverse ? a : b), 0.5 / 10 ** Math.min(dec(a), dec(b)), match2[0]);
  }
  for (m of t.matchAll(decimals)) decimalPair(m, "decimal");
  for (m of t.matchAll(commas)) decimalPair(m, "decimal comma");
  for (m of t.matchAll(
    /lon(?:g(?:itud(?:e)?)?)?\.?[ :=]+([+-]?\d{1,3}[.,]\d{2,})[°º\s,;()[\]/|&]+lat(?:itud(?:e)?)?[ :=]+([+-]?\d{1,2}[.,]\d{2,})/gi
  ))
    put("label", num(m[2] ?? ""), num(m[1] ?? ""), 0.5 / 10 ** dec(m[1] ?? ""), m[0]);
  for (m of t.matchAll(
    /lat(?:itud(?:e)?)?\.?[ :=]+([+-]?\d{1,2}[.,]\d{2,})[°º\s,;()[\]/|&]+lon(?:g(?:itud(?:e)?)?)?[ :=]+([+-]?\d{1,3}[.,]\d{2,})/gi
  ))
    put("label", num(m[1] ?? ""), num(m[2] ?? ""), 0.5 / 10 ** dec(m[2] ?? ""), m[0]);
  return out.filter(
    (o2) => o2.kind === "decimal" ? !/(?:weight|ratio)\s+[+-]?\d+\.\d+[,/ ]+\d+\.\d+(?:\s*(?:kg|g))?$/i.test(t) && !/^\d\.\d+ \d\.\d+$/.test(t) : o2.kind !== "degrees" || !/^Quadrat/i.test(t)
  );
}
var digits = (v) => v.replace(/[०-९٠-٩۰-۹]/g, (x2) => String(x2.charCodeAt(0) - (x2 >= "\u0966" ? 2406 : x2 >= "\u06F0" ? 1776 : 1632))).replaceAll("\u2212", "-").replace(/[\u00a0\u202f]/g, " ");
function axis(raw) {
  const t = digits(raw).trim().replace(",", ".").replace(/°$/, "");
  if (/^[+-]?\d+(?:\.\d+)?$/.test(t)) return Number(t);
  const m = new RegExp(`^${ANG}\\s*(${NS}|${EW})$`, "i").exec(t);
  if (m && !(+(m[2] ?? "") >= 60 || +(m[3] ?? "") >= 60))
    return sgn(m[4] ?? "") * val(m[1] ?? "", m[2] ?? "", m[3] ?? "");
  const pre = new RegExp(`^(${NS}|${EW})\\s*${ANG}$`, "i").exec(t);
  return pre && !(+(pre[3] ?? "") >= 60 || +(pre[4] ?? "") >= 60) ? sgn(pre[1] ?? "") * val(pre[2] ?? "", pre[3] ?? "", pre[4] ?? "") : NaN;
}
var geographicKey = (key) => /^(spatial|bbox|geometry|coordinates|(?:decimal|gps)?(?:latitude|longitude)|lat|lon|lng)$/i.test(key);
function hasGeography(text2) {
  try {
    const stack = [JSON.parse(text2)];
    while (stack.length) {
      const v = stack.pop();
      if (!v || typeof v !== "object") continue;
      for (const [key, value2] of Object.entries(v)) {
        if (geographicKey(key)) return true;
        if (typeof value2 === "object") stack.push(value2);
      }
    }
  } catch {
  }
  return false;
}

// src/core/internal/locality.ts
function distanceError(d) {
  const f = d % 1;
  if (f === 0.5) return 0.25;
  if (f === 0.25 || f === 0.75) return 0.125;
  if (f) return 0.5 / 10 ** (String(d).split(".")[1]?.length ?? 1);
  return d >= 100 && d % 10 === 0 ? d >= 1e3 && d % 100 === 0 ? 50 : 5 : 0.5;
}
var heading = (d) => 45 / 2 ** (d.length - 1);
var fullWords = {
  north: "N",
  norte: "N",
  south: "S",
  sur: "S",
  sul: "S",
  east: "E",
  este: "E",
  leste: "E",
  west: "W",
  oeste: "W",
  northeast: "NE",
  noreste: "NE",
  nordeste: "NE",
  northwest: "NW",
  noroeste: "NW",
  southeast: "SE",
  sureste: "SE",
  sudeste: "SE",
  southwest: "SW",
  suroeste: "SW",
  sudoeste: "SW"
};
var dir3 = "NNE|NNW|NNO|ENE|ESE|SSE|SSW|SSO|WNW|WSW|ONO|OSO";
var dir2Any = "NE|NW|SW";
var dir2Upper = "NO|SE|SO";
var dir1Upper = "N|S|E|W|O";
var words = Object.keys(fullWords).join("|");
function offset(text2) {
  const pattern = new RegExp(
    `(\\d+(?:[.,]\\d+)?)\\s*(km|mi|m)\\s+(?:(?:al|ao|a|to the)\\s+)?(${words}|${dir3}|${dir2Any}|${dir2Upper}|${dir1Upper})\\b`,
    "gi"
  );
  const parts2 = [...text2.matchAll(pattern)].map((m) => {
    const raw = required(m[3]), lower2 = raw.toLowerCase();
    if (!(lower2 in fullWords)) {
      const up = raw.toUpperCase();
      if (up.length <= 2 && /^(N|S|E|W|O|NO|SE|SO)$/.test(up) && raw !== up) return null;
    }
    const d = Number(required(m[1]).replace(",", ".")), unit = required(m[2]).toLowerCase(), scale2 = unit === "km" ? 1e3 : unit === "mi" ? 1609.344 : 1;
    const dir = fullWords[lower2] ?? raw.toUpperCase();
    return { dir, d: d * scale2, error: distanceError(d) * scale2 };
  }).filter((x2) => x2 !== null);
  const [a, b] = parts2;
  if (!a) return null;
  const across = b && /^[NS]$/.test(a.dir) !== /^[NS]$/.test(b.dir);
  return {
    ...a,
    half: across ? Math.hypot(a.error, b.error) : Math.hypot(a.error, 2 * a.d * Math.sin(heading(a.dir) * Math.PI / 360))
  };
}

// src/core/internal/neighbourhood.ts
function group(items, key) {
  const map = /* @__PURE__ */ new Map();
  for (const item of items) {
    const k = key(item);
    if (!k) continue;
    let list = map.get(k);
    if (!list) {
      list = [];
      map.set(k, list);
    }
    list.push(item);
  }
  return map;
}
function thin(a, n) {
  return a.length <= n ? a : Array.from({ length: n }, (_, i2) => required(a[Math.floor(i2 * a.length / n)]));
}
function lower(a, value2, n) {
  let l = 0, h = a.length;
  while (l < h) {
    const m = l + h >> 1;
    if (value2(required(a[m])) < n) l = m + 1;
    else h = m;
  }
  return l;
}
var centre = (rows) => middle(rows.map((r) => required(r.p)));
var precision = (r) => r.u || Math.max(1, r.precision / 2);
function neighbourhood(hidden, open, side, out) {
  const grid2 = group(
    open,
    (r) => `${Math.floor(required(r.p)[0] / side)}/${Math.floor(required(r.p)[1] / side)}`
  );
  const published = new Set(hidden);
  const cache = /* @__PURE__ */ new Map();
  function region(r) {
    if (!r.p) return open;
    const raw = published.has(r), [a, b] = raw ? r.p : r.p.map((x2) => Math.round(x2 / side) * side);
    const key = `${a}/${b}`;
    let found = cache.get(key);
    if (!found) {
      found = [];
      const rad2 = diagonal(a, side) * 0.5;
      const span = Math.min(180 / side, Math.ceil(1 / Math.cos(a * Math.PI / 180)));
      if (span > 8 || Math.abs(b) > 180 - side * span)
        found = open.filter((j) => between([a, b], required(j.p)) <= rad2);
      else
        for (let y = -1; y <= 1; y++)
          for (let x2 = -span; x2 <= span; x2++) {
            const list = grid2.get(`${Math.floor(a / side) + y}/${Math.floor(b / side) + x2}`);
            if (list) {
              for (const j of list) if (between([a, b], required(j.p)) <= rad2) found.push(j);
            }
          }
      if (cache.size > 1200) cache.clear();
      cache.set(key, found);
    }
    return found;
  }
  const floor = /* @__PURE__ */ new Map();
  const base2 = (r) => typical(r.p?.[0] ?? 20, side);
  function baseline(r) {
    const cached2 = floor.get(r);
    if (cached2 !== void 0) return cached2;
    const rows = thin(
      region(r).filter((j) => j !== r),
      300
    );
    const n = rows.length ? between(required(r.p), centre(rows)) : base2(r);
    floor.set(r, n);
    return n;
  }
  const spreads = /* @__PURE__ */ new Map();
  for (const r of hidden) {
    if (!r.p) {
      floor.set(r, Infinity);
      continue;
    }
    const js = region(r);
    if (js.length < 3) {
      floor.set(r, base2(r));
      continue;
    }
    const key = r.p.join("/");
    let stats = spreads.get(key);
    if (!stats) {
      const sample = thin(js, 200), p = centre(sample), errors = sample.map((j) => between(p, required(j.p)));
      const resolution = Math.max(1, med(sample.map((j) => j.precision / 2)));
      stats = {
        w: Math.max(resolution, med(errors)),
        nine: Math.max(resolution, pct(errors, 0.9)),
        q: pct(errors, 0.75),
        p
      };
      spreads.set(key, stats);
    }
    floor.set(r, Math.min(base2(r), stats.w));
    if (stats.w <= 0.5 * base2(r) && stats.q <= base2(r))
      out.push({
        row: r,
        d: 4,
        reason: "surroundings",
        keys: [],
        fix: "grid",
        severity: "leak",
        count: js.length,
        ...stats
      });
  }
  const nearby = (r, j) => {
    if (!r.p) return true;
    const c = published.has(r) ? r.p : r.p.map((x2) => Math.round(x2 / side) * side);
    return between(c, required(j.p)) <= diagonal(c[0], side) * 0.625;
  };
  return { floor, base: base2, baseline, nearby, region };
}

// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o2 = p / 8 | 0;
  return (d[o2] | d[o2 + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o2 = p / 8 | 0;
  return (d[o2] | d[o2 + 1] << 8 | d[o2 + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
  var noBuf = !buf, fst = st.i;
  var resize = noBuf || fst != 2;
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  if (!sl || final && !lm)
    return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms2 = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add2 = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add2 = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms2], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add2;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final && (resize || bt < buf.length));
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits = function(d, p, v) {
  v <<= p & 7;
  var o2 = p / 8 | 0;
  d[o2] |= v;
  d[o2 + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
  v <<= p & 7;
  var o2 = p / 8 | 0;
  d[o2] |= v;
  d[o2 + 1] |= v >> 8;
  d[o2 + 2] |= v >> 16;
};
var hTree = function(d, mb) {
  var t = [];
  for (var i2 = 0; i2 < d.length; ++i2) {
    if (d[i2])
      t.push({ s: i2, f: d[i2] });
  }
  var s = t.length;
  var t2 = t.slice();
  if (s <= 1) {
    var c = s && t[0].s;
    var v = new u8(c + 1);
    v[c] = 1;
    return { t: v, l: 1 };
  }
  t.sort(function(a, b) {
    return a.f - b.f;
  });
  t.push({ s: -1, f: 25001 });
  var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
  t[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t[t[i0].f < t[i22].f ? i0++ : i22++];
    r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
    t[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t2[0].s;
  for (var i2 = 1; i2 < s; ++i2) {
    if (t2[i2].s > maxSym)
      maxSym = t2[i2].s;
  }
  var tr = new u16(maxSym + 1);
  var mbt = ln(t[i1 - 1], tr, 0);
  if (mbt > mb) {
    var i2 = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t2.sort(function(a, b) {
      return tr[b.s] - tr[a.s] || a.f - b.f;
    });
    for (; i2 < s; ++i2) {
      var i2_1 = t2[i2].s;
      if (tr[i2_1] > mb) {
        dt += cst - (1 << mbt - tr[i2_1]);
        tr[i2_1] = mb;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t2[i2].s;
      if (tr[i2_2] < mb)
        dt -= 1 << mb - tr[i2_2]++ - 1;
      else
        ++i2;
    }
    for (; i2 >= 0 && dt; --i2) {
      var i2_3 = t2[i2].s;
      if (tr[i2_3] == mb) {
        --tr[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr), l: mbt };
};
var ln = function(n, l, d) {
  return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i2 = 1; i2 <= s; ++i2) {
    if (c[i2] == cln && i2 != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i2];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
};
var clen = function(cf, cl) {
  var l = 0;
  for (var i2 = 0; i2 < cl.length; ++i2)
    l += cf[i2] * cl[i2];
  return l;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o2 = shft(pos + 2);
  out[o2] = s;
  out[o2 + 1] = s >> 8;
  out[o2 + 2] = out[o2] ^ 255;
  out[o2 + 3] = out[o2 + 1] ^ 255;
  for (var i2 = 0; i2 < s; ++i2)
    out[o2 + i2 + 4] = dat[i2];
  return (o2 + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
  var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i2 = 0; i2 < lclt.length; ++i2)
    ++lcfreq[lclt[i2] & 31];
  for (var i2 = 0; i2 < lcdt.length; ++i2)
    ++lcfreq[lcdt[i2] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i2 = 0; i2 < nlcc; ++i2)
      wbits(out, p + 3 * i2, lct[clim[i2]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i2 = 0; i2 < clct.length; ++i2) {
        var len = clct[i2] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm = fdm, dl = fdt;
  }
  for (var i2 = 0; i2 < li; ++i2) {
    var sym = syms[i2];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm[dst]), p += dl[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z == null ? dat.length : st.z;
  var o2 = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o2.subarray(pre, o2.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7, wi = st.w || 0;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i3) {
      return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, bs = wi;
    for (; i2 + 2 < s; ++i2) {
      var hv = hsh(i2);
      var imod = i2 & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i2) {
        var rem = s - i2;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
          li = lc_1 = eb = 0, bs = i2;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i2 - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i2);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i2 + l] == dat[i2 + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i2 - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
          var lin = revfl[l] & 31, din = revfd[d] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i2 + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i2];
          ++lf[dat[i2]];
        }
      }
    }
    for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
      syms[li++] = dat[i2];
      ++lf[dat[i2]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i2;
    }
  } else {
    var z = Math.max(s, wi + lst);
    for (var i2 = wi; i2 < z; i2 += 65535) {
      var e = i2 + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i2, e));
    }
    st.i = s;
  }
  return slc(o2, 0, pre + shft(pos) + post);
};
var crct = /* @__PURE__ */ (function() {
  var t = new Int32Array(256);
  for (var i2 = 0; i2 < 256; ++i2) {
    var c = i2, k = 9;
    while (--k)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t[i2] = c;
  }
  return t;
})();
var crc = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i2 = 0; i2 < d.length; ++i2)
        cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg = function(a, b) {
  var o2 = {};
  for (var k in a)
    o2[k] = a[k];
  for (var k in b)
    o2[k] = b[k];
  return o2;
};
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
var wbytes = function(d, b, v) {
  for (; v; ++b)
    d[b] = v, v >>>= 8;
};
var wbytes8 = function(d, b, v) {
  for (; v; ++b)
    v -= d[b] = v % 256, v /= 256;
};
function deflateSync(data2, opts) {
  return dopt(data2, opts || {}, 0, 0);
}
function inflateSync(data2, opts) {
  return inflt(data2, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
var fltn = function(d, p, t, o2) {
  for (var k in d) {
    var val2 = d[k], n = p + k, op = o2;
    if (Array.isArray(val2))
      op = mrg(o2, val2[1]), val2 = val2[0];
    if (ArrayBuffer.isView(val2))
      t[n] = [val2, op];
    else {
      t[n += "/"] = [new u8(0), op];
      fltn(val2, n, t, o2);
    }
  }
};
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r = "", i2 = 0; ; ) {
    var c = d[i2++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i2 + eb > d.length)
      return { s: r, r: slc(d, i2 - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
  }
};
function strToU8(str, latin1) {
  if (latin1) {
    var ar_1 = new u8(str.length);
    for (var i2 = 0; i2 < str.length; ++i2)
      ar_1[i2] = str.charCodeAt(i2);
    return ar_1;
  }
  if (te)
    return te.encode(str);
  var l = str.length;
  var ar = new u8(str.length + (str.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i2 = 0; i2 < l; ++i2) {
    if (ai + 5 > ar.length) {
      var n = new u8(ai + 8 + (l - i2 << 1));
      n.set(ar);
      ar = n;
    }
    var c = str.charCodeAt(i2);
    if (c < 128 || latin1)
      w(c);
    else if (c < 2048)
      w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + ((c & 1023) << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else
      w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai);
}
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i2 = 0; i2 < dat.length; i2 += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
    if (r.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var dzs = function(d, u, c) {
  return u ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
};
var rzd = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
};
var zh = function(d, b, c) {
  var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c), es = b + 46 + fnl;
  var _a2 = z64hs(d, es, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
  return [b2(d, b + 10), rzd(b4(d, b + 12)), sc, su, fn, es + efl + b2(d, b + 32), b4(d, b + 38), off];
};
var z64hs = function(d, b, l, sc, su, off) {
  var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
  var nf = nsc + nsu + noff;
  if (nf) {
    for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
      if (b2(d, b) == 1) {
        return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
      }
    }
  }
  return [sc, su, off, 0];
};
var exfl = function(ex) {
  var le = 0;
  if (ex) {
    for (var k in ex) {
      var l = ex[k].length;
      le += l + 4;
    }
  }
  if (le > 65535)
    err(9);
  return le;
};
var z64es = function(su, sc, lh) {
  return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
};
var wzh = function(d, b, f, fn, u, c, ce, co) {
  var fl2 = fn.length, col = co && co.length;
  var ex = f.extra, su = f.size;
  if (ex && ex[1])
    err(9);
  wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
  if (ce >= 0)
    d[b++] = 20, d[b++] = f.os;
  d[b] = 20, b += 2;
  d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
  d[b++] = f.compression, d[b++] = f.compression >> 8;
  var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
  if (y < 0 || y > 119)
    err(10);
  wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c >= 0) {
    var z64s = z64es(su, c, ce);
    if (z64s) {
      var z64e = new u8(z64s - 4);
      ex = mrg(ex || {}, { 1: z64e });
      wbytes8(z64e, 0, su);
      wbytes8(z64e, 8, c);
      if (ce >= 0) {
        wbytes8(z64e, 16, ce);
        ce = 4294967295;
      }
      su = c = 4294967295;
    }
    wbytes(d, b, f.crc);
    wbytes(d, b + 4, c);
    wbytes(d, b + 8, su);
  }
  wbytes(d, b + 12, fl2);
  wbytes(d, b + 14, exfl(ex)), b += 16;
  if (ce >= 0) {
    wbytes(d, b, col);
    wbytes(d, b + 6, f.attrs);
    wbytes(d, b + 10, ce), b += 14;
  }
  d.set(fn, b);
  b += fl2;
  for (var k in ex) {
    var exf = ex[k], l = exf.length;
    wbytes(d, b, +k);
    wbytes(d, b + 2, l);
    d.set(exf, b + 4), b += 4 + l;
  }
  if (col)
    d.set(co, b), b += col;
  return b;
};
var zfl = function(c, e) {
  return c > 65535 || e > 4294967295 ? 98 : 22;
};
var wzf = function(o2, b, p, c, d, e) {
  if (c > 65535 || e > 4294967295) {
    wbytes(o2, b, 101075792);
    o2[b + 4] = 44;
    o2[b + 12] = o2[b + 14] = 45;
    wbytes8(o2, b + 24, c);
    wbytes8(o2, b + 32, c);
    wbytes8(o2, b + 40, d);
    wbytes8(o2, b + 48, e);
    wbytes(o2, b + 56, 117853008);
    wbytes8(o2, b + 64, b + p);
    o2[b + 72] = 1;
    c = 65535, d = e = 4294967295, b += 76;
  }
  wbytes(o2, b, 101010256);
  wbytes(o2, b + 8, c);
  wbytes(o2, b + 10, c);
  wbytes(o2, b + 12, d);
  wbytes(o2, b + 16, e);
};
function zipSync(data2, opts) {
  if (!opts)
    opts = {};
  var r = /* @__PURE__ */ Object.create(null);
  var files2 = [];
  fltn(data2, "", r, opts);
  var o2 = 0;
  var tot = 0;
  for (var fn in r) {
    var _a2 = r[fn], file = _a2[0], p = _a2[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
    var exl = exfl(p.extra);
    if (s > 65535)
      err(11);
    if (ms > 65535)
      err(15);
    var d = compression ? deflateSync(file, p) : file, l = d.length;
    var c = crc();
    c.p(file);
    files2.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o: o2,
      compression
    }));
    var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
    tot += linc + 46 + s + exl + z64es(file.length, l, o2) + ms;
    o2 += linc;
  }
  var out = new u8(tot + zfl(files2.length, o2)), oe = o2, cdl = tot - o2;
  for (var i2 = 0; i2 < files2.length; ++i2) {
    var f = files2[i2];
    out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
    o2 = wzh(out, o2, f, f.f, f.u, f.c.length, f.o, f.m);
  }
  wzf(out, o2, 0, files2.length, cdl, oe);
  return out;
}
function unzipSync(data2, opts) {
  var files2 = /* @__PURE__ */ Object.create(null);
  var l = data2.length;
  var e = l - 22;
  for (; b4(data2, e) != 101010256; --e) {
    if (e < 0 || l - e > 65558)
      err(13);
  }
  ;
  var c = b2(data2, e + 8);
  var o2 = b4(data2, e + 16);
  if (b4(data2, e - 20) == 117853008) {
    var ze = b8(data2, e - 12);
    if (b4(data2, ze) == 101075792) {
      c = b4(data2, ze + 32);
      o2 = b8(data2, ze + 48);
    }
  }
  if (!c)
    return files2;
  var fltr = opts && opts.filter;
  var fnd = opts && opts.filenameDecoder;
  for (var i2 = 0; i2 < c; ++i2) {
    var _a2 = zh(data2, o2, fnd), c_1 = _a2[0], mtm = _a2[1], sc = _a2[2], su = _a2[3], fn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b = slzh(data2, off);
    o2 = no;
    if (o2 > l || b + sc > l || c_1 == 8 && su > sc * 1032)
      err(13);
    if (!fltr || fltr({
      name: fn,
      compression: c_1,
      mtime: mtm,
      attrs: ea,
      size: sc,
      originalSize: su
    })) {
      if (!c_1)
        files2[fn] = slc(data2, b, b + sc);
      else if (c_1 == 8)
        files2[fn] = inflateSync(data2.subarray(b, b + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_1);
    }
  }
  return files2;
}

// src/core/internal/read/archive.ts
var base = (s) => (s.split(/[\\/]/).at(-1) ?? "").toLowerCase();
function validate(name) {
  if (!name || /[:\\\0]|^\/|(?:^|\/)\.\.(?:\/|$)|(?:^|\/)(__proto__|constructor|prototype)(?:\/|$)/.test(name))
    throw new InputProblem("path");
}
function unpack(file) {
  let total = 0, count = 0;
  try {
    const data2 = unzipSync(file.bytes, {
      filter: (f) => {
        validate(f.name);
        total += f.originalSize;
        if (++count > 1e4 || total > 1e9 || total > file.bytes.length * 200) throw new InputProblem("size");
        return !f.name.endsWith("/");
      }
    });
    return Object.entries(data2).map(([name, bytes]) => ({ name, bytes }));
  } catch (e) {
    if (e instanceof InputProblem) throw e;
    throw new InputProblem("package");
  }
}
var zip = (files2) => zipSync(Object.fromEntries(files2.map((f) => [f.name, f.bytes])), { mtime: new Date(2e3, 0, 1) });
var attr = (s, key, fallback2 = "") => new RegExp(`\\b${key}\\s*=\\s*["']([^"']*)`).exec(s)?.[1]?.replaceAll("\\t", "	").replaceAll("&quot;", '"') ?? fallback2;
function metadata(xml) {
  const result = [];
  for (const m of xml.replaceAll(/<(\/?)\w+:/g, "<$1").matchAll(/<(core|extension)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    const [, type, head = "", body = ""] = m, fields2 = [], defaults = /* @__PURE__ */ Object.create(null);
    const id = Number(attr(/<(?:coreid|id)\b[^>]*>/.exec(body)?.[0] ?? "", "index", "0"));
    if (!Number.isInteger(id) || id < 0 || id >= 4096) throw new InputProblem("package");
    fields2[id] = type === "core" ? "occurrenceID" : "coreid";
    for (const [tag] of body.matchAll(/<field\b[^>]*>/g)) {
      const name = attr(tag, "term").split("/").at(-1) ?? "", index = attr(tag, "index");
      if (index === "") defaults[name] = attr(tag, "default");
      else if (+index < 4096) fields2[+index] = name;
      else throw new InputProblem("package");
    }
    const line = attr(head, "linesTerminatedBy", "\n").replaceAll("\\r", "\r").replaceAll("\\n", "\n");
    if (!["\n", "\r", "\r\n"].includes(line)) throw new InputProblem("package");
    result.push({
      line,
      fields: Array.from(fields2, (x2) => x2 || ""),
      defaults,
      id,
      path: /<location>([^<]+)</.exec(body)?.[1]?.trim() ?? "",
      sep: attr(head, "fieldsTerminatedBy", ","),
      quote: attr(head, "fieldsEnclosedBy", '"'),
      enc: attr(head, "encoding", "utf-8"),
      skip: Number(attr(head, "ignoreHeaderLines", "0"))
    });
  }
  if (!result.length || !/<(?:\w+:)?core\b/.test(xml)) throw new InputProblem("package");
  return result;
}

// src/core/internal/read/values.ts
var absent = (s) => !s.trim() || /^(?:\[.*|n\/?a\.?|nan|null|none|n\.?d\.?|s\/?[dnf]|sin (?:datos?|fecha|hora|informaci[oó]n|registro)|not (?:recorded|available|known)|unknown|unk|desconocid[oa]|no (?:data|disponible|registrad[oa])|[-–—.?]+|#n\/a)$/i.test(
  s.trim()
);
var scale = { km: 1e3, k: 1e3, mi: 1609.344, ft: 0.3048, cm: 0.01 };
function metres(raw, comma, unit = 1) {
  if (absent(raw)) return 0;
  const m = /^(?:[±~≈<≤]|\+\/?-|ca?\.|aprox\.?)?\s*(\d[\d.,\s]*)\s*(km|kms|kil[oó]met(?:ers?|res?|ros?)|mi|miles?|millas?|ft|feet|pies|cm|m\.?|mts?\.?|met(?:ers?|res?|ros?))?$/i.exec(
    digits(raw).trim()
  );
  if (!m) return null;
  let n = (m[1] ?? "").trim();
  if (/^\d{1,3}(?: \d{3})+$/.test(n)) n = n.replaceAll(" ", "");
  const marks = n.match(/[.,]/g) ?? [];
  if (/^\d{1,3}(?:[.,]\d{3})$/.test(n) && comma) n = comma === "thousands" ? n.replace(/[.,]/, "") : n;
  else if (marks.length > 1) {
    const last = Math.max(n.lastIndexOf("."), n.lastIndexOf(","));
    n = new Set(marks).size === 1 ? n.replace(/[.,]/g, "") : `${n.slice(0, last).replace(/[.,]/g, "")}.${n.slice(last + 1)}`;
  }
  const value2 = Number(n.replace(",", "."));
  if (!Number.isFinite(value2)) return null;
  const u = (m[2] ?? "").toLowerCase();
  const factor = !u ? unit : scale[/^(?:km|kil)/.test(u) ? "km" : /^mi/.test(u) ? "mi" : /^(?:f|p)/.test(u) ? "ft" : u] ?? 1;
  return Math.round(value2 * factor * 1e4) / 1e4;
}
function doubtful(cells, axes2) {
  const commas2 = axes2.some((s) => /^\s*[+-]?\d+,\d/.test(digits(s)));
  const mark = commas2 ? "." : ",";
  const suspect = (s) => new RegExp(`^\\D*\\d{1,3}\\${mark}\\d{3}(?!\\d|[.,])`).test(digits(s));
  if (cells.some((s) => new RegExp(`\\d\\${mark}(?:\\d{1,2}|\\d{4,})(?!\\d|[.,])`).test(digits(s))))
    return [];
  return cells.flatMap((s, i2) => suspect(s) ? [i2] : []);
}

// src/core/internal/read/date.ts
var months = "jan ene jan feb feb fev mar mar mar apr abr abr may may mai jun jun jun jul jul jul aug ago ago sep sep set oct oct out nov nov nov dec dic dez".split(
  " "
);
var month = (name) => Math.floor(months.indexOf(name.toLowerCase().slice(0, 3)) / 3) + 1;
var none = { time: NaN, precision: "withheld", iso: "" };
var illegible = { ...none, unread: true };
var tidy = (s) => digits(s).replace(/[\u202f\u2007\u2009]/g, " ").trim();
var numeric = /^(\d\d?)([/.-])(\d\d?)\2(\d{4}|\d\d)(?!\d)/;
function order(values, choice) {
  let a = 0, b = 0, c = 0;
  values.forEach((s, i2) => {
    const m = numeric.exec(tidy(s));
    if (m) {
      if (m[2] !== ".") c = i2 + 2;
      if (+required(m[1]) > 12) a = i2 + 2;
      if (+required(m[3]) > 12) b = i2 + 2;
    }
  });
  if (a && b) throw new InputProblem("mixed-order", [a, b]);
  if (c && !a && !b && !choice) throw new InputProblem("date-order", [c]);
  return a ? "dmy" : b ? "mdy" : choice;
}
function clock(raw) {
  let s = tidy(raw).split("/")[0]?.trim().toLowerCase() ?? "";
  const zone = /(?<=\d\s*)(z|[+-]\d\d:?\d\d)$/.exec(s)?.[1];
  if (zone) s = s.slice(0, -zone.length).trim();
  const half = /\s*([ap])\.?\s*m\.?$/.exec(s);
  if (half) s = s.slice(0, half.index);
  if (/^0?[.,]\d+$/.test(s) && !half) return { minutes: Number(s.replace(",", ".")) * 1440, zone };
  const m = /^(\d\d?)\s*(?:[:.h]|hrs?\.?)\s*(\d\d)(?:\s*(?:[:.m']|min\.?)\s*(?:(\d\d)(?:[.,]\d+)?\s*s?)?)?\s*(?:h|hrs?|horas?)?\.?$/.exec(
    s
  ) ?? /^(\d{1,2})(\d\d)(\d\d)?\s*(?:h|hrs?|horas?)?\.?$/.exec(s) ?? (half ? /^(\d\d?)$/ : /^(\d\d?)\s*(?:h|hrs?|horas?)\.?$/).exec(s);
  if (!m) return null;
  let hour = +required(m[1]);
  const minute2 = +(m[2] ?? 0), second2 = +(m[3] ?? 0);
  if (half && hour <= 12) hour = hour % 12 + (half[1] === "p" ? 12 : 0);
  if (hour > 23 || minute2 > 59 || second2 > 59) return null;
  return { minutes: hour * 60 + minute2 + second2 / 60, zone };
}
var year = (y) => y.length === 4 ? y : String(+y < 30 ? 2e3 + +y : 1900 + +y);
function calendar(s, choice) {
  let m = /^(\d{4})(\d\d)(\d\d)(?=$|[ T])/.exec(s);
  if (m) return { parts: m.slice(1, 4), rest: s.slice(m[0].length) };
  m = /^(\d{4})(?:([-/.])(\d\d?)(?:\2(\d\d?))?)?(?=$|[ T,])/.exec(s);
  if (m) return { parts: [m[1], m[3], m[4]].filter((x2) => x2 !== void 0), rest: s.slice(m[0].length) };
  m = numeric.exec(s);
  if (m) {
    const swap = choice === "mdy" && m[2] !== ".";
    return {
      parts: [year(required(m[4])), required(m[swap ? 1 : 3]), required(m[swap ? 3 : 1])],
      rest: s.slice(m[0].length)
    };
  }
  m = /^(\d\d?)[/.-](\d{4})$/.exec(s);
  if (m) return { parts: [required(m[2]), required(m[1])], rest: "" };
  s = s.replace(
    /^(?:mon|tue|wed|thu|fri|sat|sun|lun|martes|mi[eé]|jue|vie|s[aá]b|dom|seg|ter[cç]a|qua|qui|sex)[a-zé-]*\.?,?\s+(?=\S)/i,
    ""
  );
  m = /^(\d\d?)(?:\s+de)?[\s./-]+([a-zç]+)\.?(?:\s+del?)?[\s,./-]+(\d{4}|\d\d)(?!\d)/i.exec(s);
  if (m && month(required(m[2])) > 0)
    return {
      parts: [year(required(m[3])), String(month(required(m[2]))), required(m[1])],
      rest: s.slice(m[0].length)
    };
  m = /^([a-zç]+)\.?\s+(\d\d?)(?:st|nd|rd|th)?,?\s+(\d{4})(?!\d)/i.exec(s);
  if (m && month(required(m[1])) > 0)
    return {
      parts: [required(m[3]), String(month(required(m[1]))), required(m[2])],
      rest: s.slice(m[0].length)
    };
  m = /^([a-zç]+)\.?(?:\s+del?)?[\s./-]+(\d{4})$/i.exec(s);
  if (m && month(required(m[1])) > 0)
    return { parts: [required(m[2]), String(month(required(m[1])))], rest: "" };
  return null;
}
function stamp(raw, choice, utc = false, time = "") {
  let s = tidy(raw);
  if (absent(s)) return none;
  const serial = /^\d{5}(?:[.,]\d+)?$/.test(s) ? Number(s.replace(",", ".")) : 0;
  if (serial >= 2e4 && serial <= 6e4)
    s = new Date(Math.round((serial - 25569) * 1440) * 6e4).toISOString().slice(0, Number.isInteger(serial) ? 10 : 16);
  const interval = /^(\d{4}[^/]*)\/(\d{4}.*)$/.exec(s);
  if (interval) {
    const [a, b] = [
      stamp(required(interval[1]), choice, utc).iso,
      stamp(required(interval[2]), choice, utc).iso
    ];
    if (!a || !b) return illegible;
    const first2 = stamp(required(interval[1]), choice, utc);
    if (a === b && first2.precision === "instant") return first2;
    return stamp(a.slice(0, [10, 7, 4].find((n) => a.slice(0, n) === b.slice(0, n) && a.length >= n) ?? 0));
  }
  s = s.replace(/^(\d{4}-\d\d)-\d\d\/\d\d$/, "$1");
  const found = calendar(s, choice);
  if (!found) return illegible;
  const [y, mo, d] = found.parts;
  const iso = found.parts.map((x2) => x2.padStart(2, "0")).join("-");
  const base2 = Date.UTC(+required(y), Number(mo || 1) - 1, Number(d || 1));
  if (!Number.isFinite(base2) || !new Date(base2).toISOString().startsWith(iso)) return illegible;
  const rest = found.rest.replace(/^[T ,]+/, "");
  const text2 = rest || (absent(time) ? "" : time);
  const at = d && text2 ? clock(text2) : null;
  const zone = at?.zone && at.zone !== "z" ? at.zone.replace(":", "") : "";
  const ahead = utc && zone ? (zone[0] === "-" ? -1 : 1) * (+zone.slice(1, 3) * 60 + +zone.slice(3, 5)) : 0;
  return {
    time: base2 / 6e4 + (at?.minutes ?? 0) - ahead,
    iso,
    precision: at ? "instant" : d ? "day" : mo ? "month" : "year",
    ...text2 && d && !at ? { unread: true } : {}
  };
}

// src/core/internal/read/jpeg.ts
var decode = (b) => new TextDecoder().decode(b);
function metadata2(b, out) {
  if (decode(b.subarray(0, 4)) !== "Exif") {
    const s = decode(b);
    const read2 = (key) => {
      const m = new RegExp(`${key}[=" >]+([-0-9.]+)(?:,([0-9.]+))?(?:,([0-9.]+))?([NSEW]?)`).exec(s);
      return m ? (+required(m[1]) + Number(m[2] || 0) / 60 + Number(m[3] || 0) / 3600) * (/[SW]/.test(m[4] ?? "") ? -1 : 1) : NaN;
    };
    const a2 = read2("GPSLatitude"), c2 = read2("GPSLongitude");
    if (Math.abs(a2) <= 90 && Math.abs(c2) <= 180) out.point = [a2, c2];
    return;
  }
  const v = new DataView(b.buffer, b.byteOffset + 6, b.length - 6), le = v.getUint8(0) === 73;
  const short = (i2) => v.getUint16(i2, le), long = (i2) => v.getUint32(i2, le);
  function fields2(at) {
    const tags2 = /* @__PURE__ */ new Map();
    for (let i2 = 0; i2 < short(at); i2++) {
      const base2 = at + 2 + 12 * i2;
      tags2.set(short(base2), base2 + 8);
    }
    return tags2;
  }
  const root = fields2(long(4)), gps = root.get(34853), ex = root.get(34665), orientation = root.get(274);
  if (orientation) out.orientation = short(orientation);
  const ascii = (i2, n) => decode(b.subarray(long(i2) + 6, long(i2) + 6 + n));
  if (ex) {
    const time = fields2(long(ex)).get(36867);
    if (time) out.originalTime = ascii(time, 19);
  }
  if (!gps) return;
  const tags = fields2(long(gps));
  const fraction = (tag, n = 0) => {
    const off = tags.get(tag);
    if (!off) return NaN;
    const p = long(off) + 8 * n;
    return long(p + 4) ? long(p) / long(p + 4) : NaN;
  };
  const axis2 = (tag) => {
    const ref = tags.get(tag - 1);
    if (!ref) return NaN;
    return (fraction(tag) + fraction(tag, 1) / 60 + fraction(tag, 2) / 3600) * (/[SW]/.test(String.fromCharCode(v.getUint8(ref))) ? -1 : 1);
  };
  const a = axis2(2), c = axis2(4);
  if (Math.abs(a) <= 90 && Math.abs(c) <= 180) out.point = [a, c];
  if (Number.isFinite(fraction(31)) && fraction(31) > 0) out.error = fraction(31);
  if (tags.has(7)) out.gpsTime = [0, 1, 2].map((i2) => fraction(7, i2));
  if (tags.has(29)) out.gpsDate = ascii(required(tags.get(29)), 10);
}
function jpeg(b) {
  const out = {}, parts2 = [];
  try {
    let i2 = 0, ended = false, hasImage = false, first2 = true;
    while (i2 < b.length) {
      if (b[i2] !== 255 || b[i2 + 1] !== 216) {
        if (!ended) throw Error();
        const p = scan(decode(b.subarray(i2, i2 + 65536)))[0];
        if (p) out.point = [p.lat, p.lon];
        i2 = b.indexOf(255, i2 + 1);
        if (i2 < 0) break;
        continue;
      }
      if (first2) parts2.push(b.subarray(i2, i2 + 2));
      i2 += 2;
      ended = false;
      while (i2 < b.length) {
        const start = i2;
        if (b[i2++] !== 255) throw Error();
        while (b[i2] === 255) i2++;
        const tag = required(b[i2++]);
        if (tag === 217) {
          if (first2) parts2.push(b.subarray(start, i2));
          ended = true;
          first2 = false;
          break;
        }
        const len = required(b[i2]) * 256 + required(b[i2 + 1]);
        if (!(len >= 2 && i2 + len <= b.length)) throw Error();
        const data2 = b.subarray(i2 + 2, i2 + len);
        i2 += len;
        if (tag === 225) {
          if (first2) metadata2(data2, out);
          else readTrailer(out, data2);
        }
        if (tag === 254 || tag >= 224 && tag <= 239) {
          const hit = scan(decode(data2))[0];
          if (hit && !out.point) out.point = [hit.lat, hit.lon];
        }
        if (tag === 218) {
          if (first2) hasImage = true;
          while (i2 < b.length && (b[i2] !== 255 || b[i2 + 1] === 0 || required(b[i2 + 1]) >= 208 && required(b[i2 + 1]) <= 215))
            i2++;
        }
        if (first2 && tag < 224) parts2.push(b.subarray(start, i2));
      }
      if (!ended) throw Error();
    }
    if (!ended || !hasImage) throw Error();
    if (out.orientation && out.orientation <= 8)
      parts2.splice(
        1,
        0,
        new Uint8Array([
          255,
          225,
          0,
          34,
          69,
          120,
          105,
          102,
          0,
          0,
          77,
          77,
          0,
          42,
          0,
          0,
          0,
          8,
          0,
          1,
          1,
          18,
          0,
          3,
          0,
          0,
          0,
          1,
          0,
          out.orientation,
          0,
          0,
          0,
          0,
          0,
          0
        ])
      );
    const clean2 = new Uint8Array(parts2.reduce((sum, p) => sum + p.length, 0));
    let at = 0;
    for (const part of parts2) {
      clean2.set(part, at);
      at += part.length;
    }
    out.clean = clean2;
    return out;
  } catch {
    return { ...out, unreadable: true };
  }
}
function readTrailer(out, data2) {
  const extra = {};
  metadata2(data2, extra);
  if (extra.point) {
    out.point = extra.point;
    out.error = extra.error;
  }
  return extra;
}

// src/core/internal/read/table.ts
var aliases = {
  occurrenceID: "id recordid observationid idregistro codigo",
  scientificName: "species taxon especie nombrecientifico nomecientifico verbatimscientificname",
  decimalLatitude: "lat latitude latitud y",
  decimalLongitude: "lon long lng longitude longitud x",
  coordinateUncertaintyInMeters: "uncertainty accuracy incertidumbre precision exactitud coordinateuncertainty incertidumbrecoordenadas incerteza",
  eventDate: "date datetime observedon fecha data timestamp eventstart",
  eventTime: "time hora timeobservedat horainicio starttime",
  recordedBy: "observer recorder collector userlogin observador colector coletor recolector recolectores colectores coletores observadores recolectadopor registradopor",
  recordNumber: "collectornumber fieldnumber numerocolecta numerodecolecta numerodecolector numerodecampo",
  catalogNumber: "catalog catalogue catalogo catalogno cataloguenumber numerodecatalogo numerocatalogo nodecatalogo nocatalogo ncatalogo",
  associatedMedia: "photo image filename filepath foto archivo",
  eventID: "evento idevento",
  parentEventID: "",
  locationID: "station estacion estacao sitio site stationid siteid idestacion camera cameraid camara trap trapid trampa transect transecto",
  deploymentID: "",
  organismID: "",
  locality: "localidad lugar",
  verbatimLocality: "",
  habitat: "",
  occurrenceRemarks: "remarks notes note comments observaciones notas comentarios observacoes"
};
var normal = (s) => s.normalize("NFD").replace(/\s*[([][^)\]]*[)\]]\s*$/, "").replace(new RegExp("^.*[/:#]|[\\s_.\xB0\xBA]|\\p{M}", "gu"), "").toLowerCase();
var names = /* @__PURE__ */ new Map();
for (const [key, list] of Object.entries(aliases))
  for (const name of [normal(key), ...list.split(" ").filter(Boolean)]) names.set(name, key);
for (const key of "coreid year month day startDayOfYear endDayOfYear informationWithheld dataGeneralizations verbatimEventDate minimumElevationInMeters maximumElevationInMeters verbatimElevation mediaID fileName filePath eventEnd".split(
  " "
))
  if (!names.has(normal(key))) names.set(normal(key), key);
var words2 = (header) => header.replace(/ \(\d+\)$/, "").normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z]+/).filter(Boolean);
var latitudeWord = /^(?:lat|latitude|latitud)$/;
function holdsPosition(table, i2, text2) {
  const header = required(table.headers[i2]), list = words2(header), joined = list.join("");
  if (list.some(
    (w) => /^(?:uncertainty|precision|accuracy|error|incertidumbre|exactitud|bbox|pixel|pixels|image|datum)$/.test(
      w
    )
  ))
    return false;
  const plain = digits(text2).trim();
  const bare = /^\d{1,3}(?:[.,\s]\d{3})+(?:[.,]\d+)?$/.test(plain) ? plain.replace(/[.,\s](?=\d{3}(?!\d))/g, "") : plain;
  const metric = /^\d{4,8}(?:[.,]\d+)?\s*(?:m\.?)?\s*[a-z]?$/i.test(bare);
  const angle = Number.isFinite(axis(plain)) && Math.abs(axis(plain)) <= 180;
  const latitude2 = list.some((w) => latitudeWord.test(w)), longitude2 = list.some((w) => /^(?:lon|lng|longitude|longitud)$/.test(w)) || list.includes("long") && table.headers.some(
    (h, j) => j !== i2 && table.keys[j] !== "decimalLatitude" && words2(h).some((w) => latitudeWord.test(w))
  );
  if (latitude2 || longitude2 || /^(?:verbatim|original|private|exact|true|gps|raw|decimal)*(?:lat|lon|lng|long)(?:itude|itud)?(?:deg|dec|min|sec|dd|dms|gps|wgs|real|exacta?|original)*$/.test(
    joined
  ))
    return angle || metric || /\d/.test(plain);
  if (/(?:easting|northing)|^(?:este|norte|leste)|^utm(?:x|y|e|n|este|norte)?$/.test(joined) || list.includes("utm"))
    return metric;
  if (/^(?:x|y)$|^(?:coord|coords|coordenada|coordinate|point|punto|pos|gps|geo)(?:x|y|[nsewo]|este|norte)$|^(?:x|y)(?:coord|coordenada|coordinate|gps|utm)$/.test(
    joined
  ))
    return /^\d{5,8}(?:[.,]\d+)?$/.test(bare) || /^\d{1,3}[\s°º:]\s*\d{1,2}(?:[.,]\d+)?/.test(plain) || /[.,]\d{3,}$/.test(plain) && angle && Math.abs(axis(plain)) > 1;
  return false;
}
function readText(bytes, enc) {
  const label2 = bytes[0] === 255 && bytes[1] === 254 ? "utf-16le" : bytes[0] === 254 && bytes[1] === 255 ? "utf-16be" : "utf-8";
  for (const encoding of /* @__PURE__ */ new Set([enc || label2, label2, "windows-1252"])) {
    try {
      const decoder = new TextDecoder(encoding, { fatal: true }), text2 = decoder.decode(bytes);
      return {
        text: text2,
        encoding: decoder.encoding,
        bom: decoder.encoding === "utf-8" && bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191,
        guessed: encoding === "windows-1252" && !enc
      };
    } catch {
    }
  }
  throw new InputProblem("format");
}
function decode2(bytes, problems, enc) {
  const file = readText(bytes, enc);
  if (file.text.includes("\0")) throw new InputProblem("format");
  if (file.guessed) problems.push({ file: "input", stops: false, code: "encoding-guessed" });
  return file;
}
function parse(t, sep, limit2 = 200002, quote = '"') {
  const rows = [];
  let row = [], field = "", inside = false;
  for (let i2 = 0; i2 <= t.length; i2++) {
    const c = t[i2];
    if (row.length > 4096 || field.length > 4e6) throw new InputProblem("size");
    if (c === quote && (inside || !field)) {
      if (inside && t[i2 + 1] === quote) {
        field += quote;
        i2++;
      } else inside = !inside;
    } else if (!inside && (c === sep || c === "\r" || c === "\n" || c === void 0)) {
      row.push(field);
      field = "";
      if (c !== sep) {
        if (row.length > 1 || row[0]?.trim()) rows.push(row);
        row = [];
        if (rows.length >= limit2) break;
        if (c === "\r" && t[i2 + 1] === "\n") i2++;
      }
    } else field += c;
  }
  if (inside) throw new InputProblem("format");
  return rows;
}
function readTable(file, problems, opts = {}, meta) {
  const { text: text2, encoding, bom } = decode2(file.bytes, problems, meta?.enc);
  const t = text2.replace(/^(?:[ \t]*\r?\n|\r)+/, "").replace(/^sep=.[\r\n]+/i, "");
  const score = (s) => {
    let a;
    try {
      a = parse(t, s, 50);
    } catch {
      return 0;
    }
    const w = a[0]?.length ?? 0;
    return w < 2 ? 0 : a.filter((r) => r.length === w).length / (a.length || 1) + Math.min(w, 100) / 1e4;
  };
  const sep = meta?.sep || required([",", ";", "	", "|"].map((s) => ({ s, n: score(s) })).sort((a, b) => b.n - a.n)[0]).s;
  const rows = parse(t, sep, 200002, meta?.quote), skip2 = rows.splice(0, meta?.skip ?? 1);
  if (rows.length > 2e5) throw new InputProblem("size");
  let headers = meta ? [...meta.fields] : [...skip2[0] ?? []];
  if (!rows.length || !meta && headers.length < 2) throw new InputProblem("empty");
  const warn = (code, rows2) => problems.push({ file: "input", stops: false, code, rows: rows2 });
  if (!meta && rows.length > 1 && headers.every((h) => !names.has(normal(h))) && required(rows[0]).filter((c) => names.has(normal(c))).length >= 2) {
    warn("second-header", [1]);
    headers = [...required(rows.shift())];
  }
  const width2 = rows.reduce((w, r) => Math.max(w, r.length), headers.length);
  if (width2 > 4096 || width2 * rows.length > 12e6) throw new InputProblem("size");
  const short = [];
  rows.forEach((r, i2) => {
    if (!meta && r.length !== headers.length) short.push(i2 + 2);
    while (r.length < width2) r.push("");
  });
  if (short.length) warn("width", short);
  while (headers.length < width2) headers.push("");
  if (meta)
    for (const [key, v] of Object.entries(meta.defaults)) {
      headers.push(key);
      for (const r of rows) r.push(v);
    }
  const chosen2 = Object.fromEntries(
    Object.entries(opts.columns ?? {}).filter(([, name]) => !opts.lenient || headers.includes(name))
  );
  for (const [role, name] of Object.entries(chosen2))
    if (!Object.hasOwn(aliases, role) || name && !headers.includes(name)) throw new InputProblem("option");
  const seen = /* @__PURE__ */ new Map();
  headers.forEach((raw, i2) => {
    const h = raw.trim() || `column ${i2 + 1}`, n = (seen.get(h) ?? 0) + 1;
    seen.set(h, n);
    headers[i2] = n === 1 ? h : `${h} (${n})`;
  });
  const best = /* @__PURE__ */ new Map();
  headers.forEach((h, i2) => {
    const role = Object.entries(chosen2).find(([, v]) => v === h)?.[0], n = normal(h), auto = names.get(n), key = role ?? (auto && !Object.hasOwn(chosen2, auto) ? auto : void 0);
    if (!key) return;
    const rank = role ? -1 : n === normal(key) ? 0 : /^[xy]$/.test(n) ? 2 : 1;
    if (rank < (best.get(key)?.rank ?? Infinity)) best.set(key, { i: i2, rank });
  });
  const taken = new Map([...best].map(([key, { i: i2 }]) => [i2, key]));
  const keys = headers.map((_, i2) => taken.get(i2) ?? `field${i2 + 1}`);
  if (!meta && rows.length > 2 && keys.some(
    (k, i2) => /^decimal/.test(k) && /^(?:lat(?:itude|itud)?|lon(?:gitude|gitud)?|degrees?|grados?|decimal degrees?|dd|°)(?:\s*\((?:deg|°)\))?$/i.test(
      required(required(rows[0])[i2]).trim()
    ) && rows.slice(1, 5).every((r) => Number.isFinite(parseFloat(required(r[i2]).replace(",", "."))))
  )) {
    warn("second-header", [2]);
    rows.shift();
  }
  return { name: file.name, sep, headers, keys, rows, encoding, bom, meta, skip: skip2 };
}
function csv(rows, sep = ",", q = '"', line = "\r\n") {
  return rows.map(
    (r) => r.map(
      (v) => q && (v.includes(sep) || v.includes(q) || /[\r\n]/.test(v)) ? q + v.replaceAll(q, q + q) + q : v
    ).join(sep)
  ).join(line) + line;
}
var fileOf = (name, text2) => ({
  name,
  bytes: new TextEncoder().encode(text2)
});
function serialize(t) {
  const meta = t.meta;
  const rows = meta ? [...t.skip, ...t.rows.map((r) => r.slice(0, r.length - Object.keys(meta.defaults).length))] : [t.headers, ...t.rows];
  return writeText(t.name, csv(rows, t.sep, t.meta?.quote, t.meta?.line), t);
}
function writeText(name, text2, as) {
  if (as.encoding.startsWith("utf-16")) {
    const le = as.encoding.endsWith("le"), bytes = new Uint8Array(text2.length * 2 + 2), view = new DataView(bytes.buffer);
    view.setUint16(0, 65279, le);
    for (let i2 = 0; i2 < text2.length; i2++) view.setUint16(i2 * 2 + 2, text2.charCodeAt(i2), le);
    return { name, bytes };
  }
  if (as.encoding === "windows-1252") {
    const map = new TextDecoder(as.encoding).decode(Uint8Array.from({ length: 256 }, (_, i2) => i2));
    return {
      name,
      bytes: Uint8Array.from(text2, (c) => {
        const i2 = map.indexOf(c);
        return i2 < 0 ? 63 : i2;
      })
    };
  }
  return fileOf(name, as.bom ? `\uFEFF${text2}` : text2);
}

// src/core/internal/read/survey.ts
var data = /* @__PURE__ */ new WeakMap();
var state = (s) => {
  const f = data.get(s);
  if (!f) throw new InputProblem("option");
  return f;
};
var get = (t, r, k) => r[t.keys.indexOf(k)]?.trim() ?? "";
var usable = (s) => absent(s) ? "" : s;
var label = (s) => scan(s).length || /\d{4,}|[<>@\r\n]|^\s*[+\-=]|\d+[.,]\d{2,}/.test(digits(s)) ? "[field]" : s.slice(0, 160);
function width(s) {
  const parts2 = digits(s).match(/\d+(?:[.,]\d+)?/g) ?? [];
  const places = parts2.at(-1)?.split(/[.,]/)[1]?.length ?? 0;
  return 10 ** -places / 60 ** Math.max(0, parts2.length - 1);
}
var spread = "coordinateUncertaintyInMeters";
var kilometres = (t) => /\bkm\b/i.test(t.headers[t.keys.indexOf(spread)] ?? "");
var reading = (t, comma) => kilometres(t) ? "decimal" : comma;
var stated = (t, r, comma) => metres(get(t, r, spread), reading(t, comma), kilometres(t) ? 1e3 : 1);
function openSurvey(input, opts = {}) {
  if (!input.length) throw new InputProblem("empty");
  const zipped = input.length === 1 && /\.zip$/i.test(required(input[0]).name);
  if (!input.every((f) => f.name && f.bytes instanceof Uint8Array)) throw new InputProblem("format");
  const files2 = zipped ? unpack(required(input[0])) : input.map((f) => ({ name: f.name, bytes: new Uint8Array(f.bytes) }));
  if (!files2.length) throw new InputProblem("empty");
  const problems = [], pictures = /* @__PURE__ */ new Map(), tables = [];
  const by = /* @__PURE__ */ new Map();
  let extra = 0, size = 0;
  for (const file of files2) {
    validate(file.name);
    const n = base(file.name);
    if (by.has(n)) throw new InputProblem("one");
    by.set(n, file);
    if (/\.jpe?g$/.test(n)) {
      if (pictures.size >= 5e3) throw new InputProblem("size");
      const pic = jpeg(file.bytes);
      pictures.set(n, pic);
      if (pic.unreadable) problems.push({ code: "jpeg", stops: false, file: "JPEG" });
    } else if (/\.(png|heic|webp|mov|mp4|avi)$/.test(n)) extra++;
    else {
      size += file.bytes.length;
      if (size > 3e8) throw new InputProblem("size");
    }
  }
  const find2 = (s) => {
    const f = by.get(base(s));
    if (!f) throw new InputProblem("package");
    return f;
  };
  const meta = by.get("meta.xml"), pkg = by.get("datapackage.json");
  const kind = meta ? "darwin-core-archive" : pkg ? "camera-trap-package" : pictures.size === files2.length ? "photographs" : "table";
  if (meta && pkg) throw new InputProblem("one");
  if (meta) {
    for (const m of metadata(decode2(meta.bytes, problems).text))
      tables.push(readTable(find2(m.path), problems, opts, m));
  } else if (pkg) {
    try {
      const resources = JSON.parse(decode2(pkg.bytes, problems).text).resources;
      for (const k of ["observations", "deployments", "media"])
        tables.push(
          readTable(
            find2(required(resources.find((r) => r.name === k)).path),
            problems,
            k === "observations" ? opts : {}
          )
        );
    } catch {
      throw new InputProblem("package");
    }
  } else if (kind === "table") {
    const raw = files2.filter(
      (f) => !pictures.has(base(f.name)) && !/\.(png|heic|webp|mov|mp4|avi)$/i.test(f.name)
    );
    if (raw.length > 1) throw new InputProblem("one");
    if (!raw[0] || !/\.(csv|tsv|txt|psv|tab|dat)$/i.test(raw[0].name)) throw new InputProblem("format");
    tables.push(readTable(raw[0], problems, opts));
  }
  if (files2.some((f) => /\.(csv|tsv|zip)$/i.test(f.name) && !tables.some((t) => t.name === f.name)))
    throw new InputProblem("one");
  const main = tables[0] ?? {
    name: "photos",
    sep: ",",
    headers: [],
    keys: [],
    rows: [],
    encoding: "utf-8",
    skip: []
  };
  const deps = /* @__PURE__ */ new Map();
  if (pkg) for (const r of required(tables[1]).rows) deps.set(get(required(tables[1]), r, "deploymentID"), r);
  const dates3 = main.rows.map((r) => get(main, r, "eventDate")), dated = dates3.filter((d) => !absent(d));
  const choice = order(dates3, opts.dateOrder), utc = dated.length > 0 && dated.every((d) => /(Z|[+-]\d\d:?\d\d)$/.test(d));
  if (!utc && dates3.some((d) => /\d:\d/.test(d)))
    problems.push({ code: "clock", stops: false, file: "input" });
  const noted = /* @__PURE__ */ new Map();
  const place2 = pkg ? required(tables[1]) : main, spreadName = label(place2.headers[place2.keys.indexOf(spread)] ?? spread);
  const unsure = doubtful(
    place2.rows.map((r) => get(place2, r, spread)),
    place2.rows.slice(0, 200).map((r) => get(place2, r, "decimalLatitude"))
  );
  if (unsure.length && !reading(place2, opts.comma))
    throw new InputProblem(
      "comma",
      unsure.map((i2) => i2 + 2),
      spreadName
    );
  const firstLine = problems.some((p) => p.code === "second-header") ? 3 : 2;
  let swaps = 0;
  const counts = /* @__PURE__ */ new Map();
  const rows = main.rows.map((cells, i2) => {
    const line = i2 + firstLine, v = (k) => get(main, cells, k), warn = (code) => {
      const lines = noted.get(code) ?? [];
      lines.push(line);
      noted.set(code, lines);
    };
    if (!(i2 % 5e3)) opts.onProgress?.("read", i2, main.rows.length);
    const pos = place2, record = pkg ? deps.get(v("deploymentID")) : cells;
    if (!record) throw new InputProblem("package", [line]);
    const a = get(pos, record, "decimalLatitude"), b = get(pos, record, "decimalLongitude"), lat = axis(a), lon = axis(b);
    const p = Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && (lat || lon) ? [lat, lon] : null;
    if (!p && !(absent(a) && absent(b))) {
      warn("position");
      if (Math.abs(lat) > 90 && Math.abs(lat) <= 180 && Math.abs(lon) <= 90) swaps++;
    }
    const given = stated(pos, record, opts.comma), u = given ?? 0;
    if (given === null) warn("uncertainty-unread");
    const mark = v("dataGeneralizations"), marked = Boolean(mark || v("informationWithheld")), precision2 = p ? diagonal(0, Math.min(width(a), width(b))) : 0;
    const named2 = /(\d+(?:\.\d+)?)\s*(°|deg|km|m\b)/i.exec(mark);
    const side = u ? u * Math.SQRT2 / 111320 : named2 ? +required(named2[1]) * (named2[2] === "km" ? 1 / 111.32 : named2[2] === "m" ? 1 / 111320 : 1) : p ? Math.min(width(a), width(b)) : 0;
    const rawName = v("scientificName");
    const species = counts.has(rawName) ? rawName : label(rawName);
    if (species) {
      const count = counts.get(species) ?? { name: species, rows: 0, alreadyMarked: 0 };
      count.rows++;
      if (marked) count.alreadyMarked++;
      counts.set(species, count);
    }
    const parts2 = [v("year"), v("month"), v("day")].filter(Boolean).map((x2) => x2.padStart(2, "0")).join("-");
    const raw = dates3[i2] || parts2, time = v("eventTime");
    let date = stamp(raw, choice, utc, time);
    const text2 = v("verbatimEventDate"), verb = stamp(text2, choice, utc);
    const unread = !!date.unread || !!verb.unread && /\d/.test(digits(text2)) && !["instant", "day"].includes(date.precision);
    if (unread) warn("date");
    if (parts2 && dates3[i2] && date.iso && !date.iso.startsWith(parts2)) warn("date-contradiction");
    if (verb.iso.length > date.iso.length || verb.precision === "instant") date = verb;
    return { line, cells, p, u, precision: precision2, side, date, species, marked, unread };
  });
  for (const [code, lines] of noted)
    problems.push({
      file: "input",
      code,
      stops: false,
      rows: lines,
      ...code === "uncertainty-unread" ? { column: spreadName } : {}
    });
  if (swaps > rows.length / 2) throw new InputProblem("swapped");
  const survey = {
    kind,
    rows: rows.length,
    photographs: pictures.size,
    species: [...counts.values()],
    columns: main.headers.map((h, i2) => ({
      table: "records",
      name: label(h),
      role: Object.hasOwn(aliases, required(main.keys[i2])) ? main.keys[i2] : null
    })),
    problems
  };
  data.set(survey, {
    main,
    rows,
    files: files2,
    pictures,
    tables,
    zip: zipped,
    extra,
    opts: { dateOrder: choice, columns: opts.columns, comma: opts.comma }
  });
  return survey;
}
function chosen(f, o2) {
  const names2 = o2.sensitive === "all" ? null : o2.sensitive.map((s) => s.trim().toLowerCase());
  const found = /* @__PURE__ */ new Set();
  const hidden = f.rows.filter((r) => {
    if (!names2) return true;
    const s = r.species.toLowerCase();
    let ok2 = false;
    for (const n of names2)
      if (n && (s === n || s.startsWith(`${n} `))) {
        found.add(n);
        ok2 = true;
      }
    return ok2;
  });
  return { names: names2, found, hidden };
}
function selection(f, o2) {
  const { names: names2, found, hidden } = chosen(f, o2);
  if (names2 && (!names2.length || names2.some((n) => !found.has(n)))) throw new InputProblem("selection");
  const side = hidden.reduce((m, r) => r.side >= 1e-3 ? Math.max(m, r.side) : m, 0) || 0.1;
  const level = o2.level ?? levels.reduce((a, b) => Math.abs(Math.log(a / side)) < Math.abs(Math.log(b / side)) ? a : b);
  if (!levels.includes(level)) throw new InputProblem("option");
  return { hidden, level };
}
var originals = /* @__PURE__ */ new WeakMap();
function openRelated(files2, survey) {
  const { opts } = state(survey);
  const options = {
    ...opts,
    dateOrder: opts.dateOrder ?? "dmy",
    comma: opts.comma ?? "thousands",
    lenient: true
  };
  try {
    return openSurvey(files2, options);
  } catch (e) {
    if (!(e instanceof InputProblem) || e.problem.code !== "mixed-order") throw e;
    return openSurvey(files2, { ...options, columns: { ...opts.columns, eventDate: "" } });
  }
}
function openOriginal(files2, survey, options) {
  const f = state(survey), other = state(openRelated(files2, survey));
  function index(t, i2) {
    const map = /* @__PURE__ */ new Map();
    for (const r of t.rows) {
      const k = usable(r.cells[i2]?.trim() ?? "");
      if (k) map.set(k, map.has(k) ? null : r);
    }
    return map;
  }
  let points = /* @__PURE__ */ new Map(), column = "";
  for (const role of options?.idColumn ? [options.idColumn] : ["occurrenceID", "catalogNumber"]) {
    const at = (t) => (options?.idColumn ? t.main.headers : t.main.keys).indexOf(role);
    if (at(f) < 0) continue;
    column ||= label(required(f.main.headers[at(f)]));
    if (at(other) < 0) continue;
    const src = index(other, at(other)), found = /* @__PURE__ */ new Map();
    for (const [id, r] of index(f, at(f))) {
      const p = src.get(id)?.p;
      if (r && p) found.set(r, p);
    }
    if (found.size > points.size) {
      points = found;
      column = label(required(f.main.headers[at(f)]));
    }
  }
  if (points.size < 10) throw new InputProblem("original", void 0, column);
  const result = { matched: points.size, unmatched: f.rows.length - points.size };
  originals.set(result, { survey, points, column });
  return result;
}
function verified(s, o2, hidden) {
  const d = originals.get(o2);
  if (d?.survey !== s) throw new InputProblem("original");
  const refuse = () => new InputProblem("original", void 0, d.column);
  const set2 = new Set(hidden);
  let open = 0, agree = 0;
  for (const [r, p] of d.points) {
    if (!r.p) continue;
    const distance = between(r.p, p), u = r.u || r.precision;
    if (set2.has(r)) {
      if (distance > 1.5 * u) throw refuse();
    } else {
      open++;
      if (distance <= u) agree++;
    }
  }
  if (open < 10 || agree < 0.95 * open) throw refuse();
  return d.points;
}

// src/core/internal/detect.ts
var coords = ["decimalLatitude", "decimalLongitude"];
function value(f, r, k) {
  return usable(get(f.main, r.cells, k));
}
var steps = [1, 0.5, 0.25, 0.2, 0.1, 0.05, 0.02, 0.01, 5e-3, 2e-3, 1e-3];
function rounded(pts, blur2) {
  const on = (x2, c) => Math.abs(x2 / c - Math.round(x2 / c)) < 1e-6;
  return steps.some(
    (c) => c >= 0.6 * blur2 && [0, c / 2].some((shift) => pts.every((p) => p.every((x2) => on(x2 - shift, c))))
  );
}
function repeated(all, blur2, known2, same2) {
  const sited = thin(
    all.filter((r) => r.p),
    200
  ), reach = (r) => r.u || r.precision, meets = (a, b) => between(required(a.p), required(b.p)) <= reach(a) + reach(b);
  const groups3 = sited.map((a) => sited.filter((b) => meets(a, b)));
  const rows = same2 ? sited : groups3.reduce((a, b) => b.length > a.length ? b : a, []);
  if (rows.length < sited.length && !known2) return false;
  const pts = rows.map((r) => required(r.p));
  if (rounded(pts, Math.min(blur2, med(rows.map((r) => r.side)) || blur2))) return false;
  const n = new Set(pts.map((p) => p.join("/"))).size;
  if (n < 2) return false;
  return n < 6 || ![1, 0.5, 0.25, 0.2, 0.1, 0.05, 0.01].some(
    (c) => new Set(pts.map((p) => p.map((x2) => Math.floor(x2 / c)).join("/"))).size === 1
  );
}
function inspect(f, hidden, open, level, out) {
  for (const table of f.tables) {
    for (const [index, h] of table.headers.entries())
      if (scan(h).length)
        out.push({
          row: null,
          d: 1,
          keys: [`column ${index + 1}`],
          reason: "written",
          fix: "redact",
          severity: "leak"
        });
  }
  const val2 = (r, k) => value(f, r, k);
  const pics = /* @__PURE__ */ new Map(), all = /* @__PURE__ */ new Set();
  const media = f.tables[2], cam = !!media && !media.meta;
  const mediaEvents = cam ? group(media.rows, (r) => get(media, r, "eventID")) : null;
  const mediaIDs = cam ? group(media.rows, (r) => get(media, r, "mediaID")) : null;
  const recorded = med(open.map(precision));
  for (const r of hidden) {
    const g = typical(r.p?.[0] ?? 20, level);
    const add2 = (d, reason, keys, fix, w, p, severity = "leak") => out.push({ row: r, d, reason, keys, fix, w, p, severity, basis: "written" });
    if (r.p) {
      const u = r.u || r.precision;
      if (u < g / 4)
        add2(4, cam ? "deployment" : "precision", cam ? ["deploymentID"] : coords, "grid", u, r.p);
      else if (r.u && r.u < diagonal(r.p[0], level) / 2)
        add2(
          4,
          "uncertainty",
          ["coordinateUncertaintyInMeters"],
          "grid",
          Math.ceil(diagonal(r.p[0], level) / 2),
          void 0,
          "look"
        );
      if (u >= g / 4 && r.side < 5e-3 && precision(r) <= recorded) add2(4, "unblurred", coords, "grid");
      if (!r.u) {
        for (const k of coords)
          if (width(val2(r, k)) < level / 10 && u >= g / 4) add2(4, "precision", [k], "grid", u, r.p);
      }
    }
    const names2 = [val2(r, "associatedMedia")];
    if (cam)
      for (const m of mediaIDs?.get(val2(r, "mediaID")) ?? mediaEvents?.get(val2(r, "eventID")) ?? [])
        names2.push(get(media, m, "associatedMedia"));
    for (const s of names2)
      for (const name of s.split(/[|;]/).map((x2) => base(x2.trim())).filter(Boolean)) {
        const list = pics.get(name) ?? [];
        list.push(r);
        pics.set(name, list);
        all.add(name);
      }
    for (const [i2, text2] of r.cells.entries()) {
      if (!text2) continue;
      const key = required(f.main.keys[i2]);
      const next = r.cells[i2 + 1], nextKey = f.main.keys[i2 + 1];
      if (next && nextKey && [key, nextKey].every((k) => /^(?:field\d+|occurrenceRemarks)$/.test(k)) && [text2, next].every((v) => /^[+-]?\d{1,3}[.,]\d{3,}$/.test(digits(v.trim()))) && Math.min(Math.abs(axis(text2)), Math.abs(axis(next))) <= 90 && Math.max(Math.abs(axis(text2)), Math.abs(axis(next))) <= 180 && !holdsPosition(f.main, i2, text2) && !holdsPosition(f.main, i2 + 1, next))
        add2(1, "written", [key, nextKey], "cut");
      if (!coords.includes(key) && /[\d०-९٠-٩۰-۹]/.test(text2)) {
        if (usable(text2) && holdsPosition(f.main, i2, text2)) add2(1, "written", [key], "cut");
        else if (scan(text2).length) add2(1, "written", [key], "redact");
        const loc = offset(digits(text2));
        if (loc) add2(6, "offset", [key], "cut", loc.half, void 0, loc.half <= 0.5 * g ? "leak" : "look");
      }
      if (/\/\/\/\w+\.\w+\.\w+/.test(text2)) add2(1, "words", [key], "review", void 0, void 0, "look");
    }
    const elev = val2(r, "minimumElevationInMeters");
    if (elev && elev === val2(r, "maximumElevationInMeters") || /^[^\d]*\d+(?:[.,]\d+)?[^\d]*$/.test(val2(r, "verbatimElevation")))
      add2(
        6,
        "height",
        ["minimumElevationInMeters", "maximumElevationInMeters", "verbatimElevation"],
        "round",
        void 0,
        void 0,
        "look"
      );
  }
  for (const key of ["locality", "verbatimLocality"]) {
    const seen = new Set(open.map((r) => val2(r, key))), n = hidden.filter((r) => val2(r, key) && !seen.has(val2(r, key))).length;
    if (n)
      out.push({ row: null, d: 6, reason: "place", keys: [key], fix: "review", severity: "look", count: n });
  }
  for (const key of f.main.keys.filter(
    (k) => /^(occurrenceID|organismID|locationID|eventID|deploymentID|locality|field\d+)$/.test(k)
  )) {
    for (const list of group(hidden, (r) => val2(r, key)).values()) {
      if (list.length < 2 || list.every((r) => /fixed square|fixed grid/i.test(val2(r, "dataGeneralizations"))))
        continue;
      if (repeated(list, level, !/^field/.test(key), key === "occurrenceID"))
        for (const row of list)
          out.push({
            row,
            d: 3,
            reason: "repeat",
            keys: [key],
            fix: "reuse",
            severity: "leak",
            count: list.length - 1
          });
    }
  }
  for (const [name, pic] of f.pictures) {
    const hit = scan(name)[0], p = pic.point ?? (hit && Number.isFinite(hit.lat) ? [hit.lat, hit.lon] : void 0);
    if (!p && !hit) continue;
    const rows = pics.get(name), loose = !!f.rows.length && !rows;
    for (const row of rows ?? [null])
      out.push({
        row,
        d: 5,
        keys: ["associatedMedia"],
        fix: "strip",
        reason: loose ? "unmatched" : "photo",
        severity: loose ? "look" : "leak",
        p,
        w: pic.error,
        basis: "written"
      });
  }
  for (const file of f.files) {
    if (f.pictures.has(base(file.name)) && !scan(file.name.split("/").slice(0, -1).join(" ")).length)
      continue;
    const extra = !f.tables.some((t) => t.name === file.name);
    const content = extra && /\.(txt|json|xml)$/i.test(file.name) ? readText(file.bytes).text : "";
    if (file.name.split("/").some((part) => scan(part).length) || content && (scan(content).length || /\.json$/i.test(file.name) && hasGeography(content)))
      out.push({
        row: null,
        d: 1,
        keys: ["attached-file"],
        reason: "written",
        fix: "redact",
        severity: "leak"
      });
  }
  let linkedText = false;
  for (const t of f.tables.slice(1)) {
    const ids = new Map(hidden.map((r) => [val2(r, cam ? "deploymentID" : "occurrenceID"), r]));
    for (const cells of t.rows) {
      const row = ids.get(get(t, cells, cam ? "deploymentID" : "coreid"));
      if (!row) continue;
      if (t.meta && cells.some((v, i2) => t.keys[i2] !== "coreid" && v.trim())) linkedText = true;
      for (const text2 of cells)
        if (scan(text2).length)
          out.push({
            row,
            d: 1,
            keys: ["extension-table"],
            reason: "written",
            fix: "redact",
            severity: "leak"
          });
    }
  }
  return {
    linkedText,
    missing: [...all].filter((n) => !f.pictures.has(n)).length
  };
}

// src/core/internal/earlier.ts
var stated2 = {
  severity: "leak",
  within: null,
  usuallyWithin: null,
  basis: "none",
  finerThanBlur: false
};
var axes = /^decimal(?:Latitude|Longitude)$/;
var dates = /^(?:eventDate|eventTime|day|month|year|verbatimEventDate)$/;
var joins = /^(?:eventID|parentEventID|locationID|deploymentID|organismID|recordedBy|recordNumber|associatedMedia|locality|verbatimLocality|habitat)$/;
function match(f, other, renamed) {
  const found = /* @__PURE__ */ new Map();
  for (const keys of [["occurrenceID"], ["catalogNumber"], ["scientificName", "eventDate", "recordNumber"]]) {
    const key = (s) => (r) => {
      const parts2 = keys.map((k) => usable(get(s.main, r.cells, k)));
      if (s === f && keys[0] === "occurrenceID") parts2[0] = renamed?.get(parts2[0] ?? "") ?? parts2[0] ?? "";
      return parts2.every(Boolean) ? JSON.stringify(parts2) : "";
    };
    const by = group(other.rows, key(other));
    for (const [id, list] of group(f.rows, key(f))) {
      const rows = by.get(id);
      if (list.length === 1 && rows?.length === 1 && !found.has(required(list[0])))
        found.set(required(list[0]), required(rows[0]));
    }
  }
  return found;
}
function same(from, i2, to) {
  const key = from.keys[i2] ?? "", words3 = (h = "") => h.normalize("NFC").trim().toLowerCase();
  if (!/^field\d+$/.test(key)) return to.keys.indexOf(key);
  const heading2 = words3(from.headers[i2]);
  return heading2 ? to.headers.findIndex((h) => words3(h) === heading2) : -1;
}
function expose(to, old, row, columns2, clue2 = stated2) {
  if (clue2.severity === "look") return;
  const key = row ? old : null;
  let x2 = to.get(key);
  if (!x2) {
    x2 = {
      row: row?.line ?? null,
      loose: /* @__PURE__ */ new Set(),
      columns: /* @__PURE__ */ new Set(),
      severity: clue2.severity,
      within: null,
      usuallyWithin: null,
      basis: "none",
      finer: false
    };
    to.set(key, x2);
  }
  if (!row && old) x2.loose.add(old);
  for (const c of columns2) x2.columns.add(c);
  if (clue2.severity === "leak") x2.severity = "leak";
  if (clue2.finerThanBlur) x2.finer = true;
  if (clue2.within !== null && clue2.within < (x2.within ?? Infinity)) {
    x2.within = clue2.within;
    x2.usuallyWithin = clue2.usuallyWithin;
    x2.basis = clue2.basis;
  }
}
var finerDate = (a, b) => a.date.iso.length > b.date.iso.length || a.date.precision === "instant" && b.date.precision !== "instant";
function compare(f, older, partner, evidence, clues, to) {
  const name = (i2) => label(older.main.headers[i2] ?? ""), held = (r, i2) => usable(r.cells[i2]?.trim() ?? ""), named2 = (r, like) => older.main.keys.flatMap((k, i2) => like.test(k) && held(r, i2) ? [name(i2)] : []);
  for (const [old, r] of partner) {
    if (old.p && (!r.p || (old.u || old.precision) < (r.u || r.precision) * 0.9)) {
      const columns2 = named2(old, axes);
      expose(to, old, r, columns2.length ? columns2 : ["decimalLatitude", "decimalLongitude"], {
        ...stated2,
        within: old.u || old.precision,
        basis: "written"
      });
    } else if (r.p && old.p && (r.p[0] !== old.p[0] || r.p[1] !== old.p[1]))
      evidence.push({
        row: r,
        d: 7,
        reason: "overlap",
        keys: ["decimalLatitude", "decimalLongitude"],
        fix: "reuse",
        severity: "leak"
      });
    const cleared = older.main.keys.flatMap((k, i2) => {
      if (axes.test(k) || dates.test(k) || !held(old, i2)) return [];
      const now = r.cells[same(older.main, i2, f.main)]?.trim() ?? "";
      return !usable(now) && (joins.test(k) || now.startsWith("[")) ? [name(i2)] : [];
    });
    if (finerDate(old, r)) cleared.push(...named2(old, dates));
    if (cleared.length) expose(to, old, r, cleared);
  }
  const pairs = new Map([...partner].map(([old, r]) => [r, old]));
  for (const [i2, e] of evidence.entries()) {
    const old = e.row && pairs.get(e.row), clue2 = clues[i2];
    if (!e.row || !old || !clue2 || e.d !== 2) continue;
    if ((e.reason === "time" || e.reason === "period") && finerDate(e.row, old)) continue;
    const columns2 = e.keys.map((k) => same(f.main, f.main.keys.indexOf(k), older.main)).filter((j) => {
      const v = held(old, j);
      return v && (e.reason !== "mention" || e.names?.some((n) => v.includes(n)));
    });
    if (columns2.length) expose(to, old, e.row, columns2.map(name), clue2);
  }
}
function newcomers(f, open, older, before) {
  const at = older.main.keys.map((_, i2) => same(older.main, i2, f.main)), text2 = (r) => JSON.stringify([r.p, r.cells]), seen = new Set(before.map(text2));
  const rows = open.map((j) => ({
    ...j,
    // Row numbers of two files say nothing about each other. The minus sign
    // keeps the row-order check from pairing them.
    line: -j.line,
    cells: at.map((i2) => j.cells[i2] ?? "")
  }));
  return rows.some((r) => !seen.has(text2(r))) ? rows : [];
}
function together(a, b) {
  const all = new Map([...a].map(([k, x2]) => [k, { ...x2, columns: new Set(x2.columns) }]));
  for (const [k, x2] of b) {
    const had = all.get(k);
    if (!had) all.set(k, x2);
    else {
      for (const c of x2.columns) had.columns.add(c);
      had.row = x2.row;
      if (x2.severity === "leak") had.severity = "leak";
      if (x2.within !== null && x2.within < (had.within ?? Infinity)) {
        had.within = x2.within;
        had.usuallyWithin = x2.usuallyWithin;
        had.basis = x2.basis;
      }
    }
  }
  return all;
}
function including(own2, public_, sensitiveRows) {
  if (!public_.size) return own2;
  const extra = [...public_].map(([old, x2]) => {
    return {
      id: `7-${String(x2.row ?? 0).padStart(6, "0")}-older-${old?.line ?? 0}`,
      row: x2.row,
      table: "records",
      columns: [...x2.columns].sort(),
      reason: "older",
      detector: 7,
      severity: x2.severity,
      helpers: 0,
      within: x2.within,
      usuallyWithin: x2.usuallyWithin,
      basis: x2.basis,
      measured: null,
      finerThanBlur: x2.finer,
      alreadyPublic: true,
      leakType: null,
      repair: "withdraw"
    };
  });
  const loose = public_.get(null)?.loose.size ?? 0, lines = (list) => new Set(list.filter((x2) => x2.severity !== "look" && x2.row).map((x2) => x2.row)).size, findings = [...own2.findings, ...extra];
  return {
    ...own2,
    outcome: "leaks-found",
    sensitiveRows,
    rowsWithLeaks: Math.min(sensitiveRows, lines(findings) + loose),
    alreadyPublicRows: lines(extra) + loose,
    closest: extra.reduce(
      (m, x2) => x2.within === null ? m : Math.min(m ?? Infinity, x2.within),
      own2.closest
    ),
    findings,
    detectors: own2.detectors.map(
      (d) => d.number === 7 ? { number: 7, ran: true, findings: d.findings + extra.length } : d
    )
  };
}

// src/core/internal/links.ts
var fallback = [
  [14, 51, 134],
  [44, 115, 244],
  [112, 265, 553],
  [281, 777, 3028],
  [1106, 4302, 13746],
  [2586, 13894, 45224]
];
var known = /^(eventID|parentEventID|locationID|deploymentID|recordNumber|associatedMedia|recordedBy|locality|verbatimLocality)$/;
var place = /^(eventID|parentEventID|locationID|deploymentID|associatedMedia|locality|verbatimLocality|organismID)$/;
var skip = /^(decimalLatitude|decimalLongitude|coordinateUncertaintyInMeters|scientificName|eventTime|eventDate|verbatimEventDate|day|month|year|dataGeneralizations|informationWithheld)$/;
var parts = (s) => [...s.normalize("NFC").matchAll(new RegExp("\\p{L}+|\\p{N}+", "gu"))];
var telling = (key) => new RegExp("\\p{N}", "u").test(key) ? new RegExp("\\p{L}", "u").test(key) : key.length >= 5;
function links(f, hidden, published, side, out) {
  let self = null;
  const untested = /* @__PURE__ */ new Set();
  const cell = diagonal(0, side);
  const open = published.filter((j) => j.precision < 0.9 * cell || j.u > 0 && j.u < cell / 4);
  const recorded = Math.max(1, med(open.map(precision)));
  const { floor, base: base2, baseline, nearby, region } = neighbourhood(hidden, published, side, out);
  const trials = thin(open, 600);
  const best = /* @__PURE__ */ new Map();
  let named2 = false;
  function run(reason, keys, guess, key, targets = hidden, located = false) {
    const time = reason === "time" || reason === "period", bins = /* @__PURE__ */ new Map();
    const bin = (n = 0) => (time ? [1, 5, 15, 60, 240] : [1, 3, 10, 100]).filter((x2) => n > x2).length;
    for (const r of time ? thin(trials, 300) : trials) {
      const g = guess(r);
      if (!g?.helpers.length) continue;
      const k = bin(g.gap), t = bins.get(k) ?? { e: [], fair: [], floor: [], values: /* @__PURE__ */ new Set() };
      t.e.push(between(required(r.p), centre(g.helpers)));
      t.floor.push(baseline(r));
      if (located || baseline(r) > recorded) t.fair.push(required(t.e.at(-1)));
      t.values.add(key(r));
      bins.set(k, t);
    }
    for (const t of bins.values())
      if (t.fair.length >= 30 && t.values.size >= 2) {
        const half = med(t.fair);
        if (!self || half < self.half || half === self.half && place.test(keys[0] ?? "") && !named2) {
          self = {
            tested: t.fair.length,
            half,
            nineInTen: pct(t.fair, 0.9),
            family: reason,
            columns: keys,
            samePlace: half <= recorded
          };
          named2 = place.test(keys[0] ?? "");
        }
      }
    const summaries = new Map(
      [...bins].map(([k, t]) => [
        k,
        {
          ok: t.e.length >= 5 && t.values.size >= 2,
          w: med(t.e),
          q: pct(t.e, 0.75),
          nine: pct(t.e, 0.9),
          base: med(t.floor)
        }
      ])
    );
    for (const r of targets) {
      const g = guess(r);
      if (!g?.helpers.length) continue;
      const js = g.helpers;
      const local = located && js.length >= 0.9 * (g.everywhere ?? Infinity);
      if ((reason === "equal" || reason === "period" && region(r).length >= 3) && !local && js.length >= 0.9 * region(r).length)
        continue;
      const k = bin(g.gap), t = summaries.get(k), other = !t?.ok && reason === "time" && keys.includes("recordedBy");
      const p = centre(js), fl2 = local ? base2(r) : required(floor.get(r));
      let w = t?.w ?? Infinity, nine = t?.nine ?? Infinity, q = t?.q ?? Infinity;
      if (other) [w, q, nine] = fallback[k];
      if (reason === "equal" && js.length >= 3) {
        const e = js.map((j) => between(p, required(j.p)));
        w = med(e);
        nine = pct(e, 0.9);
        q = pct(e, 0.75);
      }
      w = Math.max(w, recorded);
      nine = Math.max(nine, recorded);
      const strong = (other || local || !!t && Math.max(t.w, recorded) <= 0.5 * t.base) && w <= 0.5 * fl2 && q <= base2(r);
      const strict = (time || known.test(keys[0] ?? "")) && w < 0.9 * fl2;
      const weak = !t?.ok && !other && !(local && js.length >= 3);
      if (!weak && !strong && !strict) continue;
      const points = reason === "equal" && place.test(keys[0] ?? "") || reason === "period" && r.date.precision === "day" && keys.includes("recordedBy");
      if (weak && reason !== "equal" && !points) {
        untested.add(r);
        continue;
      }
      const ev = {
        row: r,
        d: 2,
        reason,
        keys,
        fix: time ? "reduce" : reason === "row-order" ? "move" : "cut",
        severity: weak ? points ? "narrows" : "look" : strong ? "leak" : r.date.precision === "year" && time ? "look" : "narrows",
        p,
        count: js.length,
        w: weak ? void 0 : w,
        nine: weak ? void 0 : nine,
        basis: weak ? "none" : other ? "other-surveys" : "this-file"
      };
      if (time) {
        const prev = best.get(r);
        if (!prev || (ev.w ?? Infinity) < (prev.w ?? Infinity)) best.set(r, ev);
      } else out.push(ev);
    }
  }
  function confined(by) {
    const tight = (rows) => {
      const some = thin(rows, 50), c = centre(some);
      return some.every((j) => between(c, required(j.p)) <= 0.25 * cell);
    };
    const lists = [...by.values()].filter((x2) => x2.length >= 2);
    return lists.length >= 3 && !tight(open) && lists.filter(tight).length >= 0.8 * lists.length;
  }
  const places = /* @__PURE__ */ new Map();
  function remember2(v, rows) {
    const key = parts(v).map((m) => m[0]).join("").toLowerCase();
    if (telling(key) && !places.has(key)) places.set(key, rows);
  }
  function mentioned(r, text2, itself) {
    const found = [], tokens = parts(text2);
    for (let a = 0; a < tokens.length; a++) {
      let key = "";
      for (let b = a; b < Math.min(tokens.length, a + 8); b++) {
        const first2 = required(tokens[a]), last = required(tokens[b]);
        key += last[0].toLowerCase();
        const rows = places.get(key), words3 = text2.slice(first2.index, last.index + last[0].length);
        if (!rows || words3 === itself.trim()) continue;
        const some = thin(rows, 1500), helpers = some.filter((j) => nearby(r, j)).length;
        if (helpers && helpers >= 0.9 * some.length) found.push({ text: words3, helpers });
      }
    }
    return found;
  }
  const value2 = (i2) => (r) => usable(r.cells[i2]?.trim() ?? "");
  for (const [i2, name] of f.main.keys.entries()) {
    if (skip.test(name) || /^(genus|family|order|class|kingdom|phylum)$/i.test(required(f.main.headers[i2])))
      continue;
    const key = value2(i2), by = group(open, key);
    if (place.test(name)) for (const [v, rows] of by) remember2(v, rows);
    if (hidden.some((r) => by.has(key(r))))
      run(
        "equal",
        [name],
        (r) => {
          const list = by.get(key(r));
          if (!list || list.length === open.length && !place.test(name)) return;
          const some = thin(list, 1500);
          return { helpers: some.filter((j) => j !== r && nearby(r, j)), everywhere: some.length };
        },
        key,
        hidden,
        place.test(name) || confined(by)
      );
  }
  for (const r of hidden)
    for (const [i2, text2] of r.cells.entries()) {
      const column = required(f.main.keys[i2]);
      if (!text2 || skip.test(column) || !usable(text2)) continue;
      const found = mentioned(r, text2, place.test(column) ? text2 : "");
      if (found.length)
        out.push({
          row: r,
          d: 2,
          reason: "mention",
          keys: [column],
          fix: "name",
          severity: "narrows",
          names: found.map((x2) => x2.text),
          count: Math.max(...found.map((x2) => x2.helpers)),
          basis: "none"
        });
    }
  for (const [i2, name] of [...f.main.keys, "row-order"].entries()) {
    const file = name === "row-order";
    if (!file && (skip.test(name) || !hidden.some(value2(i2)))) continue;
    const key = file ? (r) => String(r.line) : value2(i2);
    const parse2 = (r) => /^(.*?)(\d{1,12})(\D*)$/.exec(key(r));
    if (!file && thin(open, 100).filter(parse2).length < 0.5 * Math.min(100, open.length)) continue;
    const by = /* @__PURE__ */ new Map();
    let total = 0;
    for (const j of open) {
      const m = parse2(j);
      if (!m) continue;
      const k = `${m[1]}|${m[3]}`, xs = by.get(k) ?? [];
      xs.push([+required(m[2]), j]);
      by.set(k, xs);
      total++;
    }
    let distinct = 0;
    for (const list of by.values()) {
      list.sort((a, b) => a[0] - b[0]);
      distinct += new Set(list.map((x2) => x2[0])).size;
    }
    if (distinct < total * 0.8) continue;
    run(
      file ? "row-order" : "order",
      [name],
      (r) => {
        const m = parse2(r);
        if (!m) return;
        const xs = by.get(`${m[1]}|${m[3]}`);
        if (!xs) return;
        const n = +required(m[2]), idx = lower(xs, (x2) => x2[0], n);
        if (file && (!xs[idx - 1] || n - required(xs[idx - 1])[0] > 3 || (xs[idx + (xs[idx]?.[1] === r ? 1 : 0)]?.[0] ?? Infinity) - n > 3))
          return;
        const pair = xs.slice(Math.max(0, idx - 4), idx + 5).filter((x2) => x2[1] !== r && nearby(r, x2[1])).sort((a, b) => Math.abs(a[0] - n) - Math.abs(b[0] - n))[0];
        if (pair) return { helpers: [pair[1]], gap: Math.abs(pair[0] - n) };
      },
      key
    );
    if (!file && [...by.values()].some(
      (xs) => xs.length >= 5 && required(xs.at(-1))[0] - required(xs[0])[0] === xs.length && xs.some(
        ([n], i3) => n - (xs[i3 - 1]?.[0] ?? n) === 2 && !hidden.some((r) => Number(parse2(r)?.[2]) === n - 1)
      )
    ))
      out.push({ row: null, d: 2, reason: "gap", keys: [name], fix: "review", severity: "look" });
  }
  for (const rec of [true, false]) {
    const who = rec ? value2(f.main.keys.indexOf("recordedBy")) : () => "*";
    const time = (r) => r.date.time;
    const by = group(
      open.filter((j) => Number.isFinite(time(j))),
      who
    );
    for (const list of by.values()) list.sort((a, b) => time(a) - time(b));
    for (const precision2 of ["instant", "day", "month", "year"]) {
      const targets = hidden.filter((r) => r.date.precision === precision2);
      if (!targets.length) continue;
      const instant = precision2 === "instant", len = { instant: 10, day: 10, month: 7, year: 4 }[precision2];
      const key = (r) => who(r) + (instant ? time(r) : r.date.iso.slice(0, len));
      const calendar2 = instant ? null : group(
        open.filter((j) => who(j) && j.date.iso),
        key
      );
      const keys = f.main.keys.filter(
        (k) => /^(eventDate|eventTime|day|month|year|verbatimEventDate)$/.test(k)
      );
      if (rec) keys.push("recordedBy");
      run(
        instant ? "time" : "period",
        keys,
        (r) => {
          if (!who(r) || !Number.isFinite(time(r))) return;
          if (calendar2)
            return { helpers: thin(calendar2.get(key(r)) ?? [], 1500).filter((j) => j !== r && nearby(r, j)) };
          const list = by.get(who(r));
          if (!list) return;
          const i2 = lower(list, time, time(r));
          let closest, gap = Infinity;
          for (const sign of [-1, 1])
            for (let k = i2 + (sign === -1 ? -1 : 0); list[k]; k += sign) {
              const j = required(list[k]), delta = Math.abs(time(j) - time(r));
              if (delta > 720 || delta >= gap) break;
              if (j !== r && nearby(r, j)) {
                closest = j;
                gap = delta;
                break;
              }
            }
          if (closest) return { helpers: [closest], gap };
        },
        key,
        targets
      );
    }
  }
  out.push(...best.values());
  return { self, untested: untested.size, recorded };
}

// src/core/internal/check.ts
var rasd = "http://rs.gbif.org/vocabulary/dwc/rasd/";
var headings = (f) => (k) => label(f.main.headers[f.main.keys.indexOf(k)] ?? k);
function describe(f, open, evidence, recorded) {
  const heading2 = headings(f);
  const coarsest = open.reduce((max2, r) => Math.max(max2, precision(r)), 0);
  return evidence.map((e, i2) => {
    const code = e.d === 6 || e.d === 2 && e.keys.some((k) => k === "habitat" || k.startsWith("field")) ? "exposureViaContextualAttribute" : e.d === 2 ? "exposureViaSurveyInformation" : [3, 4].includes(e.d) ? "speciesLocation" : null;
    const localSpread = e.reason === "surroundings" || e.reason === "equal" && (e.count ?? 0) >= 3 && (e.w ?? 0) > recorded;
    const hideRange = localSpread || e.d === 2 && (e.w ?? 0) < coarsest;
    const columns2 = e.keys.map(heading2);
    return {
      id: [e.d, String(e.row?.line ?? 0).padStart(6, "0"), e.reason, i2].join("-"),
      row: e.row?.line ?? null,
      table: "records",
      columns: columns2,
      reason: e.reason,
      detector: e.d,
      severity: e.severity,
      helpers: e.count ?? 0,
      within: hideRange ? null : e.w ?? null,
      usuallyWithin: hideRange ? null : e.nine ?? null,
      basis: hideRange ? "none" : e.basis ?? "this-file",
      measured: null,
      finerThanBlur: e.severity === "leak" && (e.d === 2 || e.reason === "surroundings"),
      alreadyPublic: false,
      leakType: code ? { iri: `${rasd}reason/${code}`, label: code.replace(/[A-Z]/g, (x2) => ` ${x2.toLowerCase()}`) } : null,
      repair: e.fix
    };
  });
}
function follow(f, hidden, open, level, evidence) {
  const side = med(hidden.map((r) => r.side >= 1e-3 ? r.side : level)) || level;
  return open.length && hidden.length ? links(f, hidden, open, Math.min(1, Math.max(level, side)), evidence) : null;
}
function cast(older, partner, o2) {
  const hidden = [.../* @__PURE__ */ new Set([...partner.keys(), ...chosen(older, o2).hidden])], set2 = new Set(hidden);
  return { hidden, open: older.rows.filter((r) => !set2.has(r) && r.p) };
}
function told(older, partner, evidence, findings, to) {
  const place2 = older.main.keys.flatMap((k) => coords.includes(k) ? [headings(older)(k)] : []);
  for (const [i2, x2] of findings.entries()) {
    const old = evidence[i2]?.row ?? null;
    expose(to, old, (old && partner.get(old)) ?? null, x2.columns.length || !old ? x2.columns : place2, x2);
  }
}
function reread(older, partner, o2, level, to) {
  const { hidden, open } = cast(older, partner, o2), evidence = [], linked = follow(older, hidden, open, level, evidence);
  inspect(older, hidden, open, level, evidence);
  told(older, partner, evidence, describe(older, open, evidence, linked?.recorded ?? 0), to);
  return hidden.filter((r) => r.unread).length;
}
function beside(f, open, partner, o2, level) {
  const to = /* @__PURE__ */ new Map();
  if (!o2.older) return to;
  const older = state(o2.older), { hidden, open: before } = cast(older, partner, o2), more = newcomers(f, open, older, before);
  if (more.length) {
    const evidence = [], linked = follow(older, hidden, more, level, evidence);
    told(older, partner, evidence, describe(older, more, evidence, linked?.recorded ?? 0), to);
  }
  return to;
}
function examine(survey, o2, repaired) {
  const f = state(survey), removed = repaired?.removed ?? false, { hidden, level } = removed ? { hidden: [], level: o2.level ?? 0.1 } : selection(f, o2), set2 = new Set(hidden), open = f.rows.filter((r) => !set2.has(r) && r.p);
  if (o2.original) verified(survey, o2.original, hidden);
  const evidence = [];
  o2.onProgress?.("links", 0, f.rows.length);
  const linked = follow(f, hidden, open, level, evidence), heading2 = headings(f);
  const selfTest = linked?.self ? { ...linked.self, columns: linked.self.columns.map(heading2) } : null;
  o2.onProgress?.("photos", 0, f.pictures.size);
  const { missing: missing2, linkedText } = inspect(f, hidden, open, level, evidence);
  const exposed = /* @__PURE__ */ new Map(), partner = /* @__PURE__ */ new Map();
  let unreadBefore = 0;
  if (o2.older) {
    const older = state(o2.older), found = match(f, older, repaired?.renamed);
    for (const r of hidden) if (found.has(r)) partner.set(required(found.get(r)), r);
    if (!repaired) unreadBefore = reread(older, partner, o2, level, exposed);
    const clues = repaired ? [] : describe(f, open, evidence, linked?.recorded ?? 0);
    compare(f, older, partner, evidence, clues, exposed);
  }
  const matched = partner.size;
  const findings = describe(f, open, evidence, linked?.recorded ?? 0);
  const leaks = findings.filter((x2) => x2.severity !== "look");
  const notChecked = [
    { code: "pixels" },
    { code: "terrain" },
    { code: "outside" }
  ];
  if (missing2) notChecked.push({ code: "missing", count: missing2 });
  if (f.extra) notChecked.push({ code: "unsupported", count: f.extra });
  const unreadable = survey.problems.some((p) => p.code === "jpeg");
  const noPhoto = ![...f.pictures.values()].some((p) => !p.unreadable);
  const absent2 = hidden.filter((r) => !r.p).length;
  if (unreadable) notChecked.push({ code: "unreadable" });
  if (absent2) notChecked.push({ code: "no-position", count: absent2 });
  const unread = hidden.filter((r) => r.unread).length + unreadBefore, others = open.filter((r) => r.unread).length, unreadDates = unread > 0 || others > 0.1 * open.length && hidden.some((r) => r.date.iso);
  if (unreadDates) notChecked.push({ code: "dates", count: unread + others });
  if (o2.older && matched && matched < hidden.length)
    notChecked.push({ code: "no-match", count: hidden.length - matched });
  if (linked?.untested) notChecked.push({ code: "few", count: linked.untested });
  const inconclusive = unreadDates || unreadable || survey.problems.some((p) => p.code === "position") || hidden.length > 0 && absent2 === hidden.length && noPhoto && !linkedText || !!o2.older && !matched && !removed;
  if (o2.original) {
    notChecked.push({ code: "private-distance" });
    if (o2.original.unmatched) notChecked.push({ code: "unmatched-original", count: o2.original.unmatched });
  }
  function skipped(n) {
    if (n === 5) return !f.pictures.size ? "no-photo" : noPhoto ? "unreadable" : void 0;
    if (n === 1) return;
    if (!hidden.length) return "no-table";
    if (n === 7) return !o2.older ? "no-older" : !matched ? "no-match" : void 0;
    if (n === 2 && !open.length) return "no-open";
    if ((n === 3 || n === 4) && absent2 === hidden.length) return "no-position";
  }
  const detectors = [1, 2, 3, 4, 5, 6, 7].map((number) => {
    const count = findings.filter((e) => e.detector === number).length;
    const whyNot = count ? void 0 : skipped(number);
    if (whyNot && !notChecked.some((x2) => x2.code === whyNot)) notChecked.push({ code: whyNot });
    return { number, ran: !whyNot, whyNot, findings: count };
  });
  const own2 = {
    toolVersion: version,
    level,
    sensitiveRows: hidden.length,
    openRows: open.length,
    openUncertainty: med(open.filter((r) => r.u).map((r) => r.u)) || null,
    rowsWithLeaks: new Set(leaks.map((x2) => x2.row).filter(Boolean)).size,
    alreadyPublicRows: null,
    closest: leaks.reduce(
      (m, x2) => x2.within === null ? m : Math.min(m ?? Infinity, x2.within),
      null
    ),
    findings,
    detectors,
    notChecked,
    selfTest,
    outcome: leaks.length ? "leaks-found" : removed ? "withheld" : inconclusive ? "inconclusive" : "no-leak-found"
  };
  return {
    own: own2,
    result: repaired ? own2 : including(own2, together(exposed, beside(f, open, partner, o2, level)), hidden.length),
    exposed,
    partner,
    unreadBefore,
    evidence,
    hidden,
    f,
    open
  };
}
var checkSurvey = (survey, o2) => examine(survey, o2).result;

// node_modules/@noble/hashes/_u64.js
var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
function setU64FromNum(view, byteOffset, n, isLE) {
  const h = fromNumH(n);
  const l = fromNumL(n);
  view.setUint32(byteOffset, isLE ? l : h, isLE);
  view.setUint32(byteOffset + 4, isLE ? h : l, isLE);
}

// node_modules/@noble/hashes/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function abool(value2, title = "") {
  if (typeof value2 !== "boolean")
    throw new TypeError(atitle(title) + "expected boolean, got type=" + typeof value2);
  return value2;
}
function abytes(value2, length, title = "") {
  if (isBytes(value2) && (length === void 0 || value2.length === length))
    return value2;
  if (length !== void 0)
    anumber(length, "length");
  const bytes = isBytes(value2);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value2.length}` : `type=${typeof value2}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
}
function aexists(instance, checkFinished = true) {
  if (checkFinished !== true && checkFinished !== false)
    throw new TypeError('"checkFinished" expected boolean, got type=' + typeof checkFinished);
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput(out, instance) {
  abytes(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
var hasHexBuiltin = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i2) => i2.toString(16).padStart(2, "0"));
function bytesToHex(bytes) {
  abytes(bytes);
  if (hasHexBuiltin)
    return bytes.toHex();
  const batch = [];
  let hex = "";
  for (const byte of bytes) {
    batch.push(hexes[byte]);
    if (batch.length === 4096) {
      hex += batch.join("");
      batch.length = 0;
    }
  }
  return hex + batch.join("");
}
function _wrapShortHash(stateful, maxLen, direct, onlyDefaultOpts = false) {
  const U8_PROTOTYPE = Uint8Array.prototype;
  const GET_PROTOTYPE = Object.getPrototypeOf;
  const IS_VIEW = ArrayBuffer.isView;
  const HAS_OWN = Object.prototype.hasOwnProperty;
  const GET_TAG = Object.getOwnPropertyDescriptor(GET_PROTOTYPE(U8_PROTOTYPE), Symbol.toStringTag).get;
  const oneShot = (msg, opts) => (
    // These intrinsic checks cannot invoke input-controlled code: Proxies fail isView before
    // getPrototypeOf, while subclasses, Buffer, cross-realm views, and forged metadata stay on the
    // stateful path. Passing all checks guarantees a plain Uint8Array, so abytes(msg) is skipped.
    onlyDefaultOpts && opts !== void 0 || !IS_VIEW(msg) || GET_PROTOTYPE(msg) !== U8_PROTOTYPE || GET_TAG.call(msg) !== "Uint8Array" || HAS_OWN.call(msg, "length") || HAS_OWN.call(msg, "buffer") || HAS_OWN.call(msg, "byteOffset") || HAS_OWN.call(msg, "byteLength") || msg.length > maxLen ? stateful(msg, opts) : direct(msg, msg.length)
  );
  return Object.freeze(Object.assign(oneShot, stateful));
}
function _initHasher(hashC, hashCons, info) {
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  if (info)
    Object.assign(hashC, info);
  return Object.freeze(hashC);
}
function _createHasher(hashCons, info) {
  const hashC = (msg, opts) => {
    const h = hashCons(opts);
    try {
      return h.update(msg).digest();
    } catch (error) {
      h.destroy();
      throw error;
    }
  };
  return _initHasher(hashC, hashCons, info);
}
var oidNist = (suffix) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
});

// node_modules/@noble/hashes/_md.js
var HashMD = class {
  blockLen;
  outputLen;
  canXOF = false;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE) {
    anumber(blockLen, "blockLen");
    anumber(outputLen, "outputLen");
    anumber(padOffset, "padOffset");
    abool(isLE, "isLE");
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data2) {
    aexists(this);
    abytes(data2);
    const { view, buffer, blockLen } = this;
    const len = data2.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        if (len - pos < 2 * blockLen && data2.byteLength - pos >= blockLen) {
          buffer.set(len === blockLen ? data2 : data2.subarray(pos, pos + blockLen));
          this.process(view, 0);
          buffer.fill(0);
          pos += blockLen;
          processed = true;
          continue;
        }
        const dataView = createView(data2);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data2 : data2.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data2.length;
    if (processed)
      this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum(view, blockLen - 8, this.length * 8, isLE);
    this.process(view, 0);
    this.roundClean();
    const len = this.outputLen;
    const outLen = len / 4;
    const state2 = this.get();
    if (len % 4 || outLen > state2.length)
      throw new Error("invalid outputLen");
    for (let i2 = 0, p = 0; i2 < outLen; i2++, p += 4) {
      const w = state2[i2];
      if (isLE) {
        out[p] = w;
        out[p + 1] = w >>> 8;
        out[p + 2] = w >>> 16;
        out[p + 3] = w >>> 24;
      } else {
        out[p] = w >>> 24;
        out[p + 1] = w >>> 16;
        out[p + 2] = w >>> 8;
        out[p + 3] = w;
      }
    }
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to) {
    const { buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (pos)
      to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
function _primeRoots(out, fn, check) {
  let h = 0;
  for (let p = 2, i2 = 0; i2 < out.length; p++) {
    let d = 2;
    while (p % d)
      d++;
    if (d === p) {
      const w = fn(p) % 1 * 2 ** 32 | 0;
      out[i2++] = w;
      h = (h << 5) - h + w | 0;
    }
  }
  if (h !== check)
    throw new Error("invalid SHA2 constants");
  return out;
}
var SHA256_IV = /* @__PURE__ */ _primeRoots(
  /* @__PURE__ */ new Uint32Array(8),
  Math.sqrt,
  -1516613119
);

// node_modules/@noble/hashes/sha2.js
var SHA256_K = /* @__PURE__ */ _primeRoots(
  /* @__PURE__ */ new Int32Array(64),
  Math.cbrt,
  -366505483
);
var SHA256_W = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64));
var sha256OneShotBusy = false;
function setBig32(out, pos, word2) {
  out[pos] = word2 >>> 24;
  out[pos + 1] = word2 >>> 16;
  out[pos + 2] = word2 >>> 8;
  out[pos + 3] = word2;
}
var SHA256_S = /* @__PURE__ */ new Int32Array(8);
function sha256Compress(S, W) {
  let A = S[0], B = S[1], C = S[2], D2 = S[3], E = S[4], F = S[5], G = S[6], H = S[7];
  let T1 = 0, T2 = 0;
  for (let i2 = 0; i2 < 64; i2 += 2) {
    const j = i2 & 15;
    let w0 = W[j];
    if (i2 >= 16) {
      const W15 = W[j + 1 & 15], W2 = W[j + 14 & 15];
      w0 = (w0 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0;
      W[j] = w0;
    }
    T1 = ((H + SHA256_K[i2] | 0) + w0 | 0) + (G ^ E & (F ^ G)) | 0;
    T1 = T1 + ((E >>> 6 | E << 26) ^ (E >>> 11 | E << 21) ^ (E >>> 25 | E << 7)) | 0;
    T2 = ((A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10)) + (A & B ^ C & (A ^ B)) | 0;
    H = G;
    G = F;
    F = E;
    E = D2 + T1 | 0;
    D2 = C;
    C = B;
    B = A;
    A = T1 + T2 | 0;
    const j1 = i2 + 1 & 15;
    let w1 = W[j1];
    if (i2 >= 16) {
      const W15 = W[j1 + 1 & 15], W2 = W[j1 + 14 & 15];
      w1 = (w1 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j1 + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0;
      W[j1] = w1;
    }
    T1 = ((H + SHA256_K[i2 + 1] | 0) + w1 | 0) + (G ^ E & (F ^ G)) | 0;
    T1 = T1 + ((E >>> 6 | E << 26) ^ (E >>> 11 | E << 21) ^ (E >>> 25 | E << 7)) | 0;
    T2 = ((A >>> 2 | A << 30) ^ (A >>> 13 | A << 19) ^ (A >>> 22 | A << 10)) + (A & B ^ C & (A ^ B)) | 0;
    H = G;
    G = F;
    F = E;
    E = D2 + T1 | 0;
    D2 = C;
    C = B;
    B = A;
    A = T1 + T2 | 0;
  }
  S[0] = A + S[0] | 0;
  S[1] = B + S[1] | 0;
  S[2] = C + S[2] | 0;
  S[3] = D2 + S[3] | 0;
  S[4] = E + S[4] | 0;
  S[5] = F + S[5] | 0;
  S[6] = G + S[6] | 0;
  S[7] = H + S[7] | 0;
}
function sha256OneShotCore(input, len, IV, outputLen, W, S) {
  S.set(IV);
  for (let start = 0; ; start += 64) {
    const blockLen = Math.min(64, Math.max(0, len - start));
    let pos = 0;
    for (; pos + 4 <= blockLen; pos += 4) {
      const offset2 = start + pos;
      W[pos >>> 2] = input[offset2] << 24 | input[offset2 + 1] << 16 | input[offset2 + 2] << 8 | input[offset2 + 3];
    }
    for (let i2 = pos >>> 2; i2 < 16; i2++)
      W[i2] = 0;
    let word2 = 0;
    let shift = 24;
    for (; pos < blockLen; pos++, shift -= 8)
      word2 |= input[start + pos] << shift;
    if (len >= start && blockLen < 64)
      W[pos >>> 2] = word2 | 128 << shift;
    const last = len - start < 56;
    if (last)
      W[15] = len * 8;
    sha256Compress(S, W);
    if (last)
      break;
  }
  const out = new Uint8Array(outputLen);
  for (let pos = 0; pos < outputLen; pos += 4)
    setBig32(out, pos, S[pos >>> 2]);
  return out;
}
function sha256HashOneShot(input, len, IV, outputLen) {
  const shared2 = !sha256OneShotBusy;
  const W = shared2 ? SHA256_W : new Int32Array(16);
  const S = shared2 ? SHA256_S : new Int32Array(8);
  if (shared2)
    sha256OneShotBusy = true;
  try {
    return sha256OneShotCore(input, len, IV, outputLen, W, S);
  } finally {
    for (let i2 = 0; i2 < 16; i2++)
      W[i2] = 0;
    for (let i2 = 0; i2 < 8; i2++)
      S[i2] = 0;
    if (shared2)
      sha256OneShotBusy = false;
  }
}
function sha256Wrap(stateful, IV) {
  const outputLen = stateful.outputLen;
  return _wrapShortHash(stateful, 119, (input, len) => sha256HashOneShot(input, len, IV, outputLen));
}
var SHA2_32B = class extends HashMD {
  // Chaining value in one Int32Array(8), updated in place by the shared sha256Compress().
  S;
  constructor(outputLen, IV) {
    super(64, outputLen, 8, false);
    const S = new Int32Array(8);
    S.set(IV);
    this.S = S;
  }
  get() {
    return this.S;
  }
  _cloneInto(to) {
    (to ||= new this.constructor()).S.set(this.S);
    return this._cloneIntoMeta(to);
  }
  process(view, offset2) {
    for (let i2 = 0; i2 < 16; i2++, offset2 += 4)
      SHA256_W[i2] = view.getInt32(offset2, false);
    sha256Compress(this.S, SHA256_W);
  }
  roundClean() {
    for (let i2 = 0; i2 < 16; i2++)
      SHA256_W[i2] = 0;
  }
  destroy() {
    this.destroyed = true;
    this.buffer.fill(0);
    for (let i2 = 0; i2 < 8; i2++)
      this.S[i2] = 0;
  }
};
var _SHA256 = class extends SHA2_32B {
  constructor() {
    super(32, SHA256_IV);
  }
};
var sha256 = /* @__PURE__ */ sha256Wrap(
  /* @__PURE__ */ _createHasher(() => new _SHA256(), /* @__PURE__ */ oidNist(1)),
  SHA256_IV
);

// src/core/internal/edits.ts
var revealingPath = (name) => name.split("/").some((part) => scan(part).length);
var latitude = "decimalLatitude";
var longitude = "decimalLongitude";
var spread2 = "coordinateUncertaintyInMeters";
var heights = ["minimumElevationInMeters", "maximumElevationInMeters", "verbatimElevation"];
function markOf(k, cell, comma) {
  const m = /\d+([.,])\d+(?![\d.,])/.exec(digits(cell));
  if (!m) return;
  const grouped = !/^decimal/.test(k) && comma !== "decimal" && /^[1-9]\d{0,2}[.,]\d{3}$/.test(m[0]);
  return grouped ? void 0 : m[1];
}
function remember(t, comma) {
  const usual = /* @__PURE__ */ new Map();
  for (const k of [latitude, longitude, spread2, ...heights]) {
    const i2 = t.keys.indexOf(k);
    let commas2 = 0;
    if (i2 >= 0)
      for (const r of t.rows) {
        const mark = markOf(k, r[i2] ?? "", comma);
        if (mark) commas2 += mark === "," ? 1 : -1;
      }
    if (commas2) usual.set(k, commas2 > 0 ? "," : ".");
  }
  const file = usual.get(latitude) ?? usual.get(longitude) ?? usual.get(spread2) ?? ".";
  return (k, cell) => markOf(k, cell, comma) ?? usual.get(k) ?? file;
}
var clone = (t, comma) => ({
  ...t,
  mark: remember(t, reading(t, comma)),
  headers: [...t.headers],
  keys: [...t.keys],
  rows: t.rows.map((r) => r.slice())
});
var set = (t, r, k, v) => {
  let i2 = t.keys.indexOf(k);
  if (i2 < 0) {
    if (t.meta || !["coordinateUncertaintyInMeters", "informationWithheld", "dataGeneralizations"].includes(k))
      return;
    i2 = t.keys.length;
    t.keys.push(k);
    t.headers.push(k);
    for (const row of t.rows) row.push("");
  }
  r[i2] = v;
};
var setNumber = (t, r, k, v) => set(t, r, k, /^[+-]?\d+[.,]\d+$/.test(v) ? v.replace(/[.,]/, t.mark(k, get(t, r, k))) : v);
function setPlace(t, r, lat, lon) {
  setNumber(t, r, latitude, lat);
  setNumber(t, r, longitude, lon);
}
var setUncertainty = (t, r, m) => setNumber(t, r, spread2, String(kilometres(t) ? Math.ceil(m) / 1e3 : m));
var roundHeights = (t, k, v) => v.replace(/-?\d+(?:[.,]\d+)*/g, (n) => {
  const group2 = t.mark(k, "") === "," ? "." : ",";
  const grouped = new RegExp(`^-?\\d{1,3}(?:\\${group2}\\d{3})+(?!\\d)`).test(n);
  const height = Number((grouped ? n.replaceAll(group2, "") : n).replace(",", "."));
  return Number.isFinite(height) ? String(Math.round(height / 500) * 500) : "";
});
function grid(t, r, level, comma) {
  const a = axis(get(t, r, "decimalLatitude")), b = axis(get(t, r, "decimalLongitude"));
  if (!Number.isFinite(a + b) || !(a || b)) return false;
  const sq = toSquare(a, b, level);
  const u = stated(t, r, comma) ?? 0;
  if (u >= sq.uncertainty && a === Number(sq.latitude) && b === Number(sq.longitude)) return false;
  setPlace(t, r, sq.latitude, sq.longitude);
  setUncertainty(t, r, sq.uncertainty + Math.ceil(u));
  return true;
}
function withoutNames(s, names2) {
  if (!/\s/.test(s.trim())) return "[withheld]";
  return [...names2].sort((a, b) => b.length - a.length).reduce((text2, name) => text2.replaceAll(name, "[withheld]"), s);
}
function redact(s) {
  const normal2 = digits(s).replaceAll("_", " ");
  let out = s;
  for (const hit of scan(s)) {
    const start = normal2.indexOf(hit.text);
    if (start < 0) return "[position withheld]";
    out = out.replaceAll(s.slice(start, start + hit.text.length), "[position withheld]");
  }
  return scan(out).length ? "[position withheld]" : out;
}
function camera(tables, hidden, drop, level, comma) {
  const [t, d, m] = tables;
  const dep = new Set(hidden.map((r) => get(t, r.cells, "deploymentID")));
  if (drop) {
    const ids = new Set(t.rows.map((r) => get(t, r, "mediaID")).filter(Boolean)), events = new Set(t.rows.map((r) => get(t, r, "eventID")).filter(Boolean));
    m.rows = m.rows.filter((r) => ids.has(get(m, r, "mediaID")) || events.has(get(m, r, "eventID")));
    const used = new Set(t.rows.map((r) => get(t, r, "deploymentID")));
    d.rows = d.rows.filter((r) => used.has(get(d, r, "deploymentID")));
  } else {
    for (const table of tables)
      for (const r of table.rows)
        if (dep.has(get(table, r, "deploymentID"))) {
          if (table === d) {
            grid(table, r, level, comma);
            set(table, r, "locationID", "[withheld]");
          }
          table.headers.forEach((k, i2) => {
            if (/^(locationName|deploymentStart|deploymentEnd|timestamp|eventStart|eventEnd|exifData)$/i.test(k))
              r[i2] = "";
          });
        }
  }
  return new Set(m.rows.map((r) => base(get(m, r, "associatedMedia"))));
}
function carry(tables, keys, moved) {
  const place2 = new Map(moved.map((id, i2) => [id, i2 + 1]));
  for (const t of tables.slice(1)) {
    if (!t.meta) continue;
    for (const row of t.rows) {
      const id = get(t, row, "coreid");
      set(t, row, "coreid", keys.get(id) ?? id);
    }
    const at = (row) => place2.get(get(t, row, "coreid")) ?? 0;
    t.rows.sort((a, b) => at(a) - at(b));
  }
}
function reduce(t, c, r) {
  const d = r.date, rec = get(t, c, "recordedBy");
  if (d.precision !== "instant" && rec && rec !== "[withheld]") {
    set(t, c, "recordedBy", "[withheld]");
    return;
  }
  const iso = d.iso.slice(0, { instant: 10, day: 7, month: 4, year: 0, withheld: 0 }[d.precision]);
  for (const k of ["eventTime", "startDayOfYear", "endDayOfYear", "eventEnd"]) set(t, c, k, "");
  for (const k of ["eventDate", "verbatimEventDate"]) if (get(t, c, k)) set(t, c, k, iso);
  for (const [i2, k] of ["year", "month", "day"].entries()) set(t, c, k, iso.split("-")[i2] ?? "");
}
function redactJsonValue(v) {
  if (typeof v === "string") return redact(v);
  if (Array.isArray(v)) {
    if (v.length >= 2 && v.every((x2) => typeof x2 === "number") && scan(v.join(", ")).length)
      return "[position withheld]";
    return v.map(redactJsonValue);
  }
  if (v && typeof v === "object") {
    const out = {};
    for (const [k, val2] of Object.entries(v)) {
      if (geographicKey(k)) continue;
      out[k] = redactJsonValue(val2);
    }
    return out;
  }
  return v;
}
function redactTextFile(name, text2) {
  if (name.toLowerCase().endsWith(".json")) {
    try {
      const cleaned = JSON.stringify(redactJsonValue(JSON.parse(text2)), null, 2);
      if (!scan(cleaned).length) return cleaned;
    } catch {
    }
  }
  return redact(text2);
}
function writeCopy(f, tables, drop, removed, omitted, retained) {
  let cleaned = 0;
  for (const table of tables.slice(1)) {
    if (table.meta) table.rows = table.rows.filter((r) => !removed.has(get(table, r, "coreid")));
    for (const row of table.rows) for (const [i2, v] of row.entries()) if (scan(v).length) row[i2] = redact(v);
  }
  for (const table of tables) {
    table.headers = table.headers.map((h, i2) => scan(h).length ? `column ${i2 + 1}` : h);
    table.skip = table.skip.map((line) => line.map(redact));
  }
  const files2 = tables.map(serialize).map((file) => revealingPath(file.name) ? { ...file, name: "survey.csv" } : file);
  for (const file of f.files) {
    if (tables.some((t) => t.name === file.name)) continue;
    const n = base(file.name), pic = f.pictures.get(n);
    if (pic) {
      if (drop && (omitted.has(n) || !f.rows.length || retained && !retained.has(n))) continue;
      if (!pic.clean) throw new InputProblem("jpeg");
      cleaned++;
      files2.push({
        name: revealingPath(file.name) ? `image-${files2.length}.jpg` : file.name,
        bytes: pic.clean
      });
    } else if (/\.(xml|json|txt)$/i.test(n)) {
      const source = readText(file.bytes);
      files2.push(
        writeText(
          revealingPath(file.name) ? scan(n).length ? `metadata-${files2.length}.${n.split(".").at(-1)}` : n : file.name,
          redactTextFile(n, source.text),
          source
        )
      );
    }
  }
  return { files: files2, cleaned };
}

// src/core/internal/note.ts
var types = {
  grid: "coordinatesReplacedByGrid",
  month: "generaliseDateToMonth",
  year: "generaliseDateToYear",
  cut: "withholdAttributes",
  order: "withholdAttributes",
  locality: "generaliseLocality",
  omit: "withholdRecords"
};
var fields = "treatmentID treatmentField verbatimTreatmentReason treatmentReason treatmentReasonIRI treatmentReasonSource treatmentType verbatimTreatmentType treatmentTypeIRI treatmentTypeSource treatmentDescription treatmentStartDate treatmentEndDate treatmentOrganization treatmentOrganizationID treatmentInEffect".split(
  " "
);
function note(log, published, date = "", org = "") {
  const treatments = [fields], joins2 = [["occurrenceID", "treatmentID"]];
  for (const [action, ids] of log) {
    const k = `T${treatments.length}`, reason = ["cut", "order", "year", "month"].includes(action) ? "exposureViaSurveyInformation" : "speciesLocation", type = types[action];
    const field = {
      grid: "decimalLatitude decimalLongitude",
      month: "eventDate",
      year: "eventDate",
      cut: "attributes",
      omit: "record",
      order: "row order",
      locality: "locality"
    }[action];
    treatments.push([
      k,
      field,
      "",
      reason,
      `${rasd}reason/${reason}`,
      "RASD v0.3",
      type,
      "",
      `${rasd}treatment/${type}`,
      "RASD v0.3",
      action === "order" ? `${ids.size} records moved to the end of the table and shuffled. Their place in the file no longer shows when or where they were recorded.` : `${ids.size} records`,
      /^\d{4}-\d\d-\d\d$/.test(date) ? date : "",
      "",
      label(org),
      "",
      "true"
    ]);
    if (action === "omit") continue;
    const names2 = [...ids].map((from) => published.get(from) ?? "").filter((id) => id && label(id) === id);
    for (const id of names2.sort()) joins2.push([id, k]);
  }
  return [fileOf("treatment.csv", csv(treatments)), fileOf("occurrence-treatment.csv", csv(joins2))];
}

// src/core/internal/sequence.ts
var numbered = (s) => /^(.*?)(\d{1,12})(\D*)$/.exec(s.trim());
function followsDates(f, open) {
  const dated = open.filter((r) => Number.isFinite(r.date.time)).sort((a, b) => a.date.time - b.date.time);
  return f.main.keys.filter((name, i2) => {
    if (skip.test(name) || /Elevation|Depth/.test(name)) return false;
    const series = /* @__PURE__ */ new Map();
    for (const r of dated) {
      const m = numbered(r.cells[i2] ?? "");
      if (!m) continue;
      const kind = `${m[1]}|${m[3]}`, list = series.get(kind) ?? [];
      list.push({ n: Number(m[2]), time: r.date.time });
      series.set(kind, list);
    }
    let up = 0, down = 0;
    for (const list of series.values())
      for (let step = 1; step < list.length; step *= 2)
        for (let k = step; k < list.length; k++) {
          const a = required(list[k - step]), b = required(list[k]);
          if (a.time === b.time || a.n === b.n) continue;
          if (b.n > a.n) up++;
          else down++;
        }
    return Math.max(up, down) > 0 && Math.max(up, down) >= 0.75 * (up + down);
  });
}

// src/core/internal/repair.ts
var hash = (s) => bytesToHex(sha256(new TextEncoder().encode(s)));
var plans = ["links", "links-wider", "links-neighbours", "leave-out"];
function perform(s, name, o2, start = examine(s, o2)) {
  if (!plans.includes(name) || !o2.salt) throw new InputProblem("option");
  const before = start.own, drop = name === "leave-out", cam = s.kind === "camera-trap-package";
  if (!drop && s.problems.some((p) => p.code === "position")) throw new InputProblem("position");
  const originalPoints = o2.original ? verified(s, o2.original, start.hidden) : null;
  const teams = new Map(
    start.hidden.map((r) => [value(start.f, r, "occurrenceID"), value(start.f, r, "recordedBy")])
  );
  const level = name === "links-wider" ? required(levels[Math.max(0, levels.indexOf(before.level) - 1)]) : before.level;
  const log = /* @__PURE__ */ new Map(), fields2 = /* @__PURE__ */ Object.create(null), keyPairs = [["old", "new"]], renamed = /* @__PURE__ */ new Map(), published = /* @__PURE__ */ new Map();
  const record = (change, from) => {
    const ids = log.get(change) ?? /* @__PURE__ */ new Set();
    ids.add(from);
    log.set(change, ids);
  };
  let origin = start.f.rows.map((r) => value(start.f, r, "occurrenceID") || `row-${r.line}`);
  const moved = /* @__PURE__ */ new Set();
  let current = start, files2 = [], passes = 0, others = 0, cleaned = 0;
  const omitted = /* @__PURE__ */ new Set();
  for (; passes < 10; ) {
    passes++;
    o2.onProgress?.("repair", passes, 10);
    const { f, evidence, hidden } = current, tables = f.tables.map((table) => clone(table, f.opts.comma)), t = tables[0] ?? clone(f.main);
    const held = new Set(hidden), squares = new Set(
      hidden.filter((r) => r.p).map((r) => JSON.stringify(toSquare(...required(r.p), level)))
    );
    const older = o2.older ? state(o2.older) : null, previous = older ? match(f, older, renamed) : null;
    const by = /* @__PURE__ */ new Map();
    for (const e of evidence)
      if (e.row && (e.severity !== "look" || e.reason === "height" && o2.roundHeights)) {
        const list = by.get(e.row) ?? [];
        list.push(e);
        by.set(e.row, list);
      }
    const leaks = evidence.filter((e) => e.severity !== "look"), shorten = leaks.some((e) => e.fix === "reduce"), running = shorten && !cam && !drop ? followsDates(f, current.open) : [], move = leaks.some((e) => e.row && e.d === 2 && ["move", "reduce", "cut", "name"].includes(e.fix)), rekey = running.includes("occurrenceID") || leaks.some((e) => e.fix === "cut" && e.keys.includes("occurrenceID"));
    const first2 = /* @__PURE__ */ new Map(), removed = /* @__PURE__ */ new Set();
    const keys = /* @__PURE__ */ new Map();
    const rows = [], later = [];
    for (const [i2, r] of f.rows.entries()) {
      const cells = required(t.rows[i2]), id = value(f, r, "occurrenceID") || `row-${r.line}`, from = origin[i2] ?? id;
      if (held.has(r) && drop) {
        removed.add(id);
        for (const name2 of value(f, r, "associatedMedia").split(/[|;]/)) omitted.add(base(name2.trim()));
        record("omit", from);
        continue;
      }
      if (rekey) {
        const key = hash(o2.salt + id).slice(0, 16);
        if (!scan(id).length) keyPairs.push([id, key]);
        renamed.set(key, renamed.get(id) ?? id);
        keys.set(id, key);
        set(t, cells, "occurrenceID", key);
      }
      published.set(from, get(t, cells, "occurrenceID"));
      if (!held.has(r)) {
        if (passes === 1 && name === "links-neighbours" && r.p && squares.has(JSON.stringify(toSquare(...r.p, level))) && // A large uncertainty can accompany very precise written axes.
        // Treat neighbours by grid membership, independent of a link.
        r.precision < diagonal(0, level) && grid(t, cells, level, f.opts.comma)) {
          others++;
          record("grid", from);
        }
        rows.push({ cells, from });
        continue;
      }
      const findings = by.get(r) ?? [];
      const old = previous?.get(r);
      const prior = old?.p && older && r.p && findings.some((e) => e.reason === "overlap") ? old : null;
      const update = (k, v) => set(t, cells, k, v);
      if (prior && older) {
        setPlace(t, cells, value(older, prior, "decimalLatitude"), value(older, prior, "decimalLongitude"));
        if (prior.u) setUncertainty(t, cells, prior.u);
        else update("coordinateUncertaintyInMeters", value(older, prior, "coordinateUncertaintyInMeters"));
        record("cut", from);
      } else if (!cam && r.p && (findings.some((e) => e.reason === "precision") || passes === 1 && r.side < level && name === "links-wider")) {
        const sq = toSquare(...r.p, level);
        setPlace(t, cells, sq.latitude, sq.longitude);
        setUncertainty(t, cells, sq.uncertainty + Math.ceil(r.u));
        record("grid", from);
      }
      for (const e of findings) {
        if (e.reason === "repeat") {
          const origPt = passes === 1 ? originalPoints?.get(r) : void 0;
          if (origPt) {
            const sq = toSquare(...origPt, level);
            setPlace(t, cells, sq.latitude, sq.longitude);
            setUncertainty(t, cells, sq.uncertainty);
            record("grid", from);
          } else {
            const k = required(e.keys[0]), group2 = `${k}|${value(f, r, k)}`, source = first2.get(group2);
            if (!source) first2.set(group2, r);
            else {
              setPlace(t, cells, value(f, source, "decimalLatitude"), value(f, source, "decimalLongitude"));
              update("coordinateUncertaintyInMeters", value(f, source, "coordinateUncertaintyInMeters"));
            }
            record("cut", from);
          }
        }
        if (e.fix === "cut" || e.fix === "redact" || e.fix === "round" || e.fix === "name")
          for (const k of e.keys) {
            if (cam && ["deploymentID", "occurrenceID", "mediaID"].includes(k) || k === "occurrenceID" && rekey)
              continue;
            const v = get(t, cells, k);
            if (!v) continue;
            const next = e.fix === "redact" ? redact(v) : e.fix === "name" ? withoutNames(v, e.names ?? []) : e.fix === "round" ? roundHeights(t, k, v) : /Elevation|Number/.test(k) || cam && k === "eventID" ? "" : "[withheld]";
            if (v !== next) {
              update(k, next);
              fields2[k] = (fields2[k] ?? 0) + 1;
              record("cut", from);
            }
          }
        if (e.fix === "strip") record("cut", from);
      }
      if (findings.some((e) => e.fix === "reduce")) {
        for (const k of running)
          if (k !== "occurrenceID" && get(t, cells, k)) {
            update(k, /Number/.test(k) ? "" : "[withheld]");
            fields2[k] = (fields2[k] ?? 0) + 1;
            record("cut", from);
          }
        reduce(t, cells, r);
        const length = get(t, cells, "eventDate").length;
        const team = teams.get(id);
        if (team && get(t, cells, "eventDate") !== value(f, r, "eventDate") && length > 0 && !findings.some((e) => e.fix === "cut" && e.keys.includes("recordedBy")))
          update("recordedBy", team);
        record(length === 7 ? "month" : length === 4 ? "year" : "cut", from);
      }
      if (findings.some((e) => e.reason === "offset")) record("locality", from);
      if (move) {
        record("order", from);
        moved.add(from);
      }
      if (!cam && [...log.values()].some((ids) => ids.has(from))) {
        for (const [key, msg] of [
          ["informationWithheld", "Linked attributes restricted."],
          ["dataGeneralizations", "See treatment record."]
        ]) {
          const v = get(t, cells, key);
          if (!v.includes(msg)) update(key, `${v} ${msg}`.trim());
        }
      }
      (move ? later : rows).push({ cells, from });
    }
    const shuffled = later.map((line) => ({ line, at: hash(o2.salt + line.cells.join("|")) })).sort((a, b) => a.at.localeCompare(b.at)).map((x2) => x2.line);
    const lines = [...rows, ...shuffled];
    t.rows = lines.map((x2) => x2.cells);
    origin = lines.map((x2) => x2.from);
    if (!cam)
      carry(
        tables,
        keys,
        shuffled.map((x2) => get(t, x2.cells, "occurrenceID"))
      );
    const retained = cam ? camera(tables, hidden, drop, level, f.opts.comma) : null;
    if (cam && !drop) {
      for (const r of hidden) record("grid", value(f, r, "occurrenceID"));
      others = f.rows.filter(
        (r) => !held.has(r) && hidden.some((h) => value(f, h, "deploymentID") === value(f, r, "deploymentID"))
      ).length;
    }
    const copy = writeCopy(f, tables, drop, removed, omitted, retained);
    files2 = copy.files;
    if (passes === 1) cleaned = copy.cleaned;
    if (!t.rows.length && f.rows.length || !files2.length) {
      current = {
        ...start,
        hidden: [],
        open: [],
        evidence: [],
        exposed: /* @__PURE__ */ new Map(),
        own: {
          ...before,
          selfTest: null,
          detectors: before.detectors.map((d) => ({
            ...d,
            ran: false,
            findings: 0,
            whyNot: "no-table"
          })),
          notChecked: [{ code: "no-table" }],
          sensitiveRows: 0,
          rowsWithLeaks: 0,
          findings: [],
          outcome: "withheld",
          closest: null
        }
      };
      break;
    }
    const after = openSurvey(files2, f.opts);
    current = examine(after, { sensitive: o2.sensitive, level, older: o2.older }, { removed: drop, renamed });
    if (drop) break;
    if (!current.evidence.some(
      (e) => e.severity !== "look" && !["surroundings", "unblurred"].includes(e.reason)
    ))
      break;
    if (cam) break;
    if (passes === 10) throw new InputProblem("repair");
  }
  const unmatched = drop && !!o2.older && !start.partner.size, doubt = current.own.outcome !== "leaks-found" && (unmatched || start.unreadBefore > 0);
  const own2 = {
    ...current.own,
    outcome: doubt ? "inconclusive" : current.own.outcome,
    notChecked: [
      ...current.own.notChecked,
      ...unmatched ? [{ code: "no-match" }] : [],
      ...start.unreadBefore ? [{ code: "dates", count: start.unreadBefore }] : []
    ]
  };
  const partner = new Map([...start.partner, ...current.partner]), lasting = together(start.exposed, current.exposed), joined = beside(current.f, current.open, partner, o2, before.level), recheck = including(own2, together(lasting, joined), before.sensitiveRows);
  const dates3 = { instant: 0, day: 0, month: 0, year: 0, withheld: 0 };
  for (const r of current.hidden) dates3[r.date.precision]++;
  const plan = {
    name,
    recommended: false,
    reachesLevel: recheck.outcome === "withheld" || recheck.outcome === "no-leak-found",
    leaksBefore: before.rowsWithLeaks,
    leaksAfter: own2.rowsWithLeaks,
    alreadyPublicRows: recheck.alreadyPublicRows,
    closestBefore: before.closest,
    closestAfter: own2.closest,
    squareBefore: med(start.hidden.map((r) => r.side * 111320)) || null,
    squareAfter: med(current.hidden.map((r) => r.side * 111320)) || null,
    dates: dates3,
    fieldsWithheld: fields2,
    otherRowsChanged: others,
    rowsLeftOut: drop ? start.hidden.length : 0,
    photographsCleaned: cleaned,
    rowsMoved: moved.size,
    passes
  };
  const output = {
    files: start.f.zip ? [{ name: "survey.zip", bytes: zip(files2) }] : files2,
    note: note(log, published, o2.date, o2.organisation),
    privateKey: keyPairs.length > 1 ? fileOf("PRIVATE-identifiers.csv", csv(keyPairs)) : null,
    recheck
  };
  return { plan, output, clean: ["withheld", "no-leak-found"].includes(current.own.outcome) };
}
function applyPlan(s, name, o2) {
  return perform(s, name, o2).output;
}

// src/core/report.ts
var reasons = {
  written: [
    "A field or file name contains a position.",
    "Un campo o nombre de archivo contiene una posici\xF3n."
  ],
  words: [
    "A three-word address may identify the place.",
    "Una direcci\xF3n de tres palabras puede identificar el lugar."
  ],
  equal: ["Other rows with this value show a place.", "Otras filas con este valor muestran un lugar."],
  mention: [
    "This text names a station or place that other rows show.",
    "Este texto nombra una estaci\xF3n o un lugar que otras filas muestran."
  ],
  order: ["Nearby serial numbers connect records.", "Los n\xFAmeros consecutivos vinculan registros."],
  "row-order": [
    "Rows on either side show where the team worked.",
    "Las filas contiguas muestran d\xF3nde trabaj\xF3 el equipo."
  ],
  gap: [
    "A gap in the sequence can reveal an omission.",
    "Un salto en la secuencia puede revelar una omisi\xF3n."
  ],
  time: [
    "A nearby observation in time shows a place.",
    "Una observaci\xF3n cercana en el tiempo muestra un lugar."
  ],
  period: [
    "Other observations in this period show a place.",
    "Otras observaciones del per\xEDodo muestran un lugar."
  ],
  repeat: [
    "Different blurs of the same place can be combined.",
    "Se pueden combinar varios difuminados distintos del mismo lugar."
  ],
  precision: [
    "The coordinate is finer than the chosen blur.",
    "La coordenada es m\xE1s precisa que el nivel elegido."
  ],
  unblurred: [
    "This row is as precise as the rows you left open. It does not look blurred.",
    "Esta fila es tan precisa como las que dejaste abiertas. No parece difuminada."
  ],
  uncertainty: [
    "The uncertainty is smaller than half the grid diagonal.",
    "La incertidumbre es menor que media diagonal de la celda."
  ],
  surroundings: [
    "Other records cluster in a small area.",
    "Otros registros se concentran en un \xE1rea peque\xF1a."
  ],
  photo: ["The photograph or its name contains a position.", "La foto o su nombre contiene una posici\xF3n."],
  unmatched: [
    "A photo with a position has no matching sensitive row.",
    "Una foto con posici\xF3n no tiene fila sensible asociada."
  ],
  offset: [
    "Distance and direction narrow the search. Place size is excluded.",
    "La distancia y el rumbo acotan la b\xFAsqueda. Se excluye el tama\xF1o del lugar."
  ],
  height: [
    "Exact height may help. We have no terrain model.",
    "La altura exacta puede ayudar. No hay modelo del terreno."
  ],
  place: [
    "Some locality names occur on hidden rows alone.",
    "Algunas localidades aparecen solo en filas ocultas."
  ],
  older: [
    "Already public. Ask the portal to withdraw the older copy.",
    "Ya es p\xFAblico. Pide al portal que retire la copia anterior."
  ],
  deployment: ["The camera deployment gives away the place.", "La ubicaci\xF3n de la c\xE1mara revela el lugar."],
  overlap: ["Different versions may narrow the search.", "Dos versiones pueden acotar la b\xFAsqueda."]
};
var missing = {
  dates: ["dates we could not read", "fechas que no pudimos leer"],
  few: [
    "selected rows whose date or number has too few open rows to test",
    "filas elegidas cuya fecha o n\xFAmero tiene muy pocas filas abiertas para probar"
  ],
  terrain: ["terrain and reserve boundaries", "terreno y l\xEDmites de reservas"],
  outside: ["outside knowledge", "informaci\xF3n externa"],
  pixels: ["signs and text in pictures", "se\xF1ales y texto en fotos"],
  missing: ["missing photographs", "fotos ausentes"],
  unreadable: ["unreadable pictures", "fotos ilegibles"],
  unsupported: ["other media", "otros medios"],
  "private-distance": ["private-original distances withheld", "distancias al original privado omitidas"],
  "unmatched-original": ["unmatched originals", "originales sin pareja"],
  "no-photo": ["no photographs supplied", "sin fotos"],
  "no-open": ["no other row shows a place", "ninguna otra fila muestra un lugar"],
  "no-older": ["no previous file", "sin copia anterior"],
  "no-table": ["no selected rows to test", "sin filas seleccionadas para revisar"],
  "no-match": ["rows with no match in the older copy", "filas sin pareja en la copia anterior"],
  "no-position": ["rows without usable positions", "filas sin ubicaciones v\xE1lidas"]
};
var repairs = {
  redact: ["Remove position", "Quitar posici\xF3n"],
  cut: ["Withhold field", "Ocultar campo"],
  name: ["Remove the place name", "Quitar el nombre del lugar"],
  move: ["Move rows", "Mover filas"],
  reduce: ["Reduce date precision", "Reducir precisi\xF3n de fecha"],
  reuse: ["Use one blur", "Usar un solo difuminado"],
  grid: ["Review grid size", "Revisar cuadr\xEDcula"],
  strip: ["Remove metadata", "Quitar metadatos"],
  round: ["Round height", "Redondear altura"],
  withdraw: ["Request withdrawal", "Solicitar retirada"],
  review: ["Review manually", "Revisar a mano"]
};
var severities = {
  leak: ["Leak", "Fuga"],
  narrows: ["Narrows", "Acota"],
  look: ["Review", "Revisar"]
};
var elsewhere = {
  "row-order": ["the order of the rows", "el orden de las filas"],
  "attached-file": ["a file beside the survey", "un archivo que acompa\xF1a al muestreo"],
  "extension-table": ["an extension table", "una tabla de extensi\xF3n"]
};
var word = (pair, l) => pair[l === "es" ? 1 : 0];
var severityText = (f, l) => word(severities[f.severity], l);
var clue = (names2, l) => names2.map((n) => {
  const pair = elsewhere[n];
  return pair ? word(pair, l) : l === "es" ? n.replace(/^column (\d+)$/, "columna $1") : n;
}).join(", ");
function columnText(f, l) {
  const text2 = clue(f.columns, l);
  return elsewhere[f.columns[0] ?? ""] ? text2.charAt(0).toUpperCase() + text2.slice(1) : text2;
}
var repairText = (f, l) => word(repairs[f.repair ?? "review"], l);
var reasonText = (f, l) => word(reasons[f.reason], l);
var explainFinding = (f, l) => [f.row ? (l === "es" ? "Fila " : "Row ") + f.row : "", columnText(f, l), reasonText(f, l), repairText(f, l)].filter(Boolean).join(" \xB7 ");
var limitations = (r, l) => (l === "es" ? "No se revis\xF3 \u2014 " : "Not checked \u2014 ") + r.notChecked.map((x2) => word(missing[x2.code], l) + (x2.count ? ` (${x2.count})` : "")).join(", ") + ".";
function formatDistance(m, l) {
  if (!Number.isFinite(m) || m < 0) return "\u2014";
  if (m < 1) return l === "es" ? "menos de 1 m" : "under 1 m";
  const n = m >= 1e4 ? String(Math.round(m / 1e3)) : m >= 1e3 ? (m / 1e3).toFixed(1) : String(Number(m.toPrecision(2)));
  return (l === "es" ? n.replace(".", ",") : n) + (m >= 1e3 ? " km" : " m");
}
function olderText(rows, l) {
  if (rows === null) return "";
  if (!rows)
    return l === "es" ? "La copia ya publicada revela un lugar en sus archivos o encabezados." : "The older published copy gives away a place in its files or headings.";
  if (l === "es")
    return `La copia ya publicada sigue revelando ${rows} ${rows === 1 ? "fila elegida" : "filas elegidas"}.`;
  return `The older published copy still gives away ${rows} selected ${rows === 1 ? "row" : "rows"}.`;
}
function outcome(r, l) {
  const n = r.detectors.filter((x2) => x2.ran).length;
  if (r.outcome === "withheld")
    return l === "es" ? "Se omitieron los registros seleccionados. No quedan registros seleccionados para comprobar." : "Selected records were omitted. None remain to recheck.";
  if (r.outcome === "inconclusive" || !n && r.outcome !== "leaks-found")
    return l === "es" ? "No hay datos suficientes para concluir. Revisa las columnas, las fotos y los avisos." : "Cannot tell from these files. Review the columns, photos and warnings.";
  if (r.outcome === "leaks-found") {
    const older = olderText(r.alreadyPublicRows, l), own2 = r.findings.filter((x2) => x2.severity !== "look" && !x2.alreadyPublic), rows = new Set(own2.flatMap((x2) => x2.row ? [x2.row] : [])).size;
    if (!own2.length)
      return `${older} ${l === "es" ? "Ninguna correcci\xF3n de este archivo lo cambia." : "No repair of this file changes that."}`;
    const here = rows ? l === "es" ? `Fugas en ${rows} de ${r.sensitiveRows} filas o en archivos asociados.` : `Leaks in ${rows} of ${r.sensitiveRows} rows or associated files.` : l === "es" ? "Se encontraron fugas en archivos o encabezados." : "Leaks found in files or headings.";
    return [here, older].filter(Boolean).join(" ");
  }
  return l === "es" ? `Estas ${n} revisiones no encontraron ninguna fuga m\xE1s fina que una cuadr\xEDcula de ${degrees(r.level, l)}.${pointer(r, l)}` : `These ${n} checks found no leak finer than a ${degrees(r.level, l)} grid.${pointer(r, l)}`;
}
var degrees = (level, l) => `${l === "es" ? String(level).replace(".", ",") : level}\xB0`;
var pointer = (r, l) => r.selfTest?.samePlace && !r.selfTest.columns.includes("row-order") ? l === "es" ? ` En este archivo, ${clue(r.selfTest.columns, l)} lleva directamente a otras filas. Revisa qu\xE9 valor tienen ah\xED las filas elegidas.` : ` In this file, ${clue(r.selfTest.columns, l)} leads straight to other rows. Look at what the selected rows hold there.` : "";
function selfTestText(r, l) {
  const x2 = r.selfTest;
  if (!x2)
    return l === "es" ? "Ninguna pista de las filas elegidas se pudo probar con suficientes filas abiertas." : "No clue in the selected rows could be tried on enough open rows.";
  const same2 = x2.nineInTen <= (r.openUncertainty ?? 1), by = clue(x2.columns, l);
  if (l === "es")
    return `Ocultamos ${x2.tested} de tus filas abiertas, una por una, e intentamos encontrarlas con ${by}. ${x2.samePlace ? "La mitad apareci\xF3 en la misma posici\xF3n registrada" : `La mitad apareci\xF3 a menos de ${formatDistance(x2.half, l)}`}${same2 ? ", y nueve de cada diez tambi\xE9n." : `; nueve de cada diez, a menos de ${formatDistance(x2.nineInTen, l)}.`}`;
  return `We hid ${x2.tested} of your open rows one at a time and tried to find each again through ${by}. ${x2.samePlace ? "Half came back at the same recorded position" : `Half were found within ${formatDistance(x2.half, l)}`}${same2 ? ", and so did nine in ten." : `, nine in ten within ${formatDistance(x2.nineInTen, l)}.`}`;
}
var distanceNote = (r, l) => l === "es" ? `No damos una distancia para estas filas, porque una cifra exacta permitir\xEDa editar el archivo e ir acerc\xE1ndose. Cada fuga sit\xFAa el registro con m\xE1s precisi\xF3n que el difuminado que publicaste.${r.openUncertainty ? ` Tus filas abiertas declaran ${formatDistance(r.openUncertainty, l)}.` : ""}` : `We give no distance for these rows, because an exact figure would let somebody edit the file and home in. Each leak places the record more finely than the blur you published.${r.openUncertainty ? ` Your open rows state ${formatDistance(r.openUncertainty, l)}.` : ""}`;
var unreadForms = (l) => l === "es" ? "En los textos leemos grados decimales, grados con minutos y segundos, UTM y metros planos, MGRS, plus codes y enlaces de mapas. No leemos metros con separador de miles, formas seguidas como 0436N07404W, geohash sin esa palabra ni lugares descritos con palabras." : "In text we read decimal degrees, degrees with minutes and seconds, UTM and plain metres, MGRS, plus codes and map links. We do not read metres with a thousands mark, run-together forms such as 0436N07404W, a geohash without that word, or a place described in words.";
var scope = (r, l) => l === "es" ? `Filas elegidas: ${r.sensitiveRows}. Filas abiertas con posici\xF3n: ${r.openRows}. Cuadr\xEDcula: ${degrees(r.level, l)}.` : `Selected rows: ${r.sensitiveRows}. Open rows with a position: ${r.openRows}. Grid: ${degrees(r.level, l)}.`;
function writeReport(r, o2) {
  const l = o2.language;
  if (o2.format === "json") return JSON.stringify(r, null, 2);
  if (o2.format === "csv")
    return csv([
      [
        "row",
        "columns",
        "severity",
        "within_m",
        "usually_m",
        "finer_than_blur",
        "reason",
        "repair",
        "limits",
        "version"
      ],
      ...r.findings.length ? r.findings.map((x2) => [
        String(x2.row ?? ""),
        columnText(x2, l),
        severityText(x2, l),
        String(x2.within ?? ""),
        String(x2.usuallyWithin ?? ""),
        x2.finerThanBlur ? l === "es" ? "s\xED" : "yes" : "",
        reasonText(x2, l),
        repairText(x2, l),
        limitations(r, l),
        r.toolVersion
      ]) : [["", "", "", "", "", "", outcome(r, l), "", limitations(r, l), r.toolVersion]]
    ]);
  return [
    [`Still Hidden ${r.toolVersion}`, o2.date].filter(Boolean).join(" \xB7 "),
    scope(r, l),
    outcome(r, l),
    ...r.sensitiveRows ? [selfTestText(r, l)] : [],
    ...r.closest === null && r.findings.some((x2) => x2.finerThanBlur) ? [distanceNote(r, l)] : [],
    limitations(r, l),
    unreadForms(l),
    ...r.findings.map(
      (x2) => [severityText(x2, l), x2.within === null ? "\u2014" : formatDistance(x2.within, l), explainFinding(x2, l)].join(
        " \xB7 "
      )
    )
  ].join("\n");
}

// src/proof/data/crosscheck.ts
var crosscheck_default = { "corners.csv": "level,lat,corner_lat,corner_lon,metres\n1,0,-0.5000,0.5,78451.2480\n1,0,0.5000,0.5,78451.2480\n1,4,3.5000,0.5,78369.3465\n1,4,4.5000,0.5,78345.9724\n1,-7,-7.5000,0.5,78144.8546\n1,-7,-6.5000,0.5,78185.5909\n1,11,10.5000,0.5,77779.8403\n1,11,11.5000,0.5,77716.4055\n1,-15,-15.5000,0.5,77109.6749\n1,-15,-14.5000,0.5,77195.0315\n1,19,18.5000,0.5,76438.3908\n1,19,19.5000,0.5,76332.1795\n1,-22,-22.5000,0.5,75642.8405\n1,-22,-21.5000,0.5,75763.8139\n1,26,25.5000,0.5,74730.9453\n1,26,26.5000,0.5,74591.7048\n1,-30,-30.5000,0.5,73402.7975\n1,-30,-29.5000,0.5,73558.4000\n1,34,33.5000,0.5,72262.5376\n1,34,34.5000,0.5,72092.7997\n1,-37,-37.5000,0.5,71042.3405\n1,-37,-36.5000,0.5,71221.0208\n1,41,40.5000,0.5,69756.5776\n1,41,41.5000,0.5,69568.4550\n1,-45,-45.5000,0.5,68032.9554\n1,-45,-44.5000,0.5,68227.3772\n1,49,48.5000,0.5,66659.7246\n1,49,49.5000,0.5,66462.4759\n1,-52,-52.5000,0.5,65279.1317\n1,-52,-51.5000,0.5,65476.0339\n1,56,55.5000,0.5,63912.0251\n1,56,56.5000,0.5,63719.0978\n1,-60,-60.5000,0.5,62209.7314\n1,-60,-59.5000,0.5,62394.4628\n1,64,63.5000,0.5,60957.6833\n1,64,64.5000,0.5,60785.5119\n1,-67,-67.5000,0.5,59794.3490\n1,-67,-66.5000,0.5,59954.2177\n1,71,70.5000,0.5,58743.0573\n1,71,71.5000,0.5,58603.3436\n1,-75,-75.5000,0.5,57591.9133\n1,-75,-74.5000,0.5,57707.4535\n1,79,78.5000,0.5,56877.9710\n1,79,79.5000,0.5,56790.1291\n1,-82,-82.5000,0.5,56341.7228\n1,-82,-81.5000,0.5,56406.8990\n1,86,85.5000,0.5,55996.5071\n1,86,86.5000,0.5,55963.3605\n1,-90,-90.0000,0.5,0.0000\n1,-90,-89.5000,0.5,55846.9754\n0.1,0.0,-0.0500,0.05,7845.1731\n0.1,0.0,0.0500,0.05,7845.1731\n0.1,3.7,3.6500,0.05,7837.2724\n0.1,3.7,3.7500,0.05,7837.0561\n0.1,-7.5,-7.5500,0.05,7812.1354\n0.1,-7.5,-7.4500,0.05,7812.5714\n0.1,11.2,11.1500,0.05,7772.6235\n0.1,11.2,11.2500,0.05,7771.9780\n0.1,-15.0,-15.0500,0.05,7714.8565\n0.1,-15.0,-14.9500,0.05,7715.7101\n0.1,18.7,18.6500,0.05,7645.4267\n0.1,18.7,18.7500,0.05,7644.3798\n0.1,-22.4,-22.4500,0.05,7560.0117\n0.1,-22.4,-22.3500,0.05,7561.2405\n0.1,26.2,26.1500,0.05,7461.2929\n0.1,26.2,26.2500,0.05,7459.8919\n0.1,-29.9,-29.9500,0.05,7350.4379\n0.1,-29.9,-29.8500,0.05,7351.9901\n0.1,33.7,33.6500,0.05,7228.8104\n0.1,33.7,33.7500,0.05,7227.1228\n0.1,-37.4,-37.4500,0.05,7097.9754\n0.1,-37.4,-37.3500,0.05,7099.7729\n0.1,41.1,41.0500,0.05,6963.4706\n0.1,41.1,41.1500,0.05,6961.5874\n0.1,-44.9,-44.9500,0.05,6815.9718\n0.1,-44.9,-44.8500,0.05,6817.9148\n0.1,48.6,48.5500,0.05,6672.9076\n0.1,48.6,48.6500,0.05,6670.9363\n0.1,-52.4,-52.4500,0.05,6521.0652\n0.1,-52.4,-52.3500,0.05,6523.0320\n0.1,56.1,56.0500,0.05,6378.6935\n0.1,56.1,56.1500,0.05,6376.7657\n0.1,-59.8,-59.8500,0.05,6236.7094\n0.1,-59.8,-59.7500,0.05,6238.5618\n0.1,63.6,63.5500,0.05,6101.8820\n0.1,63.6,63.6500,0.05,6100.1458\n0.1,-67.3,-67.3500,0.05,5977.1030\n0.1,-67.3,-67.2500,0.05,5978.6881\n0.1,71.1,71.0500,0.05,5865.2411\n0.1,71.1,71.1500,0.05,5863.8496\n0.1,-74.8,-74.8500,0.05,5769.0415\n0.1,-74.8,-74.7500,0.05,5770.2099\n0.1,78.5,78.4500,0.05,5692.8348\n0.1,78.5,78.5500,0.05,5691.9200\n0.1,-82.3,-82.3500,0.05,5633.2804\n0.1,-82.3,-82.2500,0.05,5633.9088\n0.1,86.0,85.9500,0.05,5598.1612\n0.1,86.0,86.0500,0.05,5597.8297\n0.1,-89.8,-89.8500,0.05,5584.7240\n0.1,-89.8,-89.7500,0.05,5584.7406\n0.01,0.00,-0.0050,0.005,784.5174\n0.01,0.00,0.0050,0.005,784.5174\n0.01,3.74,3.7350,0.005,783.7002\n0.01,3.74,3.7450,0.005,783.6980\n0.01,-7.48,-7.4850,0.005,781.2506\n0.01,-7.48,-7.4750,0.005,781.2550\n0.01,11.22,11.2150,0.005,777.2075\n0.01,11.22,11.2250,0.005,777.2010\n0.01,-14.96,-14.9650,0.005,771.5923\n0.01,-14.96,-14.9550,0.005,771.6008\n0.01,18.70,18.6950,0.005,764.4956\n0.01,18.70,18.7050,0.005,764.4851\n0.01,-22.44,-22.4450,0.005,755.9581\n0.01,-22.44,-22.4350,0.005,755.9704\n0.01,26.18,26.1750,0.005,746.1223\n0.01,26.18,26.1850,0.005,746.1083\n0.01,-29.92,-29.9250,0.005,735.0516\n0.01,-29.92,-29.9150,0.005,735.0671\n0.01,33.66,33.6550,0.005,722.9401\n0.01,33.66,33.6650,0.005,722.9232\n0.01,-37.40,-37.4050,0.005,709.8785\n0.01,-37.40,-37.3950,0.005,709.8964\n0.01,41.14,41.1350,0.005,696.1117\n0.01,41.14,41.1450,0.005,696.0928\n0.01,-44.88,-44.8850,0.005,681.7624\n0.01,-44.88,-44.8750,0.005,681.7818\n0.01,48.62,48.6150,0.005,667.1232\n0.01,48.62,48.6250,0.005,667.1035\n0.01,-52.36,-52.3650,0.005,652.3524\n0.01,-52.36,-52.3550,0.005,652.3721\n0.01,56.10,56.0950,0.005,637.7826\n0.01,56.10,56.1050,0.005,637.7634\n0.01,-59.84,-59.8450,0.005,623.6062\n0.01,-59.84,-59.8350,0.005,623.6247\n0.01,63.58,63.5750,0.005,610.1796\n0.01,63.58,63.5850,0.005,610.1622\n0.01,-67.32,-67.3250,0.005,597.7183\n0.01,-67.32,-67.3150,0.005,597.7341\n0.01,71.06,71.0550,0.005,586.5729\n0.01,71.06,71.0650,0.005,586.5590\n0.01,-74.80,-74.8050,0.005,576.9567\n0.01,-74.80,-74.7950,0.005,576.9684\n0.01,78.54,78.5350,0.005,569.1692\n0.01,78.54,78.5450,0.005,569.1601\n0.01,-82.28,-82.2850,0.005,563.3815\n0.01,-82.28,-82.2750,0.005,563.3878\n0.01,86.02,86.0150,0.005,559.7880\n0.01,86.02,86.0250,0.005,559.7847\n0.01,-89.76,-89.7650,0.005,558.4746\n0.01,-89.76,-89.7550,0.005,558.4748\n0.001,0.000,-0.0005,0.0005,78.4517\n0.001,0.000,0.0005,0.0005,78.4517\n0.001,3.740,3.7395,0.0005,78.3699\n0.001,3.740,3.7405,0.0005,78.3699\n0.001,-7.480,-7.4805,0.0005,78.1253\n0.001,-7.480,-7.4795,0.0005,78.1253\n0.001,11.220,11.2195,0.0005,77.7205\n0.001,11.220,11.2205,0.0005,77.7204\n0.001,-14.960,-14.9605,0.0005,77.1596\n0.001,-14.960,-14.9595,0.0005,77.1597\n0.001,18.700,18.6995,0.0005,76.4491\n0.001,18.700,18.7005,0.0005,76.4490\n0.001,-22.440,-22.4405,0.0005,75.5964\n0.001,-22.440,-22.4395,0.0005,75.5965\n0.001,26.180,26.1795,0.0005,74.6116\n0.001,26.180,26.1805,0.0005,74.6115\n0.001,-29.920,-29.9205,0.0005,73.5059\n0.001,-29.920,-29.9195,0.0005,73.5060\n0.001,33.660,33.6595,0.0005,72.2933\n0.001,33.660,33.6605,0.0005,72.2931\n0.001,-37.400,-37.4005,0.0005,70.9887\n0.001,-37.400,-37.3995,0.0005,70.9888\n0.001,41.140,41.1395,0.0005,69.6103\n0.001,41.140,41.1405,0.0005,69.6101\n0.001,-44.880,-44.8805,0.0005,68.1771\n0.001,-44.880,-44.8795,0.0005,68.1773\n0.001,48.620,48.6195,0.0005,66.7114\n0.001,48.620,48.6205,0.0005,66.7112\n0.001,-52.360,-52.3605,0.0005,65.2361\n0.001,-52.360,-52.3595,0.0005,65.2363\n0.001,56.100,56.0995,0.0005,63.7774\n0.001,56.100,56.1005,0.0005,63.7772\n0.001,-59.840,-59.8405,0.0005,62.3615\n0.001,-59.840,-59.8395,0.0005,62.3616\n0.001,63.580,63.5795,0.0005,61.0172\n0.001,63.580,63.5805,0.0005,61.0170\n0.001,-67.320,-67.3205,0.0005,59.7725\n0.001,-67.320,-67.3195,0.0005,59.7727\n0.001,71.060,71.0595,0.0005,58.6567\n0.001,71.060,71.0605,0.0005,58.6565\n0.001,-74.800,-74.8005,0.0005,57.6962\n0.001,-74.800,-74.7995,0.0005,57.6963\n0.001,78.540,78.5395,0.0005,56.9165\n0.001,78.540,78.5405,0.0005,56.9164\n0.001,-82.280,-82.2805,0.0005,56.3384\n0.001,-82.280,-82.2795,0.0005,56.3385\n0.001,86.020,86.0195,0.0005,55.9786\n0.001,86.020,86.0205,0.0005,55.9786\n0.001,-89.760,-89.7605,0.0005,55.8475\n0.001,-89.760,-89.7595,0.0005,55.8475\n", "geodesic.csv": "lat1,lon1,lat2,lon2,metres\n-5.800229135,21.518058989,-6.562829314,21.685241915,86339.7533\n3.284400528,31.458538386,3.284181002,31.458522012,24.3428\n23.274789572,105.471674107,23.274762964,105.471756699,8.9494\n-65.048165959,111.472032372,-64.989810832,111.509167837,6737.5921\n80.983282327,167.312801205,80.954093252,167.148192356,4353.3959\n-54.102467216,-174.599734698,-54.093376939,-174.593662465,1087.0013\n-48.743886554,-92.900515081,-48.743925193,-92.900501610,4.4096\n-7.741003092,123.273766267,-7.746646255,123.266901636,981.2863\n1.962842331,58.481831481,1.962053261,58.486217091,495.6595\n83.516085636,178.448990996,83.429445887,175.871484556,34122.0125\n-28.257591853,-97.320275421,-28.256962292,-97.319939622,77.1599\n45.617955794,-35.856070229,45.368397515,-35.550371020,36610.1396\n77.027342388,125.031518389,77.027349524,125.031641249,3.1814\n69.202541823,-10.804580635,68.035367245,-8.493641133,160591.6342\n-67.936319280,46.603768404,-67.954982537,47.012324184,17252.5034\n-65.625780310,-60.269174833,-65.537338704,-63.168390676,134142.3282\n-60.572962911,-91.300338398,-60.572882272,-91.300273648,9.6610\n50.652123640,-116.035873849,50.639115445,-116.028859633,1529.7367\n-48.665892775,83.481917657,-48.665967662,83.481774313,13.4475\n-60.815991625,-28.527977791,-60.816028639,-28.527371575,33.2472\n79.138179409,109.228141110,79.138791497,109.225273031,91.1794\n-45.385665729,-38.061130654,-45.610624178,-38.459021293,39903.3289\n-63.465495192,176.148611104,-63.465510761,176.149279742,33.3863\n46.666571185,-61.576046803,46.667244894,-61.575560500,83.6294\n-65.138807069,29.784527340,-65.139141724,29.783939836,46.3940\n-19.014877168,-16.845082299,-20.156207060,-16.721066472,127012.4893\n14.214770001,131.949240409,14.214892156,131.949422527,23.8546\n68.899807128,114.408701805,68.899972130,114.409854241,49.8417\n41.217715052,158.545762594,41.217952959,158.545660517,27.7735\n64.602681749,37.272317322,64.605058101,37.276546002,333.4223\n-73.561517937,166.565344124,-73.561629156,166.564005220,44.0915\n-37.806446955,116.538424833,-37.812046495,116.563653849,2306.9505\n-51.164009610,79.327197908,-51.164001384,79.327293699,6.7628\n11.724206955,126.863955123,11.719412109,126.889265356,2809.6646\n70.363597237,-106.567603427,70.363593141,-106.567502937,3.7980\n-6.893435827,-158.235992664,-6.893572018,-158.235845306,22.1829\n13.821351471,-132.631732574,13.822562858,-132.632745817,173.0999\n80.704822415,56.495536743,80.653991964,56.312112252,6574.5137\n-56.911130746,-167.371006813,-56.911101501,-167.371040640,3.8538\n34.918889070,166.597564906,34.918865429,166.597531858,3.9999\n-0.909788614,82.979273140,-0.908817919,82.979269248,107.3350\n-67.571936965,16.594329271,-67.492693605,16.444595438,10905.0177\n40.835036417,73.328622927,40.992380211,73.205767825,20308.6028\n-22.269574969,66.652543920,-21.853641211,66.185356131,66682.5975\n-11.570315344,104.591520212,-11.928118227,104.412618648,44123.3863\n22.468537543,-42.359930154,22.454673128,-42.372091494,1980.8823\n-66.762907678,50.185552549,-65.527808591,47.437552378,185330.3316\n39.380319141,-40.162920532,39.296359319,-40.223159217,10670.4596\n-7.742415257,121.813210509,-7.742415162,121.813138143,7.9828\n-75.020425834,36.462695238,-75.019710093,36.484819067,643.5654\n34.487220559,-0.989792043,34.509499476,-1.004486235,2815.8898\n-37.995009947,-175.929406192,-37.995356261,-175.930308617,88.0961\n-46.718311084,-118.941424851,-47.054922807,-119.723546341,70382.3364\n-7.511459650,141.021691314,-7.511994534,141.020773251,117.3305\n-47.384753422,-24.877698352,-47.204200748,-25.036040896,23374.6070\n64.288048782,-41.609274156,64.280800933,-41.571720019,1990.2815\n-57.594317738,-1.271865023,-57.421471335,-1.718321839,32965.4466\n36.597469337,162.000054664,36.597764820,162.000712691,67.3939\n-6.083619885,-80.941383740,-6.083881165,-80.941227117,33.6966\n22.595156839,-2.204867885,22.595651941,-2.205718459,103.2248\n80.957579654,-17.108158206,80.957643039,-17.108077377,7.2187\n63.069399103,-165.064176290,63.004800411,-165.131670728,7969.4520\n-29.280828439,104.944867812,-29.280805280,104.944898112,3.9061\n-5.398450633,-171.098457002,-5.376687184,-170.825320913,30367.4612\n-56.824752661,-163.100675089,-56.852826142,-163.082763883,3311.8104\n23.288141928,55.815494585,23.495212495,55.755525384,23738.1884\n32.219911792,-108.237087901,32.222269482,-108.231317642,603.5080\n-78.136419735,-10.008178707,-78.103525396,-9.676066731,8472.6757\n-35.288261411,-55.533768279,-35.351124238,-55.543668710,7032.2702\n20.746528046,92.234468291,20.747103959,92.232198477,244.8374\n68.541618226,-148.604522439,68.379542387,-150.873365203,94732.3637\n-58.620754929,-16.726984450,-58.596639057,-16.756312575,3181.4950\n-18.179706449,24.773055874,-18.041551515,24.297830712,52570.2408\n74.769461544,-13.065216262,74.780016577,-12.926678516,4230.0774\n38.353059666,114.604393597,38.346144382,114.561820997,3799.7784\n-44.962020337,143.994145248,-43.528894919,143.712095626,160830.0238\n8.053491190,104.683366832,8.054324196,104.682836352,109.1176\n60.277331181,-54.537464517,60.277265157,-54.537412749,7.8942\n10.239455722,96.564058208,10.245607482,96.565178830,691.4296\n52.637158158,-156.939529818,52.728233283,-156.653402491,21843.7582\n-25.026291181,103.646129740,-25.026210991,103.646248781,14.9417\n4.706781509,80.483899314,4.592302806,80.199192237,34031.9570\n75.013423620,-2.670732972,75.877683692,-0.522202277,113747.2743\n-43.632359448,9.598825583,-43.632452647,9.597865974,78.1294\n24.747093060,8.201780804,24.449603079,8.073202191,35431.7265\n-28.843939251,-42.761887135,-28.579778621,-42.977669300,36078.6868\n-45.790358020,126.277644417,-47.041765405,125.996798792,140771.1809\n13.955611318,-107.651798815,13.944936913,-107.652016809,1181.2387\n19.236305266,-170.008013593,17.957339636,-170.142951943,142279.8295\n-14.284351551,108.384683998,-14.298711458,108.385513856,1591.3295\n33.283631485,-156.275917775,33.274217981,-156.269173261,1218.5241\n76.834499811,152.430744063,76.833952518,152.431152991,61.9764\n-59.102708904,-23.876067368,-58.912929569,-24.140302884,26028.0641\n-1.843941039,-65.802727348,-1.844116161,-65.802886505,26.2403\n71.659337147,-133.393877948,71.813679309,-133.322632703,17401.4904\n-48.105338537,-98.186643688,-48.130016287,-98.110817885,6277.1625\n-21.694146447,43.115880933,-21.694157349,43.115784228,10.0798\n-59.788087784,3.768859390,-59.787941784,3.769709352,50.4263\n6.971638560,-22.760635552,6.970082307,-22.759693217,201.1563\n6.807153260,-122.497739540,6.806967773,-122.497940454,30.2328\n24.680921541,10.662846251,24.414950755,10.417424298,38551.3168\n60.437978133,-96.242978503,60.475703650,-96.434930307,11368.5102\n67.958579399,-66.285432450,67.959394578,-66.286576872,102.7885\n-44.167961883,179.407377169,-43.821465740,179.940999184,57570.5145\n-40.694883796,81.567542789,-40.694472801,81.567919842,55.6657\n56.409205863,-28.212985727,56.532517960,-27.986627712,19574.5578\n-13.924832309,66.677365956,-13.924821756,66.677399884,3.8481\n31.874357943,148.094270345,32.819857959,149.090596088,140674.5921\n2.930535257,92.935595540,2.927622327,92.928820837,819.1626\n-48.940606186,-154.601233501,-48.940516780,-154.601200975,10.2243\n10.463792043,5.336756154,10.473082187,5.349104522,1698.0968\n-49.672955042,-106.590953603,-49.366727205,-106.619563288,34121.5378\n71.924961262,-145.711287493,71.925014871,-145.711341811,6.2710\n-4.212812569,95.299372038,-4.213849302,95.299589541,117.1577\n4.504031282,-25.170750054,4.525872457,-25.168934529,2423.6117\n34.928728866,123.934633077,34.928526299,123.934706296,23.4473\n41.202947834,-34.091246934,41.203072991,-34.090966415,27.3278\n4.057458740,-174.449642326,4.234161688,-174.972713894,61275.6588\n35.525199217,129.863440746,35.500505063,129.884097931,3319.3601\n18.315322668,1.543923992,18.812282526,0.072646668,164765.0878\n-37.596316557,148.067650213,-37.577582449,147.935699929,11838.2512\n53.538313909,-33.970801771,53.952610190,-34.634615220,63594.0282\n33.908039799,96.217128302,33.796573891,96.306924944,14897.0357\n38.467507205,-154.601404316,38.466286730,-154.601096451,138.1178\n-78.164603608,-51.970613326,-78.188029702,-52.083729791,3679.7471\n-41.880841572,160.083246128,-41.904333836,160.134360153,4980.2268\n28.168889588,25.047195148,28.160945784,25.054648764,1144.9393\n83.881493164,51.215494251,83.885989623,50.599698241,7345.1952\n80.638203239,-171.784616103,80.636377549,-171.940732577,2843.8246\n-37.863433743,-35.439964669,-37.863417019,-35.439905553,5.5232\n-18.364155473,-144.558327399,-18.363776238,-144.558594976,50.6127\n10.199449768,2.814992887,9.057228267,2.292196197,138756.7620\n83.098224480,49.684535563,83.290662349,50.542698564,24307.2296\n17.976492419,93.329358875,17.976535002,93.329337989,5.2065\n-53.703208315,-10.165848514,-53.703392445,-10.165839779,20.5016\n20.209908112,-158.923683206,19.344515384,-158.428099941,108971.3598\n6.382999981,35.219524149,6.382637856,35.221108395,179.7884\n27.407271209,21.831928600,27.407134727,21.831210592,72.6000\n-31.408566441,-174.955511107,-31.408153970,-174.955378652,47.4362\n-54.250979795,91.672026562,-54.249288327,91.669859097,235.3893\n42.681878705,-161.943042804,44.170081897,-162.696471288,176235.4804\n-67.859998524,145.998310153,-67.863234132,145.999525083,364.4816\n79.504930400,-92.265012738,79.513433297,-92.284439761,1028.3130\n38.484446092,-11.393873304,39.051359059,-13.060027479,157884.6129\n18.973495091,-138.566425904,18.946254021,-138.558242673,3136.1026\n-46.540993127,-161.259946462,-46.534070566,-161.250000698,1083.6240\n-7.358858193,60.440853462,-7.359192774,60.445242722,486.0226\n15.470363710,-28.968545712,15.318267154,-28.999223456,17149.0633\n83.512545955,162.948597256,83.518753372,163.785758379,10581.9717\n-61.248330984,141.371861928,-61.364852050,141.128716874,18394.2601\n-21.065678056,-82.255736742,-21.116588798,-82.279172311,6140.2554\n17.016378395,47.916227134,17.059929104,48.030279249,13064.0569\n-39.120182438,172.699508928,-38.606074624,172.076702084,78607.8046\n-73.428608357,-158.116733704,-73.429112999,-158.115835327,63.1698\n22.204592447,-143.110943138,22.214800178,-143.105573063,1258.6681\n-65.740832046,63.460824325,-65.749300688,63.438580998,1390.0081\n-18.772526851,-7.720018868,-18.772689581,-7.719763014,32.4367\n42.102632627,121.879400261,42.102679888,121.879459698,7.1922\n52.644176652,44.543688757,52.675893488,44.766569218,15488.3401\n-10.389777456,-87.093991783,-10.539684566,-86.930475651,24401.1034\n27.169130592,176.105007639,27.168138096,176.104657748,115.3121\n42.311959797,151.497010188,42.309770260,151.500180840,357.0527\n-64.008624987,135.064148580,-64.008566417,135.064225294,7.5307\n12.518630772,-5.451531310,12.501795034,-5.397512261,6159.8371\n47.127419826,-152.611453297,47.127262239,-152.611827961,33.3926\n-66.516077567,-70.630115136,-66.545471018,-70.831861723,9549.6262\n-33.558493265,-128.549474487,-33.558716940,-128.551231009,164.9863\n-19.884588754,-137.742410331,-19.950328978,-137.774740566,8026.3743\n70.559574755,158.376896436,69.922846627,159.135947238,76595.1779\n51.639496666,-70.284764730,51.638728634,-70.283863098,105.8211\n73.198296622,142.101868583,73.198012069,142.103032377,49.1887\n-20.020578350,-49.207759174,-20.022300181,-49.206204823,250.5683\n-47.965483062,22.969687973,-48.149820757,22.897916301,21183.4916\n57.098447523,22.600513576,57.098458757,22.600146801,22.2660\n64.391132301,-78.676220981,64.391096211,-78.676229204,4.0430\n9.232042721,24.286504883,8.506704173,23.269522674,137656.6060\n51.847450559,-156.939668883,51.850286287,-156.958458352,1332.6535\n-66.133238147,-150.597862761,-66.054343380,-150.740553386,10911.5796\n-66.026155299,48.286085988,-66.026158976,48.285744161,15.5101\n26.406755223,-91.637913165,26.406786653,-91.638273854,36.1542\n5.530576234,95.295349697,5.529404520,95.297249539,247.1931\n78.702868668,62.059450516,78.696417188,62.051585636,740.5892\n38.189172938,74.930629898,37.593740163,75.400804575,77963.0546\n55.436829846,60.025113565,55.557565838,59.437076159,39520.2232\n56.680981717,139.912896211,55.956373465,138.367021195,125134.3199\n5.907637505,75.631105927,5.728914195,75.726855458,22429.3356\n-11.029204843,-127.371802267,-10.926069010,-127.377703275,11426.5402\n-18.389447547,-119.644038711,-18.389691141,-119.643908592,30.2657\n-32.066407203,169.113699190,-32.066426901,169.113759327,6.0841\n-61.093677831,53.272914708,-61.028829881,53.553109403,16768.2657\n-69.687968935,-14.846571340,-69.672785633,-14.874554760,2011.4946\n-73.941833022,-140.876673824,-73.941788668,-140.875903266,24.3104\n-41.340040619,78.207744434,-41.336716238,78.234436328,2264.5038\n-49.599123243,-78.817708605,-49.599114223,-78.818002710,21.2845\n-28.838615898,17.364446663,-29.075161609,17.399337901,26437.2509\n-37.235928239,139.470841176,-37.614699071,140.204290118,77341.8253\n9.755831575,164.526964078,9.756905167,164.532839137,655.4578\n-71.758015841,161.107260349,-71.906925473,161.531147630,22223.1052\n6.518620422,5.694591989,6.519213776,5.694555583,65.7416\n27.807223168,-94.458963564,27.807191461,-94.458957374,3.5662\n", "utm_mgrs.csv": "lat,lon,zone,hemisphere,easting,northing,mgrs\n-5.8002291,21.5180590,34,S,557354.591,9358852.254,34MEU5735458852\n3.2844005,31.4585384,36,N,328733.110,363160.949,36NUJ2873363160\n23.2747896,105.4716741,48,N,548239.860,2574017.880,48QWL4823974017\n-65.0481660,111.4720324,49,S,522219.220,2786094.416,49DEH2221986094\n80.9832823,167.3128012,58,N,540455.537,8992144.837,58XEQ4045592144\n-54.1024672,-174.5997347,1,S,656935.338,4002414.170,01FFA5693502414\n-48.7438866,-92.9005151,15,S,507313.813,4601009.726,15FWG0731301009\n-7.7410031,123.2737663,51,S,530187.665,9144324.766,51MWM3018744324\n1.9628423,58.4818315,40,N,664813.096,217026.917,40NFH6481317026\n83.5160856,178.4489910,60,N,518266.074,9274301.096,60XWT1826674301\n-28.2575919,-97.3202754,14,S,664773.475,6873118.618,14JPP6477373118\n45.6179558,-35.8560702,25,N,277332.641,5055569.177,25TBL7733255569\n77.0273424,125.0315184,51,N,550899.152,8550703.793,51XWF5089950703\n69.2025418,-10.8045806,29,N,428500.559,7677999.446,29WMS2850077999\n-67.9363193,46.6037684,38,S,567223.137,2463363.512,38DNK6722363363\n-65.6257803,-60.2691748,20,S,625724.866,2719070.730,20DPN2572419070\n-60.5729629,-91.3003384,15,S,593152.052,3283572.922,15EWN9315283572\n50.6521236,-116.0358738,11,N,568156.349,5611584.348,11UNS6815611584\n-48.6658928,83.4819177,44,S,682737.593,4606711.519,44FPM8273706711\n-60.8159916,-28.5279778,26,S,416885.589,3256740.398,26EMT1688556740\n79.1381794,109.2281411,49,N,462731.284,8785962.029,49XDH6273185962\n-45.3856657,-38.0611307,24,S,573499.130,4973776.883,24GWQ7349973776\n-63.4654952,176.1486111,60,S,457564.030,2962262.873,60EVQ5756462262\n46.6665712,-61.5760468,20,N,608927.849,5169097.111,20TPS0892769097\n-65.1388071,29.7845273,35,S,630593.999,2773195.434,35DPH3059373195\n-19.0148772,-16.8450823,28,S,305795.931,7896507.368,28KCD0579596507\n14.2147700,131.9492404,52,N,818317.227,1573492.046,52PHA1831773492\n68.8998071,114.4087018,50,N,395917.775,7645386.562,50WLB9591745386\n41.2177151,158.5457626,57,N,461923.867,4563025.410,57TVF6192363025\n64.6026817,37.2723173,37,N,417328.052,7165301.534,37WDM1732865301\n-73.5615179,166.5653441,58,S,549438.786,1836231.750,58CED4943836231\n-37.8064470,116.5384248,50,S,459368.544,5815559.412,50HMD5936815559\n-51.1640096,79.3271979,44,S,383037.988,4330606.223,44FLJ8303730606\n11.7242070,126.8639551,52,N,267188.579,1296939.417,52PBT6718896939\n70.3635972,-106.5676034,13,N,441211.956,7807178.889,13WDU4121107178\n-6.8934358,-158.2359927,4,S,584406.839,9237963.860,04MET8440637963\n13.8213515,-132.6317326,8,N,756012.395,1529233.337,08PQA5601229233\n80.7048224,56.4955367,40,N,490903.582,8960295.919,40XDQ9090360295\n-56.9111307,-167.3710068,3,S,355639.848,3690003.409,03EUS5563990003\n34.9188891,166.5975649,58,N,645930.722,3865212.977,58SFD4593065212\n-0.9097886,82.9792731,44,S,720260.051,9899380.512,44MQD2026099380\n-67.5719370,16.5943293,33,S,567873.821,2503986.683,33DWF6787303986\n40.8350364,73.3286229,43,N,359081.814,4521788.977,43TCF5908121788\n-22.2695750,66.6525439,42,S,258105.658,7535455.772,42KTA5810535455\n-11.5703153,104.5915202,48,S,455463.729,8720927.490,48LVN5546320927\n22.4685375,-42.3599302,23,N,771674.517,2487082.222,23QQE7167487082\n-66.7629077,50.1855525,39,S,464143.416,2594815.708,39DVF6414394815\n39.3803191,-40.1629205,24,N,399840.624,4359627.343,24SUJ9984059627\n-7.7424153,121.8132105,51,S,369126.906,9143995.745,51MUM6912643995\n-75.0204258,36.4626952,37,S,426814.356,1672548.488,37CDS2681472548\n34.4872206,-0.9897920,30,N,684585.470,3818014.089,30SXD8458518014\n-37.9950099,-175.9294062,1,S,594002.983,5794197.962,01HET9400294197\n-46.7183111,-118.9414249,11,S,351629.790,4824307.884,11GLJ5162924307\n-7.5114596,141.0216913,54,S,502393.125,9169710.356,54MWS0239369710\n-47.3847534,-24.8776984,26,S,660184.271,4749894.465,26GPN6018449894\n64.2880488,-41.6092742,24,N,373717.416,7131704.259,24WUS7371731704\n-57.5943177,-1.2718650,30,S,603294.706,3615138.908,30EXB0329415138\n36.5974693,162.0000547,58,N,231640.459,4054410.595,58SBF3164054410\n-6.0836199,-80.9413837,17,S,506486.034,9327551.543,17MNP0648627551\n22.5951568,-2.2048679,30,N,581729.196,2498922.783,30QWK8172998922\n80.9575797,-17.1081582,28,N,463018.236,8989141.310,28XDQ6301889141\n63.0693991,-165.0641763,3,N,496757.027,6993323.118,03VVK9675793323\n-29.2808284,104.9448678,48,S,494644.707,6760899.088,48JVN9464460899\n-5.3984506,-171.0984570,2,S,489092.467,9403290.421,02MMV8909203290\n-56.8247527,-163.1006751,3,S,615913.244,3700513.211,03EXT1591300513\n23.2881419,55.8154946,40,N,378863.293,2575912.670,40QCL7886375912\n32.2199118,-108.2370879,12,N,760390.876,3568160.662,12SYA6039068160\n-78.1364197,-10.0081787,29,S,476863.557,1326206.613,29CMP7686326206\n-35.2882614,-55.5337683,21,S,633330.039,6094003.415,21HXA3333094003\n20.7465280,92.2344683,46,N,420303.866,2294284.225,46QDH2030394284\n68.5416182,-148.6045224,6,N,434500.466,7604105.528,06WVB3450004105\n-58.6207549,-16.7269844,28,S,399698.864,3500885.211,28ECA9969800885\n-18.1797064,24.7730559,35,S,264441.721,7988503.477,35KKV6444188503\n74.7694615,-13.0652163,28,N,556726.000,8298809.269,28XEH5672698809\n38.3530597,114.6043936,50,N,290670.359,4247705.227,50SKH9067047705\n-44.9620203,143.9941452,54,S,736140.574,5016906.633,54GYR3614016906\n8.0534912,104.6833668,48,N,465111.674,890224.898,48PVP6511190224\n60.2773312,-54.5374645,21,N,636181.980,6684839.651,21VXG3618184839\n10.2394557,96.5640582,47,N,233153.669,1132896.564,47PKM3315332896\n52.6371582,-156.9395298,4,N,639427.465,5833901.599,04UFD3942733901\n-25.0262912,103.6461297,48,S,363402.211,7231458.256,48JUT6340231458\n4.7067815,80.4838993,44,N,442762.526,520273.667,44NML4276220273\n75.0134236,-2.6707330,30,N,509504.312,8325130.917,30XWJ0950425130\n-43.6323594,9.5988256,32,S,548305.812,5168784.677,32GNS4830568784\n24.7470931,8.2017808,32,N,419286.128,2737179.566,32RMN1928637179\n-28.8439393,-42.7618871,23,S,718348.570,6807246.348,23JQJ1834807246\n-45.7903580,126.2776444,52,S,288409.114,4925640.239,52GBQ8840925640\n13.9556113,-107.6517988,13,N,213484.289,1544417.025,13PBR1348444417\n19.2363053,-170.0080136,2,N,604262.303,2127271.829,02QPG0426227271\n-14.2843516,108.3846840,49,S,217834.074,8419235.713,49LBE1783419235\n33.2836315,-156.2759178,4,N,753693.387,3686042.204,04SGB5369386042\n76.8344998,152.4307441,56,N,485526.702,8528374.760,56XML8552628374\n-59.1027089,-23.8760674,27,S,335288.334,3444962.713,27EUQ3528844962\n-1.8439410,-65.8027273,20,S,188162.065,9795942.838,20MJC8816295942\n71.6593371,-133.3938779,8,N,556401.955,7951685.530,08WNE5640151685\n-48.1053385,-98.1866437,14,S,560548.890,4671671.808,14FNM6054871671\n-21.6941464,43.1158809,38,S,305079.668,7599841.127,38KLA0507999841\n-59.7880878,3.7688594,31,S,543158.522,3371938.361,31EEP4315871938\n6.9716386,-22.7606356,27,N,305494.366,770976.430,27NUH0549470976\n6.8071533,-122.4977395,10,N,555498.342,752459.246,10NEN5549852459\n24.6809215,10.6628463,32,N,668243.570,2730637.031,32RPN6824330637\n60.4379781,-96.2429785,14,N,651713.052,6703365.335,14VPN5171303365\n67.9585794,-66.2854324,19,N,613654.235,7540742.465,19WFR1365440742\n-44.1679619,179.4073772,60,S,692465.728,5106653.597,60GXS9246506653\n-40.6948838,81.5675428,44,S,547950.768,5494957.980,44GNV4795094957\n56.4092059,-28.2129857,26,N,425152.186,6252284.632,26VMH2515252284\n-13.9248323,66.6773660,42,S,249034.440,8459362.225,42LTK4903459362\n31.8743579,148.0942703,55,N,603503.185,3527031.321,55RFR0350327031\n2.9305353,92.9355955,46,N,492842.704,323915.238,46NDJ9284223915\n-48.9406062,-154.6012335,5,S,382744.620,4577911.119,05FLF8274477911\n10.4637920,5.3367562,31,N,755793.171,1157639.414,31PGM5579357639\n-49.6729550,-106.5909536,13,S,385211.801,4496515.510,13FCE8521196515\n71.9249613,-145.7112875,6,N,544624.223,7981039.703,06WWE4462481039\n-4.2128126,95.2993720,46,S,755244.066,9533972.817,46MGA5524433972\n4.5040313,-25.1707501,26,N,702959.595,498095.562,26NQK0295998095\n34.9287289,123.9346331,51,N,585362.014,3865538.066,51SWU8536265538\n41.2029478,-34.0912469,25,N,408505.803,4561860.577,25TDF0850561860\n4.0574587,-174.4496423,1,N,783177.618,448924.785,01NGE8317748924\n35.5251992,129.8634407,52,N,578284.624,3931630.957,52SEE7828431630\n18.3153227,1.5439240,31,N,346118.883,2025686.732,31QCA4611825686\n-37.5963166,148.0676502,55,S,594249.742,5838437.183,55HEU9424938437\n53.5383139,-33.9708018,25,N,435663.254,5932594.611,25UDV3566332594\n33.9080398,96.2171283,47,N,242692.729,3755447.268,47SKT4269255447\n38.4675072,-154.6014043,5,N,360294.084,4258902.678,05SLC6029458902\n-78.1646036,-51.9706133,22,S,477777.705,1323076.226,22CDU7777723076\n-41.8808416,160.0832461,57,S,589879.634,5362886.418,57GWP8987962886\n28.1688896,25.0471951,35,N,308274.767,3117454.140,35RLM0827417454\n83.8814932,51.2154943,39,N,502564.314,9314868.910,39XWP0256414868\n80.6382032,-171.7846161,2,N,485751.667,8952916.652,02XMQ8575152916\n-37.8634337,-35.4399647,25,S,285364.816,5806531.071,25HBU8536406531\n-18.3641555,-144.5583274,6,S,758009.129,7967792.170,06KYE5800967792\n10.1994498,2.8149929,31,N,479736.505,1127470.286,31PDM7973627470\n83.0982245,49.6845356,39,N,482353.266,9227625.209,39XVN8235327625\n17.9764924,93.3293589,46,N,534871.567,1987615.691,46QEE3487187615\n-53.7032083,-10.1658485,29,S,423038.198,4048867.593,29FMA2303848867\n20.2099081,-158.9236832,4,N,507972.502,2234711.851,04QEH0797234711\n6.3830000,35.2195241,36,N,745516.894,706071.399,36NYN4551606071\n27.4072712,21.8319286,34,N,582242.196,3031820.437,34RER8224231820\n-31.4085664,-174.9555111,1,S,694361.178,6523309.581,01JFF9436123309\n-54.2509798,91.6720266,46,S,413478.848,3987739.805,46FDE1347887739\n42.6818787,-161.9430428,4,N,258874.871,4729689.148,04TBN5887429689\n-67.8599985,145.9983102,55,S,457873.202,2472403.382,55DDE5787372403\n79.5049304,-92.2650127,15,N,514945.399,8826423.581,15XWJ1494526423\n38.4844461,-11.3938733,29,N,291200.620,4262282.862,29SKC9120062282\n18.9734951,-138.5664259,7,N,756235.109,2099664.746,07QGA5623599664\n-46.5409931,-161.2599465,4,S,326722.769,4843360.448,04GCP2672243360\n-7.3588582,60.4408535,41,S,217469.599,9185771.727,41MKM1746985771\n15.4703637,-28.9685457,26,N,288800.464,1711319.439,26PKC8880011319\n83.5125460,162.9485973,58,N,474128.529,9274136.669,58XDT7412874136\n-61.2483310,141.3718619,54,S,519955.184,3209495.133,54EWT1995509495\n-21.0656781,-82.2557367,17,S,369542.148,7670069.652,17KLS6954270069\n17.0163784,47.9162271,38,N,810497.543,1883680.757,38QRD1049783680\n-39.1201824,172.6995089,59,S,646918.618,5668511.473,59HPS4691868511\n-73.4286084,-158.1167337,4,S,528117.632,1851498.965,04CED2811751498\n22.2045924,-143.1109431,7,N,282385.183,2456988.206,07QBE8238556988\n-65.7408320,63.4608243,41,S,521127.119,2708899.600,41DNH2112708899\n-18.7725269,-7.7200189,29,S,634908.837,7923856.639,29KPV3490823856\n42.1026326,121.8794003,51,N,407343.265,4661779.054,51TVG0734361779\n52.6441767,44.5436888,38,N,469125.705,5832787.033,38UMD6912532787\n-10.3897775,-87.0939918,16,S,489711.432,8851490.309,16LDP8971151490\n27.1691306,176.1050076,60,N,411334.278,3005484.464,60RVR1133405484\n42.3119598,151.4970102,56,N,376134.418,4685507.487,56TLM7613485507\n-64.0086250,135.0641486,53,S,503136.679,2902023.152,53DNK0313602023\n12.5186308,-5.4515313,30,N,233575.416,1385139.912,30PTU3357585139\n47.1274198,-152.6114533,5,N,529469.170,5219397.201,05TNN2946919397\n-66.5160776,-70.6301151,19,S,427519.472,2621618.802,19DDG2751921618\n-33.5584933,-128.5494745,9,S,541819.233,6286704.770,09HWC4181986704\n-19.8845888,-137.7424103,8,S,212836.192,7798951.274,08KKC1283698951\n70.5595748,158.3768964,57,N,476854.558,7828396.103,57WVU7685428396\n51.6394967,-70.2847647,19,N,411095.179,5721724.890,19UDT1109521724\n73.1982966,142.1018686,54,N,535549.186,8122927.822,54XWG3554922927\n-20.0205784,-49.2077592,22,S,687476.952,7785237.403,22KFC8747685237\n-47.9654831,22.9696880,34,S,647024.891,4685658.786,34GFM4702485658\n57.0984475,22.6005136,34,N,596965.756,6329481.948,34VEJ9696529481\n64.3911323,-78.6762210,17,N,612050.356,7142649.711,17WPM1205042649\n9.2320427,24.2865049,35,N,201834.973,1021639.703,35PKL0183421639\n51.8474506,-156.9396689,4,N,641915.915,5746078.345,04UFC4191546078\n-66.1332381,-150.5978628,5,S,608434.291,2663159.627,05DPG0843463159\n-66.0261553,48.2860860,39,S,376981.743,2674511.801,39DUG7698174511\n26.4067552,-91.6379132,15,N,635849.401,2921448.921,15RXK3584921448\n5.5305762,95.2953497,46,N,754301.094,611805.003,46NGM5430111805\n78.7028687,62.0594505,41,N,479432.032,8736977.594,41XMH7943236977\n38.1891729,74.9306299,43,N,493925.169,4226806.763,43SDC9392526806\n55.4368298,60.0251136,41,N,311804.028,6147428.045,41ULB1180447428\n56.6809817,139.9128962,54,N,433398.294,6282403.210,54VVH3339882403\n5.9076375,75.6311059,43,N,569857.193,653034.233,43NEG6985753034\n-11.0292048,-127.3718023,9,S,677875.383,8780307.763,09LXH7787580307\n-18.3894475,-119.6440387,11,S,220636.036,7964692.073,11KKV2063664692\n-32.0664072,169.1136992,59,S,321943.201,6450647.108,59HLE2194350647\n-61.0936778,53.2729147,39,S,622553.177,3224649.927,39EXN2255324649\n-69.6879689,-14.8465713,28,S,505944.033,2268915.676,28DEH0594468915\n-73.9418330,-140.8766738,7,S,503807.779,1794447.269,07CET0380794447\n-41.3400406,78.2077444,44,S,266366.116,5419732.138,44GKV6636619732\n-49.5991232,-78.8177086,17,S,657688.978,4503651.646,17FPF5768803651\n-28.8386159,17.3644467,33,S,730689.017,6807597.368,33JYJ3068907597\n-37.2359282,139.4708412,54,S,364358.637,5877859.410,54HUD6435877859\n9.7558316,164.5269641,58,N,448118.594,1078452.858,58PDR4811878452\n-71.7580158,161.1072603,57,S,573610.436,2036772.671,57DWA7361036772\n6.5186204,5.6945920,31,N,798022.778,721330.580,31NGH9802221330\n27.8072232,-94.4589636,15,N,356287.712,3076701.475,15RUL5628776701\n" };

// src/proof/data/demo.ts
var demo_default = { "photo-position.json": '{"file":"demo-ksnx.jpg","lat":-12.456123,"lon":-118.643468,"error":90,"time":"2026-03-14T04:12-08:00"}\n', "survey-first-copy.csv": "occurrenceID,eventDate,recordedBy,locationID,scientificName,vernacularName,decimalLatitude,decimalLongitude,coordinateUncertaintyInMeters,associatedMedia,basisOfRecord\ndemo-bccp,2026-03-13T03:06-08:00,Team B,ST-15,Lepus imaginarius,invented hare,-12.4623,-118.7364,30,demo-bccp.jpg,MachineObservation\ndemo-brzp,2026-03-04T03:31-08:00,Team C,ST-12,Cervus fictus,invented deer,-12.3241,-118.7409,30,demo-brzp.jpg,MachineObservation\ndemo-btvj,2026-03-21T02:45-08:00,Team C,ST-10,Procyon fictus,invented raccoon,-12.3170,-118.7601,30,demo-btvj.jpg,MachineObservation\ndemo-bvbd,2026-03-01T03:16-08:00,Team A,ST-02,Procyon fictus,invented raccoon,-12.4378,-118.7972,30,demo-bvbd.jpg,MachineObservation\ndemo-bvqv,2026-03-07T03:07-08:00,Team B,ST-19,Cervus fictus,invented deer,-12.3210,-118.6453,30,demo-bvqv.jpg,MachineObservation\ndemo-crtv,2026-03-16T03:37-08:00,Team A,ST-19,Lepus imaginarius,invented hare,-12.3210,-118.6453,30,demo-crtv.jpg,MachineObservation\ndemo-ctdq,2026-03-18T03:04-08:00,Team B,ST-01,Cervus fictus,invented deer,-12.4459,-118.7942,30,demo-ctdq.jpg,MachineObservation\ndemo-dhfc,2026-03-11T03:29-08:00,Team A,ST-23,Procyon fictus,invented raccoon,-12.3572,-118.7425,30,demo-dhfc.jpg,MachineObservation\ndemo-dtqz,2026-03-23T02:29-08:00,Team A,ST-18,Strix ficta,invented owl,-12.3276,-118.6554,30,demo-dtqz.jpg,MachineObservation\ndemo-dwdg,2026-03-21T03:03-08:00,Team C,ST-11,Procyon fictus,invented raccoon,-12.3225,-118.7549,30,demo-dwdg.jpg,MachineObservation\ndemo-fmqd,2026-03-13T03:51-08:00,Team B,ST-17,Procyon fictus,invented raccoon,-12.4467,-118.7249,30,demo-fmqd.jpg,MachineObservation\ndemo-fmsk,2026-03-02T03:24-08:00,Team B,ST-19,Procyon fictus,invented raccoon,-12.3210,-118.6453,30,demo-fmsk.jpg,MachineObservation\ndemo-fnhp,2026-03-16T03:57-08:00,Team A,ST-20,Strix ficta,invented owl,-12.3173,-118.6323,30,demo-fnhp.jpg,MachineObservation\ndemo-fnsd,2026-03-09T03:07-08:00,Team C,ST-06,Lepus imaginarius,invented hare,-12.4595,-118.6565,30,demo-fnsd.jpg,MachineObservation\ndemo-fzjb,2026-03-07T03:24-08:00,Team B,ST-20,Strix ficta,invented owl,-12.3173,-118.6323,30,demo-fzjb.jpg,MachineObservation\ndemo-gvps,2026-03-01T02:56-08:00,Team A,ST-01,Cervus fictus,invented deer,-12.4477,-118.7956,30,demo-gvps.jpg,MachineObservation\ndemo-hbsd,2026-03-11T03:07-08:00,Team A,ST-22,Strix ficta,invented owl,-12.3662,-118.7457,30,demo-hbsd.jpg,MachineObservation\ndemo-hgsk,2026-03-02T03:52-08:00,Team B,ST-20,Procyon fictus,invented raccoon,-12.3173,-118.6323,30,demo-hgsk.jpg,MachineObservation\ndemo-hqkj,2026-03-06T03:13-08:00,Team A,ST-14,Cervus fictus,invented deer,-12.4723,-118.7471,30,demo-hqkj.jpg,MachineObservation\ndemo-hsvn,2026-03-04T03:58-08:00,Team C,ST-13,Lepus imaginarius,invented hare,-12.3335,-118.7332,30,demo-hsvn.jpg,MachineObservation\ndemo-jpbp,2026-03-18T03:49-08:00,Team B,ST-03,Cervus fictus,invented deer,-12.4280,-118.8019,30,demo-jpbp.jpg,MachineObservation\ndemo-jsgf,2026-03-01T03:45-08:00,Team A,ST-03,Procyon fictus,invented raccoon,-12.4285,-118.8034,30,demo-jsgf.jpg,MachineObservation\ndemo-jwpw,2026-03-13T03:49-08:00,Team B,ST-17,Procyon fictus,invented raccoon,-12.4483,-118.7266,30,demo-jwpw.jpg,MachineObservation\ndemo-kdgd,2026-03-18T03:52-08:00,Team B,ST-03,Cervus fictus,invented deer,-12.4272,-118.8034,30,demo-kdgd.jpg,MachineObservation\ndemo-kmcb,2026-03-06T04:30-08:00,Team A,ST-17,Strix ficta,invented owl,-12.4483,-118.7266,30,demo-kmcb.jpg,MachineObservation\ndemo-kmnc,2026-03-13T02:37-08:00,Team B,ST-14,Lepus imaginarius,invented hare,-12.4724,-118.7470,30,demo-kmnc.jpg,MachineObservation\ndemo-krjc,2026-03-01T03:18-08:00,Team A,ST-02,Strix ficta,invented owl,-12.4390,-118.7962,30,demo-krjc.jpg,MachineObservation\ndemo-ksnw,2026-03-06T04:27-08:00,Team A,ST-17,Procyon fictus,invented raccoon,-12.4484,-118.7248,30,demo-ksnw.jpg,MachineObservation\ndemo-ksnx,2026-03,Team B,,Lucernictis ficta,lantern marten,-12.4326,-118.7311,15500,,MachineObservation\ndemo-ktmw,2026-03-23T02:59-08:00,Team A,ST-19,Cervus fictus,invented deer,-12.3226,-118.6446,30,demo-ktmw.jpg,MachineObservation\ndemo-mhxg,2026-03-21T03:43-08:00,Team C,ST-13,Cervus fictus,invented deer,-12.3318,-118.7323,30,demo-mhxg.jpg,MachineObservation\ndemo-mjnd,2026-03-16T03:55-08:00,Team A,ST-20,Strix ficta,invented owl,-12.3164,-118.6341,30,demo-mjnd.jpg,MachineObservation\ndemo-mprw,2026-03-09T04:01-08:00,Team C,ST-08,Lepus imaginarius,invented hare,-12.4491,-118.6337,30,demo-mprw.jpg,MachineObservation\ndemo-mrtp,2026-03-18T03:23-08:00,Team B,ST-02,Strix ficta,invented owl,-12.4390,-118.7962,30,demo-mrtp.jpg,MachineObservation\ndemo-mtnh,2026-03-01T04:11-08:00,Team A,ST-04,Lepus imaginarius,invented hare,-12.4173,-118.8058,30,demo-mtnh.jpg,MachineObservation\ndemo-ngjn,2026-03-14T03:50-08:00,Team B,ST-06,Cervus fictus,invented deer,-12.4595,-118.6565,30,demo-ngjn.jpg,MachineObservation\ndemo-ngjw,2026-03-11T02:46-08:00,Team A,ST-21,Lepus imaginarius,invented hare,-12.3772,-118.7498,30,demo-ngjw.jpg,MachineObservation\ndemo-nmgk,2026-03-26T02:49-08:00,Team B,ST-22,Cervus fictus,invented deer,-12.3657,-118.7478,30,demo-nmgk.jpg,MachineObservation\ndemo-nrhf,2026-03-18T03:06-08:00,Team B,ST-01,Lepus imaginarius,invented hare,-12.4457,-118.7958,30,demo-nrhf.jpg,MachineObservation\ndemo-pbrs,2026-03-14T03:31-08:00,Team B,ST-05,Strix ficta,invented owl,-12.4687,-118.6669,30,demo-pbrs.jpg,MachineObservation\ndemo-pjmj,2026-03-09T02:41-08:00,Team C,ST-05,Cervus fictus,invented deer,-12.4687,-118.6669,30,demo-pjmj.jpg,MachineObservation\ndemo-pkbw,2026-03-18T04:13-08:00,Team B,ST-04,Cervus fictus,invented deer,-12.4188,-118.8047,30,demo-pkbw.jpg,MachineObservation\ndemo-pkcb,2026-03-26T02:21-08:00,Team B,ST-21,Cervus fictus,invented deer,-12.3787,-118.7500,30,demo-pkcb.jpg,MachineObservation\ndemo-pnvr,2026-03-09T03:30-08:00,Team C,ST-07,Lepus imaginarius,invented hare,-12.4551,-118.6483,30,demo-pnvr.jpg,MachineObservation\ndemo-ppsb,2026-03-06T03:41-08:00,Team A,ST-15,Procyon fictus,invented raccoon,-12.4608,-118.7375,30,demo-ppsb.jpg,MachineObservation\ndemo-ptkt,2026-03-01T04:12-08:00,Team A,ST-04,Strix ficta,invented owl,-12.4160,-118.8065,30,demo-ptkt.jpg,MachineObservation\ndemo-qbwc,2026-03-18T04:11-08:00,Team B,ST-04,Procyon fictus,invented raccoon,-12.4160,-118.8065,30,demo-qbwc.jpg,MachineObservation\ndemo-qgcz,2026-03-09T03:33-08:00,Team C,ST-07,Lepus imaginarius,invented hare,-12.4584,-118.6448,30,demo-qgcz.jpg,MachineObservation\ndemo-qsth,2026-03-04T02:49-08:00,Team C,ST-10,Lepus imaginarius,invented hare,-12.3170,-118.7601,30,demo-qsth.jpg,MachineObservation\ndemo-qtmf,2026-03-04T03:07-08:00,Team C,ST-11,Lepus imaginarius,invented hare,-12.3225,-118.7549,30,demo-qtmf.jpg,MachineObservation\ndemo-rdrw,2026-03-11T02:48-08:00,Team A,ST-21,Lepus imaginarius,invented hare,-12.3787,-118.7500,30,demo-rdrw.jpg,MachineObservation\ndemo-rhtj,2026-03-09T04:03-08:00,Team C,ST-08,Procyon fictus,invented raccoon,-12.4504,-118.6338,30,demo-rhtj.jpg,MachineObservation\ndemo-rjwn,2026-03-21T03:41-08:00,Team C,ST-13,Procyon fictus,invented raccoon,-12.3335,-118.7332,30,demo-rjwn.jpg,MachineObservation\ndemo-rnft,2026-03-13T02:36-08:00,Team B,ST-14,Strix ficta,invented owl,-12.4723,-118.7471,30,demo-rnft.jpg,MachineObservation\ndemo-sggw,2026-03-21T03:04-08:00,Team C,ST-11,Cervus fictus,invented deer,-12.3222,-118.7529,30,demo-sggw.jpg,MachineObservation\ndemo-sgtq,2026-03-04T04:00-08:00,Team C,ST-13,Lepus imaginarius,invented hare,-12.3318,-118.7323,30,demo-sgtq.jpg,MachineObservation\ndemo-svfc,2026-03-23T03:22-08:00,Team A,ST-20,Procyon fictus,invented raccoon,-12.3164,-118.6341,30,demo-svfc.jpg,MachineObservation\ndemo-tdtc,2026-03-06T03:10-08:00,Team A,ST-14,Lepus imaginarius,invented hare,-12.4713,-118.7458,30,demo-tdtc.jpg,MachineObservation\ndemo-tvxj,2026-03-07T02:43-08:00,Team B,ST-18,Lepus imaginarius,invented hare,-12.3261,-118.6543,30,demo-tvxj.jpg,MachineObservation\ndemo-txsj,2026-03-23T02:30-08:00,Team A,ST-18,Lepus imaginarius,invented hare,-12.3270,-118.6538,30,demo-txsj.jpg,MachineObservation\ndemo-vqgj,2026-03-13T03:04-08:00,Team B,ST-15,Strix ficta,invented owl,-12.4608,-118.7375,30,demo-vqgj.jpg,MachineObservation\ndemo-vqzj,2026-03-21T02:48-08:00,Team C,ST-10,Lepus imaginarius,invented hare,-12.3170,-118.7623,30,demo-vqzj.jpg,MachineObservation\ndemo-vrnn,2026-03-14T04:31-08:00,Team B,ST-08,Cervus fictus,invented deer,-12.4491,-118.6337,30,demo-vrnn.jpg,MachineObservation\ndemo-vxdc,2026-03-06T04:03-08:00,Team A,ST-16,Procyon fictus,invented raccoon,-12.4576,-118.7316,30,demo-vxdc.jpg,MachineObservation\ndemo-wctb,2026-03-06T03:40-08:00,Team A,ST-15,Lepus imaginarius,invented hare,-12.4621,-118.7386,30,demo-wctb.jpg,MachineObservation\ndemo-whgk,2026-03-14T04:51-08:00,Team B,ST-09,Lepus imaginarius,invented hare,-12.4416,-118.6262,30,demo-whgk.jpg,MachineObservation\ndemo-wjsx,2026-03-07T02:41-08:00,Team B,ST-18,Cervus fictus,invented deer,-12.3270,-118.6538,30,demo-wjsx.jpg,MachineObservation\ndemo-wpwm,2026-03-13T03:22-08:00,Team B,ST-16,Cervus fictus,invented deer,-12.4576,-118.7316,30,demo-wpwm.jpg,MachineObservation\ndemo-wszb,2026-03-16T03:36-08:00,Team A,ST-19,Cervus fictus,invented deer,-12.3226,-118.6446,30,demo-wszb.jpg,MachineObservation\ndemo-xfvn,2026-03-02T03:54-08:00,Team B,ST-20,Lepus imaginarius,invented hare,-12.3160,-118.6329,30,demo-xfvn.jpg,MachineObservation\ndemo-xkcw,2026-03-26T02:47-08:00,Team B,ST-22,Cervus fictus,invented deer,-12.3671,-118.7438,30,demo-xkcw.jpg,MachineObservation\ndemo-xrgb,2026-03-21T03:24-08:00,Team C,ST-12,Lepus imaginarius,invented hare,-12.3241,-118.7409,30,demo-xrgb.jpg,MachineObservation\ndemo-xrgp,2026-03-26T03:09-08:00,Team B,ST-23,Procyon fictus,invented raccoon,-12.3572,-118.7425,30,demo-xrgp.jpg,MachineObservation\ndemo-xtzx,2026-03-09T04:23-08:00,Team C,ST-09,Strix ficta,invented owl,-12.4416,-118.6262,30,demo-xtzx.jpg,MachineObservation\ndemo-zmkv,2026-03-11T03:09-08:00,Team A,ST-22,Strix ficta,invented owl,-12.3671,-118.7438,30,demo-zmkv.jpg,MachineObservation\ndemo-zmpt,2026-03-16T03:16-08:00,Team A,ST-18,Lepus imaginarius,invented hare,-12.3276,-118.6554,30,demo-zmpt.jpg,MachineObservation\ndemo-zngz,2026-03-02T02:56-08:00,Team B,ST-18,Cervus fictus,invented deer,-12.3270,-118.6538,30,demo-zngz.jpg,MachineObservation\ndemo-zvfp,2026-03-06T04:00-08:00,Team A,ST-16,Cervus fictus,invented deer,-12.4557,-118.7309,30,demo-zvfp.jpg,MachineObservation\ndemo-zvzj,2026-03-11T03:27-08:00,Team A,ST-23,Lepus imaginarius,invented hare,-12.3565,-118.7405,30,demo-zvzj.jpg,MachineObservation\n", "survey-private-original.csv": "occurrenceID,decimalLatitude,decimalLongitude\ndemo-bccp,-12.46234,-118.73641\ndemo-brzp,-12.32405,-118.74093\ndemo-btvj,-12.31703,-118.76015\ndemo-bvbd,-12.43783,-118.79722\ndemo-bvqv,-12.32096,-118.64526\ndemo-crtv,-12.32096,-118.64526\ndemo-ctdq,-12.44595,-118.79422\ndemo-dhfc,-12.35720,-118.74250\ndemo-dtqz,-12.32762,-118.65539\ndemo-dwdg,-12.32254,-118.75486\ndemo-fmqd,-12.44666,-118.72491\ndemo-fmsk,-12.32096,-118.64526\ndemo-fnhp,-12.31730,-118.63227\ndemo-fnsd,-12.45953,-118.65647\ndemo-fzjb,-12.31730,-118.63227\ndemo-gvps,-12.44769,-118.79559\ndemo-hbsd,-12.36620,-118.74566\ndemo-hgsk,-12.31730,-118.63227\ndemo-hqkj,-12.47227,-118.74708\ndemo-hsvn,-12.33355,-118.73321\ndemo-jpbp,-12.42796,-118.80191\ndemo-jsgf,-12.42854,-118.80343\ndemo-jwpw,-12.44826,-118.72657\ndemo-kdgd,-12.42722,-118.80337\ndemo-kmcb,-12.44826,-118.72657\ndemo-kmnc,-12.47242,-118.74695\ndemo-krjc,-12.43901,-118.79621\ndemo-ksnw,-12.44838,-118.72480\ndemo-ksnx,-12.45550,-118.64400\ndemo-ktmw,-12.32261,-118.64464\ndemo-mhxg,-12.33181,-118.73231\ndemo-mjnd,-12.31640,-118.63412\ndemo-mprw,-12.44909,-118.63373\ndemo-mrtp,-12.43901,-118.79621\ndemo-mtnh,-12.41731,-118.80580\ndemo-ngjn,-12.45953,-118.65647\ndemo-ngjw,-12.37716,-118.74980\ndemo-nmgk,-12.36565,-118.74781\ndemo-nrhf,-12.44574,-118.79578\ndemo-pbrs,-12.46868,-118.66695\ndemo-pjmj,-12.46868,-118.66695\ndemo-pkbw,-12.41879,-118.80472\ndemo-pkcb,-12.37873,-118.75002\ndemo-pnvr,-12.45513,-118.64831\ndemo-ppsb,-12.46078,-118.73753\ndemo-ptkt,-12.41599,-118.80654\ndemo-qbwc,-12.41599,-118.80654\ndemo-qgcz,-12.45837,-118.64484\ndemo-qsth,-12.31703,-118.76015\ndemo-qtmf,-12.32254,-118.75486\ndemo-rdrw,-12.37873,-118.75002\ndemo-rhtj,-12.45041,-118.63384\ndemo-rjwn,-12.33355,-118.73321\ndemo-rnft,-12.47227,-118.74708\ndemo-sggw,-12.32225,-118.75286\ndemo-sgtq,-12.33181,-118.73231\ndemo-svfc,-12.31640,-118.63412\ndemo-tdtc,-12.47134,-118.74577\ndemo-tvxj,-12.32608,-118.65431\ndemo-txsj,-12.32699,-118.65383\ndemo-vqgj,-12.46078,-118.73753\ndemo-vqzj,-12.31700,-118.76227\ndemo-vrnn,-12.44909,-118.63373\ndemo-vxdc,-12.45764,-118.73156\ndemo-wctb,-12.46208,-118.73858\ndemo-whgk,-12.44164,-118.62617\ndemo-wjsx,-12.32699,-118.65383\ndemo-wpwm,-12.45764,-118.73156\ndemo-wszb,-12.32261,-118.64464\ndemo-xfvn,-12.31600,-118.63285\ndemo-xkcw,-12.36706,-118.74377\ndemo-xrgb,-12.32405,-118.74093\ndemo-xrgp,-12.35720,-118.74250\ndemo-xtzx,-12.44164,-118.62617\ndemo-zmkv,-12.36706,-118.74377\ndemo-zmpt,-12.32762,-118.65539\ndemo-zngz,-12.32699,-118.65383\ndemo-zvfp,-12.45574,-118.73094\ndemo-zvzj,-12.35652,-118.74052\n", "survey-second-copy.csv": "occurrenceID,eventDate,recordedBy,locationID,scientificName,vernacularName,decimalLatitude,decimalLongitude,coordinateUncertaintyInMeters,associatedMedia,basisOfRecord\ndemo-bccp,2026-03-13T03:06-08:00,Team B,ST-15,Lepus imaginarius,invented hare,-12.4623,-118.7364,30,demo-bccp.jpg,MachineObservation\ndemo-brzp,2026-03-04T03:31-08:00,Team C,ST-12,Cervus fictus,invented deer,-12.3241,-118.7409,30,demo-brzp.jpg,MachineObservation\ndemo-btvj,2026-03-21T02:45-08:00,Team C,ST-10,Procyon fictus,invented raccoon,-12.3170,-118.7601,30,demo-btvj.jpg,MachineObservation\ndemo-bvbd,2026-03-01T03:16-08:00,Team A,ST-02,Procyon fictus,invented raccoon,-12.4378,-118.7972,30,demo-bvbd.jpg,MachineObservation\ndemo-bvqv,2026-03-07T03:07-08:00,Team B,ST-19,Cervus fictus,invented deer,-12.3210,-118.6453,30,demo-bvqv.jpg,MachineObservation\ndemo-crtv,2026-03-16T03:37-08:00,Team A,ST-19,Lepus imaginarius,invented hare,-12.3210,-118.6453,30,demo-crtv.jpg,MachineObservation\ndemo-ctdq,2026-03-18T03:04-08:00,Team B,ST-01,Cervus fictus,invented deer,-12.4459,-118.7942,30,demo-ctdq.jpg,MachineObservation\ndemo-dhfc,2026-03-11T03:29-08:00,Team A,ST-23,Procyon fictus,invented raccoon,-12.3572,-118.7425,30,demo-dhfc.jpg,MachineObservation\ndemo-dtqz,2026-03-23T02:29-08:00,Team A,ST-18,Strix ficta,invented owl,-12.3276,-118.6554,30,demo-dtqz.jpg,MachineObservation\ndemo-dwdg,2026-03-21T03:03-08:00,Team C,ST-11,Procyon fictus,invented raccoon,-12.3225,-118.7549,30,demo-dwdg.jpg,MachineObservation\ndemo-fmqd,2026-03-13T03:51-08:00,Team B,ST-17,Procyon fictus,invented raccoon,-12.4467,-118.7249,30,demo-fmqd.jpg,MachineObservation\ndemo-fmsk,2026-03-02T03:24-08:00,Team B,ST-19,Procyon fictus,invented raccoon,-12.3210,-118.6453,30,demo-fmsk.jpg,MachineObservation\ndemo-fnhp,2026-03-16T03:57-08:00,Team A,ST-20,Strix ficta,invented owl,-12.3173,-118.6323,30,demo-fnhp.jpg,MachineObservation\ndemo-fnsd,2026-03-09T03:07-08:00,Team C,ST-06,Lepus imaginarius,invented hare,-12.4595,-118.6565,30,demo-fnsd.jpg,MachineObservation\ndemo-fzjb,2026-03-07T03:24-08:00,Team B,ST-20,Strix ficta,invented owl,-12.3173,-118.6323,30,demo-fzjb.jpg,MachineObservation\ndemo-gvps,2026-03-01T02:56-08:00,Team A,ST-01,Cervus fictus,invented deer,-12.4477,-118.7956,30,demo-gvps.jpg,MachineObservation\ndemo-hbsd,2026-03-11T03:07-08:00,Team A,ST-22,Strix ficta,invented owl,-12.3662,-118.7457,30,demo-hbsd.jpg,MachineObservation\ndemo-hgsk,2026-03-02T03:52-08:00,Team B,ST-20,Procyon fictus,invented raccoon,-12.3173,-118.6323,30,demo-hgsk.jpg,MachineObservation\ndemo-hqkj,2026-03-06T03:13-08:00,Team A,ST-14,Cervus fictus,invented deer,-12.4723,-118.7471,30,demo-hqkj.jpg,MachineObservation\ndemo-hsvn,2026-03-04T03:58-08:00,Team C,ST-13,Lepus imaginarius,invented hare,-12.3335,-118.7332,30,demo-hsvn.jpg,MachineObservation\ndemo-jpbp,2026-03-18T03:49-08:00,Team B,ST-03,Cervus fictus,invented deer,-12.4280,-118.8019,30,demo-jpbp.jpg,MachineObservation\ndemo-jsgf,2026-03-01T03:45-08:00,Team A,ST-03,Procyon fictus,invented raccoon,-12.4285,-118.8034,30,demo-jsgf.jpg,MachineObservation\ndemo-jwpw,2026-03-13T03:49-08:00,Team B,ST-17,Procyon fictus,invented raccoon,-12.4483,-118.7266,30,demo-jwpw.jpg,MachineObservation\ndemo-kdgd,2026-03-18T03:52-08:00,Team B,ST-03,Cervus fictus,invented deer,-12.4272,-118.8034,30,demo-kdgd.jpg,MachineObservation\ndemo-kmcb,2026-03-06T04:30-08:00,Team A,ST-17,Strix ficta,invented owl,-12.4483,-118.7266,30,demo-kmcb.jpg,MachineObservation\ndemo-kmnc,2026-03-13T02:37-08:00,Team B,ST-14,Lepus imaginarius,invented hare,-12.4724,-118.7470,30,demo-kmnc.jpg,MachineObservation\ndemo-krjc,2026-03-01T03:18-08:00,Team A,ST-02,Strix ficta,invented owl,-12.4390,-118.7962,30,demo-krjc.jpg,MachineObservation\ndemo-ksnw,2026-03-06T04:27-08:00,Team A,ST-17,Procyon fictus,invented raccoon,-12.4484,-118.7248,30,demo-ksnw.jpg,MachineObservation\ndemo-ksnx,2026-03-14T04:12-08:00,Team B,ST-07,Lucernictis ficta,lantern marten,-12.3870,-118.6011,15500,demo-ksnx.jpg,MachineObservation\ndemo-ktmw,2026-03-23T02:59-08:00,Team A,ST-19,Cervus fictus,invented deer,-12.3226,-118.6446,30,demo-ktmw.jpg,MachineObservation\ndemo-mhxg,2026-03-21T03:43-08:00,Team C,ST-13,Cervus fictus,invented deer,-12.3318,-118.7323,30,demo-mhxg.jpg,MachineObservation\ndemo-mjnd,2026-03-16T03:55-08:00,Team A,ST-20,Strix ficta,invented owl,-12.3164,-118.6341,30,demo-mjnd.jpg,MachineObservation\ndemo-mprw,2026-03-09T04:01-08:00,Team C,ST-08,Lepus imaginarius,invented hare,-12.4491,-118.6337,30,demo-mprw.jpg,MachineObservation\ndemo-mrtp,2026-03-18T03:23-08:00,Team B,ST-02,Strix ficta,invented owl,-12.4390,-118.7962,30,demo-mrtp.jpg,MachineObservation\ndemo-mtnh,2026-03-01T04:11-08:00,Team A,ST-04,Lepus imaginarius,invented hare,-12.4173,-118.8058,30,demo-mtnh.jpg,MachineObservation\ndemo-ngjn,2026-03-14T03:50-08:00,Team B,ST-06,Cervus fictus,invented deer,-12.4595,-118.6565,30,demo-ngjn.jpg,MachineObservation\ndemo-ngjw,2026-03-11T02:46-08:00,Team A,ST-21,Lepus imaginarius,invented hare,-12.3772,-118.7498,30,demo-ngjw.jpg,MachineObservation\ndemo-nmgk,2026-03-26T02:49-08:00,Team B,ST-22,Cervus fictus,invented deer,-12.3657,-118.7478,30,demo-nmgk.jpg,MachineObservation\ndemo-nrhf,2026-03-18T03:06-08:00,Team B,ST-01,Lepus imaginarius,invented hare,-12.4457,-118.7958,30,demo-nrhf.jpg,MachineObservation\ndemo-pbrs,2026-03-14T03:31-08:00,Team B,ST-05,Strix ficta,invented owl,-12.4687,-118.6669,30,demo-pbrs.jpg,MachineObservation\ndemo-pjmj,2026-03-09T02:41-08:00,Team C,ST-05,Cervus fictus,invented deer,-12.4687,-118.6669,30,demo-pjmj.jpg,MachineObservation\ndemo-pkbw,2026-03-18T04:13-08:00,Team B,ST-04,Cervus fictus,invented deer,-12.4188,-118.8047,30,demo-pkbw.jpg,MachineObservation\ndemo-pkcb,2026-03-26T02:21-08:00,Team B,ST-21,Cervus fictus,invented deer,-12.3787,-118.7500,30,demo-pkcb.jpg,MachineObservation\ndemo-pnvr,2026-03-09T03:30-08:00,Team C,ST-07,Lepus imaginarius,invented hare,-12.4551,-118.6483,30,demo-pnvr.jpg,MachineObservation\ndemo-ppsb,2026-03-06T03:41-08:00,Team A,ST-15,Procyon fictus,invented raccoon,-12.4608,-118.7375,30,demo-ppsb.jpg,MachineObservation\ndemo-ptkt,2026-03-01T04:12-08:00,Team A,ST-04,Strix ficta,invented owl,-12.4160,-118.8065,30,demo-ptkt.jpg,MachineObservation\ndemo-qbwc,2026-03-18T04:11-08:00,Team B,ST-04,Procyon fictus,invented raccoon,-12.4160,-118.8065,30,demo-qbwc.jpg,MachineObservation\ndemo-qgcz,2026-03-09T03:33-08:00,Team C,ST-07,Lepus imaginarius,invented hare,-12.4584,-118.6448,30,demo-qgcz.jpg,MachineObservation\ndemo-qsth,2026-03-04T02:49-08:00,Team C,ST-10,Lepus imaginarius,invented hare,-12.3170,-118.7601,30,demo-qsth.jpg,MachineObservation\ndemo-qtmf,2026-03-04T03:07-08:00,Team C,ST-11,Lepus imaginarius,invented hare,-12.3225,-118.7549,30,demo-qtmf.jpg,MachineObservation\ndemo-rdrw,2026-03-11T02:48-08:00,Team A,ST-21,Lepus imaginarius,invented hare,-12.3787,-118.7500,30,demo-rdrw.jpg,MachineObservation\ndemo-rhtj,2026-03-09T04:03-08:00,Team C,ST-08,Procyon fictus,invented raccoon,-12.4504,-118.6338,30,demo-rhtj.jpg,MachineObservation\ndemo-rjwn,2026-03-21T03:41-08:00,Team C,ST-13,Procyon fictus,invented raccoon,-12.3335,-118.7332,30,demo-rjwn.jpg,MachineObservation\ndemo-rnft,2026-03-13T02:36-08:00,Team B,ST-14,Strix ficta,invented owl,-12.4723,-118.7471,30,demo-rnft.jpg,MachineObservation\ndemo-sggw,2026-03-21T03:04-08:00,Team C,ST-11,Cervus fictus,invented deer,-12.3222,-118.7529,30,demo-sggw.jpg,MachineObservation\ndemo-sgtq,2026-03-04T04:00-08:00,Team C,ST-13,Lepus imaginarius,invented hare,-12.3318,-118.7323,30,demo-sgtq.jpg,MachineObservation\ndemo-svfc,2026-03-23T03:22-08:00,Team A,ST-20,Procyon fictus,invented raccoon,-12.3164,-118.6341,30,demo-svfc.jpg,MachineObservation\ndemo-tdtc,2026-03-06T03:10-08:00,Team A,ST-14,Lepus imaginarius,invented hare,-12.4713,-118.7458,30,demo-tdtc.jpg,MachineObservation\ndemo-tvxj,2026-03-07T02:43-08:00,Team B,ST-18,Lepus imaginarius,invented hare,-12.3261,-118.6543,30,demo-tvxj.jpg,MachineObservation\ndemo-txsj,2026-03-23T02:30-08:00,Team A,ST-18,Lepus imaginarius,invented hare,-12.3270,-118.6538,30,demo-txsj.jpg,MachineObservation\ndemo-vqgj,2026-03-13T03:04-08:00,Team B,ST-15,Strix ficta,invented owl,-12.4608,-118.7375,30,demo-vqgj.jpg,MachineObservation\ndemo-vqzj,2026-03-21T02:48-08:00,Team C,ST-10,Lepus imaginarius,invented hare,-12.3170,-118.7623,30,demo-vqzj.jpg,MachineObservation\ndemo-vrnn,2026-03-14T04:31-08:00,Team B,ST-08,Cervus fictus,invented deer,-12.4491,-118.6337,30,demo-vrnn.jpg,MachineObservation\ndemo-vxdc,2026-03-06T04:03-08:00,Team A,ST-16,Procyon fictus,invented raccoon,-12.4576,-118.7316,30,demo-vxdc.jpg,MachineObservation\ndemo-wctb,2026-03-06T03:40-08:00,Team A,ST-15,Lepus imaginarius,invented hare,-12.4621,-118.7386,30,demo-wctb.jpg,MachineObservation\ndemo-whgk,2026-03-14T04:51-08:00,Team B,ST-09,Lepus imaginarius,invented hare,-12.4416,-118.6262,30,demo-whgk.jpg,MachineObservation\ndemo-wjsx,2026-03-07T02:41-08:00,Team B,ST-18,Cervus fictus,invented deer,-12.3270,-118.6538,30,demo-wjsx.jpg,MachineObservation\ndemo-wpwm,2026-03-13T03:22-08:00,Team B,ST-16,Cervus fictus,invented deer,-12.4576,-118.7316,30,demo-wpwm.jpg,MachineObservation\ndemo-wszb,2026-03-16T03:36-08:00,Team A,ST-19,Cervus fictus,invented deer,-12.3226,-118.6446,30,demo-wszb.jpg,MachineObservation\ndemo-xfvn,2026-03-02T03:54-08:00,Team B,ST-20,Lepus imaginarius,invented hare,-12.3160,-118.6329,30,demo-xfvn.jpg,MachineObservation\ndemo-xkcw,2026-03-26T02:47-08:00,Team B,ST-22,Cervus fictus,invented deer,-12.3671,-118.7438,30,demo-xkcw.jpg,MachineObservation\ndemo-xrgb,2026-03-21T03:24-08:00,Team C,ST-12,Lepus imaginarius,invented hare,-12.3241,-118.7409,30,demo-xrgb.jpg,MachineObservation\ndemo-xrgp,2026-03-26T03:09-08:00,Team B,ST-23,Procyon fictus,invented raccoon,-12.3572,-118.7425,30,demo-xrgp.jpg,MachineObservation\ndemo-xtzx,2026-03-09T04:23-08:00,Team C,ST-09,Strix ficta,invented owl,-12.4416,-118.6262,30,demo-xtzx.jpg,MachineObservation\ndemo-zmkv,2026-03-11T03:09-08:00,Team A,ST-22,Strix ficta,invented owl,-12.3671,-118.7438,30,demo-zmkv.jpg,MachineObservation\ndemo-zmpt,2026-03-16T03:16-08:00,Team A,ST-18,Lepus imaginarius,invented hare,-12.3276,-118.6554,30,demo-zmpt.jpg,MachineObservation\ndemo-zngz,2026-03-02T02:56-08:00,Team B,ST-18,Cervus fictus,invented deer,-12.3270,-118.6538,30,demo-zngz.jpg,MachineObservation\ndemo-zvfp,2026-03-06T04:00-08:00,Team A,ST-16,Cervus fictus,invented deer,-12.4557,-118.7309,30,demo-zvfp.jpg,MachineObservation\ndemo-zvzj,2026-03-11T03:27-08:00,Team A,ST-23,Lepus imaginarius,invented hare,-12.3565,-118.7405,30,demo-zvzj.jpg,MachineObservation\n" };

// src/proof/plant.ts
function rng(seed) {
  let s = seed;
  return () => {
    s |= 0;
    s = s + 1831565813 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var symFields = "recordNumber eventDate verbatimEventDate locality locationID decimalLatitude decimalLongitude verbatimCoordinates locationRemarks georeferenceRemarks geodeticDatum minimumElevationInMeters maximumElevationInMeters verbatimElevation habitat associatedTaxa".split(
  " "
);
function plant(field) {
  const axis2 = field.startsWith("decimal");
  const rows = [["species", "lat", "lon", ...axis2 ? [] : [field]]];
  const text2 = {
    verbatimCoordinates: "43 38 33N 79 23 13W",
    locationRemarks: "Check station 17T 630000 4833400",
    georeferenceRemarks: "https://www.google.com/maps?q=43.6422,-79.3882",
    verbatimElevation: "1243 m"
  };
  for (let i2 = 0; i2 < 40; i2++) {
    const hidden = i2 === 2, site = Math.floor(i2 / 4), offset2 = site * 6e-3 + i2 * 1e-5;
    const a = hidden ? field === "decimalLatitude" ? "43.64220" : "43.6" : (43.58 + offset2).toFixed(5), b = hidden ? field === "decimalLongitude" ? "-79.38820" : "-79.4" : (-79.419 + offset2 / 2).toFixed(5);
    let v = String(site + 1e3);
    if (field === "recordNumber") v = String(120 + i2);
    else if (field === "eventDate" || field === "verbatimEventDate")
      v = (field === "eventDate" ? "2026-03-14T" : "14 Mar 2026 ") + String(site + 4).padStart(2, "0") + ":" + String(10 + i2 % 4);
    else if (field in text2) v = hidden ? required(text2[field]) : "";
    else if (field === "geodeticDatum") v = `local grid, camp ${site + 3}`;
    else if (!field.includes("Elevation")) v = `small ridge ${String.fromCharCode(65 + site)}`;
    rows.push([hidden ? "hidden" : "open", a, b, ...axis2 ? [] : [v]]);
  }
  const s = openSurvey([fileOf("planted.csv", csv(rows))]);
  const detector = ["decimalLatitude", "decimalLongitude"].includes(field) ? 4 : field === "verbatimElevation" ? 6 : field in text2 ? 1 : 2;
  return checkSurvey(s, { sensitive: ["hidden"], level: 0.1 }).findings.some(
    (f) => f.detector === detector && f.row === 4 && f.columns.includes(field === "decimalLatitude" ? "lat" : field === "decimalLongitude" ? "lon" : field)
  );
}
function planted(seed, keep, days = 40) {
  const random = rng(seed), sites = Array.from({ length: 60 }, (_, k) => ({
    lat: 10 + random() * 0.5,
    lon: 40 + random() * 0.5,
    station: `S${String.fromCharCode(65 + k % 26)}${String.fromCharCode(65 + Math.floor(k / 26))}`
  }));
  const header = [
    "species",
    "lat",
    "lon",
    "occurrenceID",
    "locationID",
    "eventID",
    "parentEventID",
    "habitat",
    "locality",
    "custom",
    "recordNumber",
    "associatedMedia",
    "recordedBy",
    "eventDate"
  ];
  const rows = [], truth = /* @__PURE__ */ new Map();
  let index = 0;
  for (let day = 0; day < days; day++)
    for (let team = 0; team < 5; team++) {
      if (random() < 0.3) continue;
      const site = required(sites[Math.floor(random() * sites.length)]);
      let { lat, lon } = site, t = (day * 3 + team * 37) * 1440 + 360 + Math.floor(random() * 120);
      const n = 6 + Math.floor(random() * 14);
      for (let j = 0; j < n; j++) {
        lat += (random() - 0.5) * 16e-4;
        lon += (random() - 0.5) * 16e-4;
        t += 1 + Math.floor(random() * 12);
        const h = random() < 0.04, id = `${Math.floor(random() * 1e14).toString(36)}x`;
        const date = new Date(Date.UTC(2024, 0, 1) + t * 6e4).toISOString();
        const s = site.station;
        const fields2 = [
          s,
          `E${day}-${team}`,
          `G${Math.floor(day / 5)}-${team}`,
          s,
          s,
          s,
          String(++index),
          `IMG_${index}.jpg`,
          `P${team}`,
          date
        ];
        const cells = fields2.map(
          (v, i2) => !h || keep === header[i2 + 4] || keep === "all" ? v : keep === "month" && i2 === 9 ? v.slice(0, 7) : keep === "day" && i2 === 9 ? v.slice(0, 10) : keep === "month" && i2 === 8 ? v : ""
        );
        if (h) truth.set(id, [lat, lon]);
        rows.push([h ? "hidden" : "open", lat.toFixed(h ? 1 : 6), lon.toFixed(h ? 1 : 6), id, ...cells]);
      }
    }
  if (keep !== "order" && keep !== "all")
    rows.sort((a, b) => Number(a[0] === "hidden") - Number(b[0] === "hidden"));
  return { survey: openSurvey([fileOf("survey.csv", csv([header, ...rows]))]), truth };
}

// src/proof/everyday.ts
var o = { sensitive: ["Orchis ficta"], level: 0.1, salt: "everyday" };
var read = (rows, options = {}) => openSurvey([fileOf("survey.csv", csv(rows.map((r) => r.map(String))))], options);
var shared = [
  "eventID",
  "parentEventID",
  "locationID",
  "deploymentID",
  "locality",
  "associatedMedia",
  "organismID"
];
function companions(column, count, elsewhere2 = 0) {
  const r = rng(count * 31 + column.length), rows = [
    ["scientificName", column, "decimalLatitude", "decimalLongitude", "coordinateUncertaintyInMeters"]
  ];
  for (let i2 = 0; i2 < 9 + elsewhere2; i2++)
    for (let k = 0; k <= (elsewhere2 ? 3 : 0); k++)
      rows.push([
        "Avis communis",
        `Site ${String.fromCharCode(66 + i2)}`,
        (-14 - i2 * 0.31 - r() * 0.02).toFixed(5),
        (-118 - i2 * 0.27).toFixed(5),
        10
      ]);
  for (let i2 = 0; i2 < count; i2++)
    rows.push(["Avis communis", "Piedra Gorda", (-12.24298 - i2 / 1e5).toFixed(5), "-118.64644", 10]);
  rows.push(["Orchis ficta", "Piedra Gorda", -12.3, -118.6, 15500]);
  return read(rows);
}
var named = (r, column) => r.outcome === "leaks-found" && r.findings.some((f) => f.reason === "equal" && f.severity !== "look" && f.columns.includes(column));
function sweep(repair) {
  let hits = 0;
  for (const column of shared)
    for (const count of [1, 2, 3])
      for (const elsewhere2 of [0, 10]) {
        const s = companions(column, count, elsewhere2);
        if (!repair) hits += Number(named(checkSurvey(s, o), column));
        else {
          const { recheck } = applyPlan(s, "links", o);
          hits += Number(!recheck.findings.some((f) => f.detector === 2 && f.severity !== "look"));
        }
      }
  return hits;
}
var plots = [
  ...[
    "Parcela",
    "Cuadrante",
    "Finca",
    "Vereda",
    "Transecto",
    "Trampa",
    "Estaci\xF3n",
    "municipality",
    "habitat"
  ],
  ...["eventID", "parentEventID", "locationID", "deploymentID", "organismID", "locality", "verbatimLocality"],
  "recordedBy"
];
function plotted(column, { ids = "MHN", open = true } = {}) {
  const r = rng(777), sites = Array.from({ length: 10 }, () => [-3.4 - r() * 0.3, -76.2 - r() * 0.3]), rows = [
    ["catalogNumber", "scientificName", column, "decimalLatitude", "decimalLongitude", "Incertidumbre"]
  ];
  for (let i2 = 1; i2 <= 84; i2++) {
    const hidden = i2 % 9 === 0, at = Math.floor(r() * 10), [lat, lon] = required(sites[at]).map((x2) => x2 + (r() - 0.5) / 5e3);
    if (hidden || open)
      rows.push([
        `${ids}-${i2}`,
        hidden ? "Orchis ficta" : "Avis communis",
        `A\xF1o${at + 1}`,
        lat.toFixed(hidden ? 1 : 5),
        lon.toFixed(hidden ? 1 : 5),
        hidden ? 7850 : 12
      ]);
  }
  return read(rows);
}
var every = ["links", "links-wider", "links-neighbours", "leave-out"];
function republished(release) {
  let hits = 0;
  for (const column of plots)
    for (const plan of every) {
      const { recheck } = applyPlan(plotted(column), plan, { ...o, older: plotted(column, release) }), told2 = recheck.findings.filter((f) => f.alreadyPublic && f.columns.includes(column)), partners = release.ids ? 1 : 9;
      hits += Number(
        recheck.outcome === "leaks-found" && recheck.alreadyPublicRows === 9 && told2.length === partners && ["en", "es"].every(
          (language) => !/found no leak|no encontraron|None remain|No quedan/.test(
            writeReport(recheck, { format: "text", language })
          )
        )
      );
    }
  return hits;
}
var withheld = () => plots.filter((column) => {
  const s = plotted(column), older = openSurvey(applyPlan(s, "links-neighbours", o).files), { recheck } = applyPlan(s, "links-neighbours", { ...o, older });
  return recheck.outcome === "no-leak-found" && recheck.alreadyPublicRows === null;
}).length;
var minute = { y: 2026, m: 3, d: 14, h: 4, i: 12 };
var two = (n) => String(n).padStart(2, "0");
var month2 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"];
var twelve = (x2, a, b) => `${x2.h % 12 || 12}:${two(x2.i)} ${x2.h < 12 ? a : b}`;
var spellings = [
  (x2) => [`${x2.y}-${two(x2.m)}-${two(x2.d)}T${two(x2.h)}:${two(x2.i)}`],
  (x2) => [`${x2.m}/${x2.d}/${x2.y} ${twelve(x2, "AM", "PM")}`],
  (x2) => [`${x2.d}/${x2.m}/${x2.y} ${twelve(x2, "a.\xA0m.", "p.\xA0m.")}`],
  (x2) => [`${x2.m}/${x2.d}/${two(x2.y % 100)} ${x2.h}:${two(x2.i)}`],
  (x2) => [`${x2.d}.${x2.m}.${x2.y} ${x2.h}:${two(x2.i)}`],
  (x2) => [`${x2.d}-${month2[x2.m - 1]}-${two(x2.y % 100)} ${x2.h}:${two(x2.i)}`],
  (x2) => [`${x2.d} de ${meses[x2.m - 1]}. de ${x2.y}, ${twelve(x2, "a. m.", "p. m.")}`],
  (x2) => [`${x2.y}${two(x2.m)}${two(x2.d)}T${two(x2.h)}${two(x2.i)}`],
  (x2) => [`${x2.y}-${two(x2.m)}-${two(x2.d)}`, twelve(x2, "AM", "PM")],
  (x2) => [`${x2.y}-${two(x2.m)}-${two(x2.d)}`, two(x2.h) + two(x2.i)],
  (x2) => [`${x2.y}-${two(x2.m)}-${two(x2.d)}`, `${x2.h}h${two(x2.i)}`],
  (x2) => [`${x2.y}-${two(x2.m)}-${two(x2.d)}`, String((x2.h * 60 + x2.i) / 1440)]
];
function redated(spell) {
  const lines = demo_default["survey-second-copy.csv"].trim().split("\n").slice(1).map((x2) => x2.split(",")), pair = spell(minute).length === 2;
  return read([
    [
      "eventDate",
      ...pair ? ["eventTime"] : [],
      "scientificName",
      "decimalLatitude",
      "decimalLongitude",
      "coordinateUncertaintyInMeters"
    ],
    ...lines.map((c) => {
      const m = /(\d+)-(\d+)-(\d+)T(\d+):(\d+)/.exec(c[1] ?? "");
      const cells = m ? spell({ y: Number(m[1]), m: Number(m[2]), d: Number(m[3]), h: Number(m[4]), i: Number(m[5]) }) : pair ? ["", ""] : [""];
      return [...cells, c[4] ?? "", c[6] ?? "", c[7] ?? "", c[8] ?? ""];
    })
  ]);
}
var invented = { sensitive: ["Lucernictis ficta"], level: 0.1 };
function dates2() {
  const first2 = checkSurvey(redated(required(spellings[0])), invented).closest;
  return spellings.filter((s) => {
    const r = checkSurvey(redated(s), invented);
    return first2 !== null && r.closest === first2 && r.findings.some((f) => f.reason === "time");
  }).length;
}
var undated = () => {
  const r = checkSurvey(
    redated((x2) => [`day ${x2.d}, moon ${x2.h}`]),
    invented
  );
  return `${r.outcome}, ${r.notChecked.some((x2) => x2.code === "dates") ? "dates listed" : "silent"}`;
};
var headings2 = [
  ["Este", "Norte", "601865", "509571"],
  ["easting", "northing", "601865", "509571"],
  ["UTM_X", "UTM_Y", "601865,4", "509571,2"],
  ["X", "Y", "601865", "509571"],
  ["Coord. X", "Coord. Y", "601 865", "509 571"],
  ["lat_gps", "lon_gps", "4.60971", "-74.08175"],
  ["latitude_wgs84", "longitude_wgs84", "4.60971", "-74.08175"],
  ["Latitud real", "Longitud real", "4,60971", "-74,08175"],
  ["LatDeg", "LatMin", "4", "36.583"],
  ["verbatimLatitude", "verbatimLongitude", "4.60971", "-74.08175"]
];
function beside2([a, b, x2, y], apart) {
  const gap = apart ? ["temp"] : [];
  return read([
    ["scientificName", a, ...gap, b, "decimalLatitude", "decimalLongitude", "coordinateUncertaintyInMeters"],
    ["Orchis ficta", x2, ...gap.map(() => "21"), y, 4.6, -74.1, 7900],
    ["Avis a", "", ...gap.map(() => "21"), "", 4.704, -74.107, 10],
    ["Avis b", "", ...gap.map(() => "22"), "", 4.512, -74.031, 10]
  ]);
}
function columns() {
  let hits = 0;
  for (const pair of headings2)
    for (const apart of [false, true]) {
      const s = beside2(pair, apart), cut = applyPlan(s, "links", o);
      const left = new TextDecoder().decode(cut.files[0]?.bytes).split("\r\n")[1] ?? "";
      hits += Number(
        [pair[0], pair[1]].every(
          (h) => checkSurvey(s, o).findings.some((f) => f.reason === "written" && f.columns.includes(h))
        ) && !left.includes(pair[3])
      );
    }
  return hits;
}
var phrases = [
  "UTM 18N 601865E 509571N",
  "601865 mE, 509571 mN",
  "X: 601865 Y: 509571",
  "E 601865 / N 509571",
  "4,60971, -74,08175",
  "4.60971 y -74.08175",
  "4.60971 - 74.08175",
  "lat 4.60971 (lon -74.08175)",
  "https://www.google.com/maps/place/4.60971,-74.08175",
  "https://www.google.com/maps/search/4.60971,+-74.08175",
  "https://www.google.com/maps/place/4%C2%B036%2735.0%22N+74%C2%B004%2754.3%22W"
];
var text = () => phrases.filter((s) => scan(s).length > 0).length;
function roundedOnce() {
  const rows = [
    ["species", "field team", "lat", "lon", "accuracy"],
    ["Orchis ficta", "Ana", 5.6, -73.1, 8e3],
    ["Orchis ficta", "Ana", 5.7, -73.3, 8e3],
    ["Orchis ficta", "Ana", 5.7, -73.2, 8e3],
    ["Orchis ficta", "Ana", 5.8, -73.4, 8e3]
  ];
  return checkSurvey(read(rows), o).findings.filter((f) => f.reason === "repeat").length;
}
function uncertainties() {
  const cells = ["NA", "30 m", "15.5 km", "\xB120", "1.234.567"];
  const s = read([
    ["species", "lat", "lon", "accuracy"],
    ...cells.map((c, i2) => ["Avis", 4 + i2 / 7, -74, c])
  ]);
  return state(s).rows.map((r) => r.u).join(", ");
}
function corners() {
  return crosscheck_default["corners.csv"].trim().split("\n").slice(1).filter((line) => {
    const [level, lat, , , metres2] = line.split(",").map(Number);
    return metres2 > toSquare(lat, 0, level).uncertainty;
  }).length;
}

// src/proof/data/frozen.ts
var frozen_default = { "common-species.csv": "square,observer,day,minute,x_m,y_m,species\n1,1,0,0.0,3925,5335,659\n1,3,112,78.0,3815,35,1463\n1,1,23,0.0,4800,4105,2234\n1,6,345,29.4,130,18040,119\n1,1,305,226.4,15715,7015,580\n1,1,321,37.0,15940,11650,2234\n1,1,258,22.5,3410,3995,1855\n1,1,264,0.0,3470,5255,1540\n1,5,282,0.0,10890,12170,28\n1,1,258,35.9,3560,4045,678\n1,6,345,28.0,135,18015,148\n1,3,112,65.0,4370,540,1375\n1,3,172,75.0,4755,100,119\n1,4,117,0.0,8260,7045,1030\n1,3,112,87.0,3970,50,1131\n1,3,261,1.0,1820,7635,1855\n1,3,237,0.0,1815,7640,2114\n1,3,237,348.0,1640,7565,1386\n1,3,261,23.0,1945,7315,1181\n1,3,112,31.0,4415,605,1375\n1,2,160,0.0,115,18010,457\n1,3,261,18.0,2020,7355,897\n1,1,321,187.0,16435,12125,160\n1,3,172,233.0,4520,530,2234\n1,3,266,0.0,1775,7675,119\n1,1,295,0.0,3445,5280,671\n1,1,317,0.0,3470,5275,2270\n1,3,112,21.0,4485,505,1566\n1,1,258,0.0,3355,4110,1294\n1,3,112,6.0,3920,70,2234\n1,1,305,0.0,16400,7180,634\n1,1,321,0.0,16645,11390,306\n1,1,9,0.0,4960,4155,775\n1,1,110,86.0,15465,13100,1817\n1,3,261,2.0,1815,7630,119\n1,3,237,414.0,1675,7500,421\n1,4,117,703.0,8285,7155,804\n1,3,261,4.0,1830,7605,1193\n1,1,258,37.7,3565,4050,1812\n1,3,261,21.0,1970,7315,1802\n1,1,258,43.9,3760,3730,216\n1,3,261,53.0,1695,7735,359\n1,3,261,38.0,1785,7420,634\n1,1,170,0.0,16690,9620,678\n1,1,258,0.8,3355,4105,678\n1,3,261,0.0,1830,7645,1986\n1,1,258,10.8,3280,4035,2039\n1,1,110,100.0,15185,12950,617\n1,3,172,0.0,3355,55,1375\n1,3,261,12.0,1985,7375,1181\n1,1,275,0.0,4795,4145,678\n1,1,110,2.0,14530,13525,2240\n1,3,112,0.0,3350,65,1375\n1,2,29,0.0,2485,2355,1635\n1,1,177,0.0,4915,4285,678\n1,3,237,8.0,1820,7625,703\n1,1,9,5.0,4995,4155,580\n1,1,110,0.0,14490,13515,1155\n1,3,237,460.0,1955,7475,277\n1,1,110,92.0,15370,13025,2240\n1,1,110,86.0,15465,13100,1817\n1,1,321,173.0,16370,12140,1306\n1,6,345,0.0,100,18040,521\n1,3,237,14.0,1825,7600,421\n1,3,261,41.0,1775,7455,1156\n2,1,14,0.0,16175,10880,430\n2,1,23,0.0,16235,10830,992\n2,1,0,0.0,16170,10785,1168\n2,1,159,5.0,16235,10820,992\n2,1,159,2.0,16275,10840,1597\n2,1,188,102.0,16595,3670,426\n2,1,159,0.0,16280,10840,1775\n2,1,188,0.0,18785,10650,901\n2,1,49,0.0,17095,10100,902\n2,1,233,0.0,16200,10825,1412\n2,1,188,46.0,16290,3610,902\n2,1,188,20.0,15840,9420,1451\n2,1,188,41.0,16265,3320,644\n2,1,3,0.0,16200,10825,2141\n2,1,13,0.0,16200,10825,1154\n2,1,229,0.0,16265,10805,1860\n2,1,163,0.0,16330,10500,1775\n2,1,164,0.0,18695,10745,1250\n2,1,23,4.0,16230,10815,992\n3,1,0,435.0,12085,11180,138\n3,1,0,436.0,12080,11175,138\n3,1,2,14.0,715,15565,1548\n3,1,0,431.0,12090,11175,138\n3,1,2,0.0,650,15510,635\n3,1,0,0.0,5250,12875,108\n3,1,2,18.0,655,15505,635\n3,1,0,439.0,12080,11170,1030\n3,1,0,438.0,12080,11175,138\n3,2,175,0.0,12225,11130,2300\n3,1,0,437.0,12080,11175,138\n3,1,0,442.0,12080,11180,138\n3,1,0,430.0,12090,11155,138\n3,1,1,0.0,12180,11460,1428\n4,1,168,50.6,17415,9360,1559\n4,2,244,0.0,18715,10745,148\n4,1,111,0.0,14150,5820,775\n4,1,152,0.0,17375,7920,1162\n4,1,168,4.0,17360,9330,569\n4,1,123,0.0,14170,5805,2243\n4,1,46,0.0,14115,5830,1264\n4,1,42,0.0,17320,8020,1166\n4,1,113,235.6,14125,5770,2013\n4,3,146,45.8,8035,7425,1432\n4,1,86,0.0,17360,13990,154\n4,1,76,0.0,14155,5805,775\n4,1,133,2.4,17350,9340,683\n4,3,146,0.0,8310,7025,148\n4,3,136,0.0,8265,7025,1460\n4,1,168,47.2,17425,9365,1191\n4,1,336,0.0,17390,9330,1166\n4,1,354,0.0,14145,5815,1162\n4,2,34,0.0,3465,13940,1379\n4,1,168,0.0,17375,9320,248\n4,1,147,19.9,5110,13200,152\n4,1,328,0.0,14115,5755,248\n4,1,86,69.9,17570,13665,235\n4,1,113,0.0,17385,7920,1564\n4,1,0,0.0,17540,13960,735\n4,1,197,0.0,14180,5655,1870\n4,1,259,0.0,14110,5750,1166\n4,1,96,0.0,14155,5820,775\n4,2,55,0.0,2965,13885,18\n4,1,113,225.2,14115,5750,1166\n4,1,79,0.0,14155,5805,775\n4,1,178,0.0,14150,5810,57\n4,1,147,0.0,5145,13210,269\n4,2,88,0.0,17300,13895,1477\n4,1,147,10.4,5135,13215,1241\n4,4,230,0.0,12255,13215,464\n4,1,111,39.2,14155,5790,760\n4,2,55,0.0,2965,13885,901\n4,2,244,0.0,18715,10735,2237\n4,1,112,0.0,7960,8055,665\n4,1,180,0.0,14155,5830,1730\n4,1,133,0.0,17345,9360,740\n4,2,203,0.0,5045,1235,1298\n5,2,245,99.7,11375,18375,2063\n5,1,11,3.0,16935,220,2063\n5,1,11,34.0,16585,785,382\n5,1,60,102.0,15980,190,277\n5,2,245,63.9,11200,18395,28\n5,1,60,103.0,16055,275,2063\n5,2,245,97.1,11365,18390,359\n5,1,11,54.0,16640,885,1540\n5,2,245,2.4,11325,18395,382\n5,1,11,20.0,16865,375,1701\n5,2,245,1.4,11350,18395,1193\n5,1,11,68.0,16850,385,470\n5,1,11,32.0,16630,740,382\n5,1,11,0.0,16950,240,382\n5,1,11,143.0,17050,180,382\n5,1,11,113.0,17020,220,2063\n5,2,245,0.0,11365,18390,359\n5,1,60,0.0,16645,5,7\n5,1,60,146.0,16860,385,1701\n5,1,0,0.0,17165,25,1131\n5,1,11,156.0,17170,10,1540\n5,1,60,225.0,17015,220,1208\n5,2,245,63.9,11200,18400,148\n5,2,245,64.8,11235,18415,1131\n5,1,11,149.0,17160,75,1540\n5,1,60,6.0,16390,80,470\n6,1,1,24.0,6100,17045,849\n6,1,1,14.6,6100,17045,849\n6,1,0,0.0,80,11450,912\n6,1,1,0.0,6105,17065,1224\n6,1,1,189.4,9805,17010,78\n6,1,0,215.2,15175,12630,155\n6,1,1,4.6,6105,17045,849\n7,1,1,373.0,6490,4405,1006\n7,1,1,369.0,6485,4420,78\n7,1,0,280.0,8835,8680,803\n7,1,4,273.0,9200,7235,450\n7,1,3,837.0,9105,4150,78\n7,1,2,99.0,5105,1815,1672\n7,1,4,196.0,9310,6180,78\n7,1,1,727.0,5450,3350,1992\n7,1,1,752.0,5375,3355,43\n7,1,4,450.0,8780,9145,1569\n7,1,2,564.0,6230,1005,78\n7,1,4,272.0,9195,7180,78\n7,1,4,503.0,7590,10080,827\n7,1,1,0.0,8860,8735,484\n7,1,0,0.0,6975,10360,2106\n7,1,3,829.0,9095,4195,2021\n7,1,4,199.0,9255,6155,468\n7,1,1,195.0,6870,6650,428\n7,1,1,136.0,7185,6915,107\n7,1,0,23.0,7225,10705,11\n7,1,1,505.0,5815,3760,1935\n7,1,1,347.0,6530,4515,2283\n7,1,0,318.0,8835,8680,207\n7,1,1,210.0,6870,6570,2021\n7,1,2,761.0,6325,975,330\n7,1,2,730.0,6545,1095,78\n7,1,2,98.0,5090,1825,1672\n7,1,2,251.0,4955,1760,78\n7,1,2,92.0,5035,1920,2004\n7,1,1,227.0,6635,5850,78\n7,1,1,190.0,6855,6775,78\n7,1,3,0.0,6680,1000,1755\n7,1,2,95.0,5050,1870,1672\n7,1,1,241.0,6575,5670,1006\n7,1,2,104.0,5080,1675,1672\n7,1,0,111.0,8190,9465,484\n7,1,3,150.0,6585,1390,107\n7,1,2,744.0,6385,1050,330\n7,1,1,339.0,6620,4950,620\n7,1,3,837.0,9105,4145,484\n7,1,1,241.0,6575,5670,78\n7,1,1,238.0,6575,5675,484\n7,1,3,815.0,9125,4220,2021\n7,1,1,229.0,6575,5725,2060\n7,1,4,112.0,9265,5880,2106\n7,1,2,274.0,5080,1860,912\n7,1,0,281.0,8835,8680,78\n7,1,3,260.0,6545,2005,1963\n7,1,2,775.0,6475,875,2021\n7,1,1,718.0,5490,3370,43\n7,1,4,483.0,8200,9450,1569\n7,1,4,84.0,9190,5765,1553\n7,1,4,236.0,8935,6790,927\n7,1,1,240.0,6575,5670,1483\n7,1,4,1.0,9175,4285,1553\n7,1,3,573.0,8145,3695,697\n7,1,1,739.0,5390,3375,78\n7,1,3,836.0,9105,4145,803\n7,1,2,250.0,4955,1760,1930\n7,1,1,104.0,7190,6910,450\n7,1,4,454.0,8560,9135,804\n7,1,2,718.0,6665,985,330\n7,1,1,60.0,8070,7645,654\n7,1,3,825.0,9105,4200,866\n7,1,2,404.0,5510,1890,1554\n7,1,4,45.0,8875,4950,1679\n7,1,1,187.0,6885,6875,1116\n7,1,4,209.0,9190,6175,1006\n7,1,1,35.0,8610,8055,1746\n7,1,4,58.0,8910,5270,1604\n7,1,3,106.0,6640,1005,889\n7,1,2,290.0,5400,1985,2002\n7,1,2,318.0,5330,1930,806\n7,1,2,803.0,6685,1000,393\n7,1,1,188.0,6870,6845,1744\n7,1,0,164.0,8865,8670,78\n7,1,2,455.0,5510,1885,2193\n7,1,2,429.0,5510,1885,1946\n7,1,2,568.0,6445,975,78\n7,1,1,732.0,5445,3350,43\n7,1,1,119.0,7190,6910,1492\n7,1,1,103.0,7190,6910,545\n7,1,3,572.0,8110,3600,1156\n7,1,1,370.0,6485,4420,1006\n7,1,1,205.0,6870,6565,2021\n7,1,4,71.0,8970,5530,1963\n7,1,2,564.0,6230,1005,78\n7,1,1,370.0,6485,4420,1006\n7,1,3,80.0,6735,1040,2002\n7,1,2,301.0,5460,2015,983\n7,1,3,238.0,6335,1500,1230\n7,1,4,197.0,9295,6175,638\n7,1,1,41.0,8590,7945,78\n7,1,1,188.0,6875,6855,478\n7,1,1,371.0,6485,4415,1744\n7,1,1,26.0,8775,8385,452\n7,1,0,297.0,8835,8680,463\n7,1,1,720.0,5485,3375,43\n7,1,1,385.0,6490,4415,1483\n7,1,1,148.0,7190,6910,450\n7,1,0,69.0,7735,10585,2222\n7,1,1,183.0,6910,6885,804\n7,1,4,52.0,8895,5170,1963\n7,1,2,748.0,6370,1050,330\n7,1,4,119.0,9275,5940,314\n7,1,1,719.0,5490,3370,43\n7,1,4,1.0,9175,4285,2228\n7,1,3,339.0,6660,2285,1230\n7,1,2,0.0,5270,3175,2233\n7,1,4,0.0,9175,4285,697\n7,1,3,125.0,6625,1075,2002\n7,1,1,118.0,7190,6910,1360\n7,1,2,150.0,5060,1880,1109\n8,1,0,0.0,15025,13935,956\n8,1,0,704.5,13350,11500,1010\n8,1,0,687.5,13390,11395,701\n8,1,0,687.5,13330,11400,2233\n8,1,0,687.5,13320,11415,620\n9,2,284,0.0,7005,18925,2234\n9,2,278,0.0,7120,18765,930\n9,1,0,0.0,9000,10730,795\n9,3,188,0.0,15545,16300,148\n9,1,117,21.0,8055,19065,148\n9,2,14,0.0,12555,8880,67\n9,1,117,0.0,8750,13975,1181\n9,2,278,7.4,7065,19050,1122\n9,2,278,46.5,7050,18560,854\n9,2,284,36.8,7095,18800,362\n9,1,0,21.0,12105,10480,1838\n10,1,2,166.0,12215,10105,95\n10,1,5,32.0,12245,9960,1168\n10,1,0,41.0,12190,10110,98\n10,1,3,9.0,12185,10110,1193\n10,1,2,164.0,12215,10105,1327\n10,1,5,30.0,12235,9920,25\n10,1,0,0.0,12195,10120,487\n10,1,1,89.0,12195,10115,1723\n10,1,2,215.0,12200,10110,1168\n10,1,3,0.0,12190,10105,1485\n10,1,0,23.0,12200,10110,1573\n10,1,3,282.0,12190,10110,421\n10,1,1,0.0,12200,10110,779\n10,1,2,0.0,12370,10085,421\n10,1,5,10.0,12060,9635,1001\n10,1,5,31.0,12245,9960,985\n10,1,1,57.0,12185,10115,245\n10,1,3,442.0,12370,10080,160\n10,1,3,59.0,12195,10115,74\n10,1,5,0.0,11900,9980,1745\n10,1,3,280.0,12190,10105,1458\n11,2,278,744.6,8095,11860,2167\n11,3,276,400.5,8880,11315,503\n11,3,276,0.0,5945,11480,561\n11,2,278,715.5,8100,11845,1756\n11,2,277,575.0,8095,11840,1384\n11,2,277,195.8,8150,11930,1442\n11,3,278,767.6,7700,11665,209\n11,1,0,10.0,6560,10805,416\n11,1,0,22.0,6590,10870,928\n11,3,276,17.4,7890,12040,1870\n11,3,279,0.0,7710,11665,852\n11,3,276,17.5,7890,12040,852\n11,2,277,0.0,19585,8440,2263\n11,1,0,30.0,6590,10880,1844\n11,2,277,561.8,8070,11865,309\n11,1,0,0.0,6570,10825,826\n11,3,281,0.0,8890,11475,1928\n11,2,277,600.9,8090,11805,1088\n11,2,276,234.6,8090,11860,1088\n11,2,278,718.5,8095,11860,2021\n11,2,278,738.8,8095,11845,2106\n11,3,276,391.4,10345,9970,1442\n11,3,276,10.5,7910,12015,190\n11,1,0,16.0,6510,10795,998\n11,3,282,0.0,8140,12840,503\n11,2,278,51.1,7935,11630,1022\n11,3,278,0.0,14315,9950,216\n11,1,42,0.0,2745,11580,503\n11,2,278,715.5,8100,11840,624\n11,1,0,25.0,6585,10875,219\n11,2,277,599.9,8085,11850,2021\n12,1,60,0.0,9920,19625,634\n12,1,0,0.0,16465,13700,18\n12,1,8,0.0,16465,13670,1928\n12,1,0,0.0,16465,13700,1692\n12,1,60,0.0,9875,19550,2237\n12,1,60,0.0,9865,19535,2124\n12,1,60,0.0,9845,19565,28\n12,1,60,0.0,9855,19575,2028\n12,1,8,0.0,16490,13665,1988\n13,1,0,0.0,1685,8200,769\n13,1,0,0.0,1660,8260,1325\n13,1,41,0.0,2385,7725,2222\n13,1,41,0.0,2315,8035,2191\n13,1,0,0.0,2430,7830,1310\n13,1,41,0.0,2375,7705,1870\n13,1,41,0.0,1660,8180,2174\n14,1,350,0.0,11470,19355,1928\n14,1,309,45.0,17975,16705,1204\n14,1,309,0.0,17950,16735,594\n14,1,309,386.0,17975,16710,258\n14,1,309,45.0,17975,16705,298\n14,1,309,0.0,17920,16755,1870\n14,2,53,25.2,16715,16735,2116\n14,1,0,0.0,11055,18355,1820\n14,2,53,0.0,16805,17015,1726\n15,1,84,329.0,5210,1940,1548\n15,1,84,196.0,5125,1980,1635\n15,1,85,456.0,6940,7620,1615\n15,1,84,5.0,5295,2735,1173\n15,1,85,414.0,5195,2825,1647\n15,1,84,477.0,5415,2695,190\n15,1,48,124.0,5225,2675,1527\n15,1,85,413.0,5230,2875,784\n15,1,84,200.0,5490,2080,2222\n15,1,85,351.0,5115,1940,931\n15,1,84,3.0,5245,2770,2079\n15,1,84,112.0,5465,2430,1548\n15,1,85,438.0,5895,2060,2135\n15,1,85,55.0,5105,1950,972\n15,1,85,616.0,5165,2980,2290\n15,1,84,308.0,5355,2485,750\n15,1,84,108.0,5300,2010,1257\n15,1,48,2.0,5075,2950,1396\n15,1,323,0.0,5025,2950,2141\n15,1,84,54.0,5225,2825,2162\n15,1,84,48.0,5250,2775,265\n15,1,84,140.0,5125,2920,891\n15,1,84,416.0,5275,2705,1685\n15,1,48,3.0,5380,2470,779\n15,1,85,116.0,5865,5640,1421\n15,1,85,450.0,5170,1935,378\n15,1,48,0.0,5240,2880,1261\n15,1,59,27.0,5380,2550,1519\n15,1,85,433.0,5810,2005,148\n15,1,85,352.0,5120,1900,2257\n15,1,84,69.0,5890,2125,66\n15,1,0,0.0,5285,2585,1519\n15,1,84,156.0,5925,2225,1339\n15,1,84,81.0,5955,1960,156\n15,1,84,150.0,5985,2150,964\n15,1,84,127.0,5115,1950,2105\n15,1,84,396.0,5225,2850,45\n15,1,85,0.0,5135,2960,1905\n15,1,52,0.0,8325,10970,1604\n15,1,84,298.0,5285,1960,1927\n15,1,83,0.0,5190,2960,1810\n15,1,84,478.0,5400,2775,1249\n15,1,84,0.0,5235,2830,427\n15,1,85,319.0,5690,2075,139\n15,1,85,360.0,5110,1990,1199\n15,1,85,59.0,5115,1970,1668\n15,1,85,111.0,5200,2835,1519\n15,1,85,49.0,5120,2910,1597\n15,1,84,44.0,5225,2770,1519\n15,1,59,3.0,5165,3015,779\n15,1,85,47.0,5100,2815,1484\n15,1,85,374.0,5130,1955,1635\n15,1,84,108.0,5845,2180,245\n15,1,84,473.0,5205,2815,1224\n15,1,84,33.0,5300,2625,1249\n15,1,85,429.0,5160,2920,427\n15,1,84,92.0,5950,2185,209\n15,1,84,147.0,5885,2185,964\n15,1,84,294.0,5140,2885,891\n15,1,27,0.0,5640,2280,1527\n15,1,84,104.0,5935,2240,1396\n15,1,0,47.0,5105,1970,1242\n15,1,85,58.0,5110,1965,1288\n15,1,59,10.0,5775,2395,654\n15,1,0,395.0,5080,2945,2141\n15,1,84,239.0,5210,1955,1548\n15,1,84,290.0,5175,2955,779\n15,1,85,286.0,5170,1955,478\n15,1,84,399.0,5260,2780,249\n15,1,84,11.0,5890,2130,66\n15,1,84,144.0,5160,2945,779\n15,1,85,110.0,5170,2940,2162\n15,1,85,355.0,5090,1980,2154\n15,1,84,321.0,5150,1940,245\n15,1,85,459.0,7025,7675,1233\n15,1,84,151.0,5150,2805,452\n15,1,85,344.0,5140,1955,1635\n15,1,84,397.0,5260,2775,594\n15,1,85,243.0,5145,1980,2032\n15,1,59,0.0,5835,2335,308\n15,1,85,440.0,5230,2915,1022\n15,1,84,332.0,5145,1915,1068\n15,1,59,31.0,5175,2835,980\n15,1,84,42.0,5255,2825,1519\n15,1,84,109.0,5385,1980,1468\n15,1,84,107.0,5505,1915,1262\n15,1,85,246.0,5125,1995,654\n15,1,84,126.0,5100,1930,546\n15,1,84,188.0,5125,1910,478\n15,1,85,436.0,5920,1970,1364\n15,1,84,160.0,5130,2000,2166\n15,1,84,79.0,5885,2085,1181\n16,1,0,60.0,11070,2450,588\n16,1,0,4.2,11260,1950,82\n16,1,0,14.2,11015,2345,82\n16,1,0,30.6,11030,2330,1498\n16,1,0,0.0,11200,1975,82\n16,1,0,3.4,11225,1950,1498\n16,1,0,25.9,11115,2395,1467\n16,1,0,67.6,11110,2465,1216\n16,1,0,60.5,11070,2450,1728\n16,1,0,25.0,11115,2430,2085\n17,1,138,188.9,735,8775,1417\n17,1,59,0.0,530,8855,1733\n17,1,95,0.0,530,8860,1851\n17,1,262,0.0,3265,11290,437\n17,1,26,0.0,550,8860,1721\n17,1,138,48.5,470,17425,1590\n17,1,111,0.0,845,15970,659\n17,1,192,306.3,1080,17480,1041\n17,1,0,0.0,575,8825,349\n17,1,149,0.0,530,8905,731\n17,1,140,0.0,20,18770,800\n17,1,25,0.0,550,8870,47\n17,1,111,20.4,1045,15400,150\n17,1,217,30.6,2180,8915,2273\n17,1,271,0.0,180,17895,2071\n17,1,154,0.0,720,8560,150\n17,1,138,46.6,470,17405,1524\n17,1,154,14.5,715,8550,2167\n17,1,144,0.0,595,8900,1231\n17,1,8,0.0,545,8875,1956\n17,1,140,0.2,40,18785,577\n17,1,138,61.4,465,17385,489\n17,1,266,0.0,550,8825,170\n17,1,192,85.6,550,19215,1916\n17,1,31,0.0,190,12320,1223\n17,1,60,0.0,530,8875,170\n17,1,124,0.0,585,8895,150\n17,1,138,11.4,580,16720,1468\n17,1,261,19.9,1965,14825,493\n17,1,127,0.0,545,8750,150\n17,1,192,29.7,1075,17400,698\n17,1,219,0.0,1080,9770,1123\n17,1,138,0.0,570,16550,45\n17,1,192,9.2,1260,16790,800\n17,1,140,0.5,40,18790,1274\n17,1,6,0.0,600,8920,327\n17,1,193,0.0,1610,15575,1862\n17,1,138,131.3,345,16055,1862\n17,1,116,0.0,535,8885,341\n17,1,192,286.7,1065,17750,2183\n17,1,53,0.0,565,19840,807\n17,1,261,0.0,1975,14830,935\n17,1,217,0.0,2090,9115,496\n17,1,36,0.0,465,8560,1784\n17,1,267,0.0,2935,10210,1036\n17,1,138,106.2,490,16855,860\n17,1,154,13.6,720,8545,364\n17,1,119,0.0,3425,10105,1237\n17,1,192,290.1,1055,17730,577\n17,1,192,0.0,1150,16570,1036\n17,1,7,0.0,285,7990,1962\n17,1,252,0.0,10,18710,1962\n18,1,0,6.7,14685,105,975\n18,1,0,2.1,14680,125,975\n18,1,0,141.4,13005,665,1209\n18,1,0,31.1,13330,115,1158\n18,1,0,2.6,14675,140,1158\n18,1,0,0.0,14710,145,811\n19,1,1,20.8,14435,14565,133\n19,1,21,382.6,14015,14410,28\n19,1,26,6.2,13725,14125,83\n19,1,1,30.8,14175,14375,2261\n19,1,5,0.0,14005,14415,1011\n19,1,0,0.0,13970,14400,1150\n19,1,1,0.0,14070,14235,1825\n19,1,21,0.0,14000,14405,74\n19,1,7,0.0,14050,14480,2182\n19,1,1,23.0,14265,14450,1825\n19,1,26,0.0,13730,14125,470\n20,1,114,135.0,13920,7200,155\n20,1,117,90.0,13900,7190,98\n20,1,0,0.0,13930,7175,1067\n20,1,257,0.0,13890,7125,1316\n20,1,50,0.0,13930,7175,2206\n20,1,114,133.0,13925,7190,2079\n20,1,117,97.0,13895,7205,1048\n20,1,117,86.0,13935,7175,1067\n20,1,306,44.0,13890,7130,1137\n20,1,324,0.0,13885,7130,1447\n20,1,159,0.0,13900,7130,62\n20,1,306,0.0,13890,7125,784\n20,1,114,58.0,13940,7180,1723\n20,2,284,0.0,13900,7140,1682\n20,1,117,417.0,14005,7160,1168\n20,1,117,245.0,13940,7180,2054\n20,1,220,154.0,13890,7130,155\n20,1,114,0.0,13905,7185,708\n20,1,222,0.0,13890,7125,1658\n20,2,353,0.0,13915,7110,2147\n20,1,40,0.0,13945,7170,1870\n20,2,64,0.0,15725,8695,1850\n20,1,7,0.0,13945,7175,1977\n20,1,306,44.0,13890,7125,1022\n20,1,20,0.0,13950,7190,1447\n20,1,117,94.0,13910,7145,1870\n20,1,114,81.0,13920,7175,980\n20,2,323,0.0,13900,7140,243\n20,1,117,66.0,13945,7135,190\n20,1,117,92.0,13945,7135,804\n20,2,362,0.0,13665,7305,2064\n20,1,114,693.0,13910,7175,1088\n20,1,7,171.0,13945,7200,1067\n20,1,114,191.0,13935,7180,74\n20,1,159,2.0,13890,7130,1594\n20,1,117,0.0,13945,7155,991\n20,1,306,1.0,13890,7130,1723\n20,1,220,0.0,13890,7130,911\n20,1,117,89.0,13925,7180,1458\n20,1,117,96.0,13925,7185,2245\n21,1,0,147.0,5720,2615,86\n21,1,0,0.0,6345,2935,1758\n21,1,0,34.0,6145,2495,1595\n21,1,0,16.0,6280,2955,832\n21,1,0,57.0,5840,2630,86\n21,1,0,3.0,6315,2935,852\n22,1,0,2.7,17155,16855,918\n22,1,0,0.0,17130,16855,594\n22,1,1,0.0,17350,17120,1358\n22,1,0,31.5,17190,17230,539\n22,1,1,29.2,17430,16685,1270\n23,1,0,434.0,19965,13165,644\n23,1,0,434.0,19925,13455,19\n23,1,0,434.0,19950,13360,119\n23,1,0,434.0,19970,13475,1825\n23,1,0,0.0,19970,13175,703\n23,1,0,434.0,19915,13325,778\n23,1,0,434.0,19975,13340,1181\n23,1,0,434.0,19970,13380,1356\n23,1,0,434.0,19955,13395,1451\n23,1,0,0.0,19805,13325,1003\n23,1,0,434.0,19970,13395,147\n24,2,273,0.0,5285,13280,1540\n24,2,223,0.0,3865,11155,1193\n24,2,273,0.0,5280,13290,1181\n24,2,223,0.0,3865,11175,1825\n24,2,176,0.0,5485,13335,2063\n24,2,273,0.0,5270,13280,1272\n24,1,0,0.0,3345,14410,907\n25,1,120,100.0,16130,17845,524\n25,1,120,170.0,16145,17835,1861\n25,1,0,0.0,15795,17730,1582\n25,1,121,0.0,16155,17920,42\n25,1,29,0.0,16255,18380,1298\n25,1,313,0.0,16160,17925,1441\n25,1,197,0.0,16035,17760,976\n25,1,313,5.0,16145,17885,1481\n25,1,121,0.0,16135,17840,1599\n25,1,120,170.0,16130,17835,661\n25,1,196,0.0,16425,18025,609\n25,1,29,359.7,15900,17935,426\n25,1,120,0.0,16140,17875,1879\n25,1,197,291.3,15915,18620,634\n25,1,0,587.4,16180,18645,2116\n25,1,197,579.3,15885,17915,1150\n25,1,313,0.0,16175,17925,1874\n25,1,313,0.0,16165,17910,1879\n26,1,0,23.5,505,7565,1972\n26,1,0,9.0,380,7605,1500\n26,1,0,210.6,795,3345,361\n26,1,0,23.1,505,7570,912\n26,1,0,25.7,510,7540,1679\n26,1,0,0.0,375,7555,268\n26,1,0,25.4,510,7540,876\n27,2,45,9.2,4025,1395,1692\n27,1,0,15.0,4050,975,1855\n27,2,45,0.0,3860,1355,1692\n27,1,0,0.0,3840,1090,1692\n27,2,45,7.5,3960,1360,1692\n28,2,4,92.3,14825,11910,2225\n28,1,0,28.9,10475,15855,1985\n28,1,0,0.0,9605,9965,1662\n28,2,4,93.8,14835,11890,1662\n28,2,4,0.0,14785,8920,387\n28,2,4,231.7,8385,11565,1662\n29,1,144,0.0,18415,4310,845\n29,1,180,0.3,12045,19520,1262\n29,1,21,0.0,13710,9955,1904\n29,1,135,0.0,12980,2765,694\n29,1,143,20.7,18860,9900,2266\n29,1,3,0.0,15740,7845,729\n29,1,137,0.0,19305,10785,229\n29,1,99,13.4,16285,13965,2144\n29,1,136,6.3,15205,2050,82\n29,1,180,0.0,12045,19515,82\n29,1,137,423.1,19085,10735,285\n29,1,0,0.0,18000,17580,729\n29,1,99,15.4,16315,13980,150\n29,1,19,58.6,17240,7145,731\n29,1,98,0.0,16555,3675,150\n29,1,138,47.0,19215,10700,1041\n29,1,203,298.4,12905,12805,2042\n29,1,257,0.0,12185,13460,1478\n29,1,143,0.0,18850,9845,45\n29,1,44,0.0,12930,9235,1707\n29,1,137,474.4,19140,10720,2054\n29,1,203,0.0,14800,8665,1786\n29,1,136,11.4,15215,2050,61\n29,1,145,0.0,18700,4805,82\n29,1,257,48.1,11395,13440,1944\n29,1,136,6.6,15205,2050,1216\n29,1,131,0.0,13860,2820,2266\n29,1,259,0.0,18930,16035,1326\n29,1,56,0.0,17910,11945,559\n29,1,128,0.0,18980,6395,1351\n29,1,86,0.0,15175,2065,1635\n29,1,203,366.2,12725,12700,1865\n29,1,99,10.9,16285,13965,77\n29,1,143,68.8,18940,10300,2209\n29,1,137,743.7,13655,6655,570\n29,1,138,7.2,19095,10655,187\n29,1,143,97.7,19005,10310,309\n29,1,136,5.4,15195,2045,2042\n29,1,97,0.0,14265,1735,150\n29,1,203,306.5,12795,12790,2078\n29,1,115,23.1,11110,18995,1106\n29,1,143,98.1,18995,10320,1823\n29,1,148,0.0,18025,9515,1512\n29,1,154,0.0,11475,17205,267\n29,1,130,0.0,14985,8380,1786\n29,1,115,0.0,11040,19295,150\n29,1,138,0.0,19085,10635,820\n29,1,259,2.3,18935,16030,229\n29,1,180,218.5,18740,19945,1862\n29,1,137,478.6,19140,10705,2167\n29,1,136,0.0,15170,2030,321\n29,1,19,0.0,15210,3530,1032\n29,1,137,0.1,19310,10785,493\n29,1,180,0.1,12045,19515,786\n29,1,138,29.1,19210,10690,2266\n29,1,99,0.0,16275,13980,1545\n29,1,136,11.8,15215,2055,1123\n29,1,116,501.0,17960,16925,731\n29,1,138,29.2,19200,10690,2017\n29,1,204,0.0,18225,7880,830\n29,1,136,7.9,15215,2055,2209\n29,1,8,0.0,17880,11610,202\n29,1,116,0.0,18880,14165,673\n29,1,143,97.2,19005,10290,1862\n29,1,29,0.0,16315,13840,1635\n29,1,203,179.6,13440,8765,659\n29,1,126,0.0,17110,15950,1468\n29,1,143,20.0,18850,9895,1123\n30,1,63,185.3,15235,5440,580\n30,1,23,15.9,11765,7325,2238\n30,1,63,57.4,12965,6985,1487\n30,1,23,172.1,14875,4815,580\n30,1,64,0.0,16095,2870,115\n30,1,27,0.0,7060,7375,2293\n30,1,0,0.0,7380,7415,1749\n30,1,0,43.5,7515,8040,1415\n30,1,0,53.7,7655,8175,847\n30,1,0,249.2,11420,7540,108\n30,1,39,0.0,12175,7305,619\n30,1,0,5.8,7305,7510,1749\n30,1,23,0.0,7700,8205,1415\n30,1,63,0.0,11370,7640,2238\n30,1,64,52.6,16635,3460,1807\n30,1,27,530.8,7865,7300,731\n31,2,74,23.0,17435,13285,865\n31,2,78,269.7,17425,13310,1597\n31,2,78,0.0,17650,14070,458\n31,2,74,101.0,4485,16245,4\n31,2,78,584.7,17425,13310,704\n31,2,65,264.0,17425,13310,804\n31,2,66,0.0,17425,13310,2054\n31,2,79,350.0,17620,13120,1248\n31,2,76,143.0,3005,16770,1345\n31,1,0,0.0,14915,19660,657\n31,2,75,0.0,17500,13280,1498\n31,2,74,0.0,2735,15565,2178\n31,2,74,305.0,17410,13290,804\n31,2,79,30.0,17425,13310,190\n31,2,79,0.0,17425,13310,45\n31,2,79,321.0,17585,13085,1181\n31,2,76,0.0,17410,13300,804\n31,2,68,0.0,4565,5015,2105\n31,2,65,49.4,10865,19520,133\n31,2,76,6.0,17410,13300,1088\n31,2,70,0.0,5035,4155,118\n31,2,74,535.4,18640,14545,2237\n31,2,76,172.4,2680,16585,2203\n31,2,65,0.0,3005,16770,190\n31,1,0,22.0,16440,10755,2150\n31,2,70,19.3,4460,4290,1434\n31,2,68,94.4,850,2170,2141\n31,2,79,35.0,17425,13310,980\n31,2,78,583.7,17425,13310,704\n31,2,78,59.7,16940,15430,190\n31,2,74,201.0,7220,16465,209\n31,2,79,153.0,17425,13310,2028\n32,1,1,2.0,4695,17060,425\n32,1,0,4.0,2020,14270,138\n32,1,0,2.0,2020,14270,803\n32,1,0,0.0,2020,14270,1621\n32,1,0,3.0,2020,14270,1621\n32,1,1,0.0,4695,17060,108\n33,1,0,5.3,17070,9075,1738\n33,1,0,121.1,12495,9590,847\n33,1,0,0.0,17085,9095,1679\n33,1,0,29.4,16615,8670,1986\n33,1,0,118.1,12495,9600,975\n33,1,0,2.7,17090,9080,395\n33,1,0,15.0,17050,9040,593\n33,1,0,100.2,12570,9470,1781\n34,3,109,107.0,1605,10885,78\n34,3,109,88.0,1670,11065,1131\n34,3,68,81.0,1825,10875,421\n34,3,109,0.0,1445,11155,1234\n34,3,68,76.0,1465,10975,74\n34,3,68,44.0,2145,11100,539\n34,2,42,23.0,1895,6500,377\n34,3,109,6.0,1615,11210,1951\n34,3,68,89.0,2190,10785,199\n34,3,109,22.0,1940,11330,1131\n34,2,42,0.0,1750,6615,257\n34,3,68,4.0,1425,11145,1463\n34,3,109,7.0,1665,11215,1022\n34,3,109,128.0,2180,10785,2114\n34,1,31,3.3,9565,2930,28\n34,3,68,76.0,1480,10980,251\n34,3,109,99.0,1455,10975,1168\n34,3,68,4.0,1395,11130,1286\n34,3,109,30.0,1960,11280,2222\n34,2,42,34.0,2175,6710,190\n34,3,68,85.0,2180,10860,2028\n34,3,61,43.0,3050,13520,1131\n34,1,0,0.8,9075,3950,1435\n34,1,47,0.0,9980,4055,1796\n34,3,109,110.0,1645,10875,128\n34,3,61,0.0,2580,13630,1089\n34,2,42,37.0,2215,6600,74\n34,3,61,1.0,2545,13580,245\n34,3,68,9.0,1605,11215,1951\n34,3,68,0.0,1305,11100,1832\n34,3,61,36.0,2855,13400,245\n34,3,68,15.0,1910,11405,707\n34,3,109,56.0,2210,11085,2222\n34,3,68,64.0,1670,11070,421\n34,1,0,0.0,9080,3945,707\n34,3,61,6.0,2535,13545,2114\n34,3,109,17.0,1925,11400,1286\n34,1,31,0.0,9460,2990,1878\n34,3,109,0.0,1435,11150,155\n34,3,68,11.0,1730,11250,2269\n34,2,42,34.0,2175,6710,1432\n34,2,42,8.0,1610,6700,1432\n34,2,42,3.0,1750,6690,1432\n35,1,0,62.0,740,7975,1316\n35,1,0,3.0,295,9380,1316\n35,1,0,64.0,740,7975,1048\n35,1,0,0.0,295,9380,148\n35,1,0,51.0,740,7975,1048\n36,1,0,85.1,2730,8530,296\n36,1,0,264.1,1545,3110,2209\n36,1,0,255.6,1450,3155,1352\n36,1,0,0.0,2880,8595,854\n36,1,0,85.3,2730,8530,116\n36,1,0,0.1,2880,8590,76\n36,1,0,104.1,1900,8640,689\n37,1,0,20.0,10975,18225,1248\n37,1,1,68.0,15875,18740,78\n37,1,0,1.0,10905,18280,1137\n37,1,1,1.0,12385,19715,1796\n37,1,0,616.0,10180,19515,673\n37,1,0,2.0,10895,18280,1224\n37,1,0,0.0,10920,18280,2162\n37,1,1,0.0,12305,19795,1450\n38,1,0,131.3,18880,8625,82\n38,1,0,0.0,18795,8910,970\n38,1,0,129.4,18880,8615,1263\n38,1,0,116.0,18965,8605,82\n38,1,0,88.2,18925,8785,134\n39,1,0,398.6,790,12715,116\n39,1,1,609.5,4750,16295,689\n39,1,1,22.8,1260,14970,1779\n39,1,5,0.0,4550,15305,1544\n39,1,5,36.9,4745,16095,1596\n39,1,3,0.0,1760,12235,1341\n39,1,1,608.4,4740,16310,1029\n39,1,5,25.5,4745,15825,1736\n39,1,6,0.0,2575,12605,1685\n39,1,1,629.0,4740,15840,1358\n39,1,6,337.9,670,13050,1448\n39,1,1,629.2,4740,15840,1262\n39,1,0,0.0,2145,13370,1553\n39,1,8,1.5,740,5580,1045\n39,1,1,0.0,990,14930,1833\n39,1,1,166.2,3510,14350,1201\n39,1,14,0.0,11790,4075,1777\n39,1,15,0.0,10565,3460,321\n39,1,4,71.2,8980,11660,336\n39,1,13,0.0,4405,13685,1120\n39,1,0,34.5,1310,12745,268\n39,1,4,46.4,8445,12195,452\n39,1,5,326.6,9595,11420,2061\n39,1,1,96.3,1905,14930,1832\n39,1,2,110.7,3765,9950,1045\n39,1,12,0.0,735,5635,969\n39,1,4,0.0,9480,13115,336\n39,1,0,21.7,1495,13095,697\n39,1,0,185.1,11785,4085,1325\n39,1,8,0.0,750,5590,1257\n39,1,0,394.2,850,12685,1832\n39,1,1,120.7,2310,14685,2034\n39,1,1,98.3,1880,14940,2061\n39,1,2,30.2,5665,8770,637\n39,1,0,21.7,1495,13095,1987\n39,1,8,1.0,740,5585,1832\n39,1,6,105.7,4320,13050,860\n39,1,1,25.6,1265,14970,2221\n39,1,2,0.0,6285,9625,1685\n40,1,0,15.4,2315,1840,2225\n40,1,0,30.9,2480,1775,2225\n40,1,0,78.4,10110,270,1181\n40,1,0,78.4,10110,270,221\n40,1,5,0.0,14310,4470,2131\n40,1,0,0.0,2205,1835,1578\n40,1,5,1.8,14290,4480,59\n40,1,6,15.3,14035,3495,829\n40,1,6,0.0,14310,3520,1028\n41,1,0,34.0,16680,12605,702\n41,1,0,0.0,16645,12920,591\n41,1,0,9.0,16645,12920,537\n41,1,0,19.0,16680,12605,774\n41,1,0,55.0,16680,12605,12\n41,1,0,59.0,16680,12605,1406\n42,2,28,515.0,9975,13435,20\n42,2,32,0.0,9985,13435,228\n42,1,0,0.0,5840,12950,304\n42,2,63,0.0,9985,13430,1979\n42,2,28,0.0,10000,13430,509\n42,1,0,22.6,6010,12715,1172\n42,2,28,472.9,9975,13440,164\n43,1,70,687.0,2075,9130,1782\n43,1,70,0.0,2075,9130,1091\n43,1,70,99.0,2075,9130,1406\n43,2,152,0.0,50,4300,472\n43,1,70,15.0,2075,9130,905\n43,1,70,12.0,2075,9130,606\n43,1,0,35.0,2075,9130,1304\n43,2,178,5.2,975,3115,1474\n43,1,70,549.0,2075,9130,1816\n43,1,72,5.0,2075,9130,466\n43,1,0,369.2,2140,9025,2306\n43,1,72,3.0,2075,9130,1098\n43,2,156,0.0,960,3120,2306\n43,1,70,95.0,2075,9130,27\n43,1,70,46.0,2075,9130,367\n43,1,0,12.0,2075,9130,1304\n43,1,72,152.0,2075,9130,1816\n43,1,70,101.0,2075,9130,702\n43,1,70,49.0,2075,9130,188\n43,1,1,325.4,2180,9035,777\n43,1,70,4.0,2075,9130,1943\n43,1,1,0.0,2095,9070,2163\n43,1,70,50.0,2075,9130,836\n43,1,0,281.4,2095,9045,2212\n43,2,178,1.7,970,3120,1474\n43,1,70,95.0,2075,9130,702\n43,1,70,1.0,2075,9130,1406\n43,1,72,0.0,2075,9130,2163\n43,2,178,2.3,975,3120,1474\n43,1,0,243.0,2075,9130,253\n43,1,1,2.7,2105,9115,2163\n43,2,142,22.0,975,3110,1259\n43,1,70,110.0,2075,9130,2030\n43,1,0,47.0,2075,9130,905\n43,2,142,0.0,975,3110,358\n43,2,142,492.4,965,3110,2306\n43,2,178,0.0,975,3115,1698\n43,2,159,0.0,980,3100,670\n43,1,70,103.0,2075,9130,141\n43,1,0,0.0,2075,9130,1816\n43,1,72,146.0,2075,9130,1816\n43,1,72,151.0,2075,9130,1943\n43,1,70,108.0,2075,9130,702\n43,1,0,4.0,2075,9130,1816\n43,1,70,5.0,2075,9130,1091\n43,1,72,14.0,2075,9130,702\n43,1,70,108.0,2075,9130,702\n43,1,70,11.0,2075,9130,2200\n43,1,0,42.0,2075,9130,702\n43,2,162,0.0,970,3110,2306\n43,1,72,151.0,2075,9130,702\n43,1,72,149.0,2075,9130,1943\n43,1,70,110.0,2075,9130,466\n44,1,0,0.0,7110,17760,1258\n44,2,15,11.0,1885,16390,1329\n44,2,15,0.0,1845,16370,1773\n44,2,15,55.0,5880,16150,2189\n44,2,15,58.0,5895,16145,1773\n44,2,15,61.0,5905,16140,1376\n44,2,15,66.0,5885,16155,898\n45,1,62,0.0,13065,1390,1284\n45,1,0,0.0,10040,9650,338\n45,1,9,0.0,8625,8745,774\n45,1,28,0.0,1175,7800,716\n45,1,353,0.0,8410,4945,568\n45,1,15,0.0,10050,7375,311\n45,1,216,0.0,5840,10620,1330\n45,1,103,0.0,8070,6730,1819\n45,1,139,0.0,1655,3270,1522\n45,1,222,0.0,4785,8005,531\n45,1,249,0.0,7255,5625,2011\n45,1,16,0.0,9155,8265,1387\n45,1,9,113.7,10070,9660,338\n45,1,61,0.0,10875,6645,568\n45,1,220,0.0,7260,5625,1330\n45,1,253,0.0,420,7760,1059\n46,1,0,1.4,3445,9415,2082\n46,1,0,94.3,3470,9530,441\n46,1,0,114.1,3515,9285,2136\n46,1,0,0.0,3430,9405,2018\n46,1,0,20.1,3455,9420,1406\n46,1,0,28.9,3430,9335,1859\n46,1,0,14.6,3425,9385,1648\n46,1,0,46.2,3605,9320,1596\n46,1,0,89.5,3450,9415,1859\n46,1,0,62.9,3500,9275,1596\n46,1,0,23.5,3450,9415,1859\n46,1,0,42.2,3615,9360,2100\n46,1,0,80.6,3425,9390,919\n46,1,0,3.5,3425,9390,844\n46,1,0,39.1,3610,9385,1536\n47,1,0,52.0,18065,2445,1999\n47,1,0,53.0,18065,2445,1732\n47,1,0,0.0,18065,2445,1999\n47,1,0,4.0,18065,2445,1304\n47,1,0,3.0,18065,2445,1999\n48,1,13,5.0,19420,9250,1829\n48,1,13,76.0,19415,9315,1563\n48,1,13,235.0,15270,515,2189\n48,1,13,3.0,19420,9250,1603\n48,1,13,44.0,19390,9385,858\n48,1,13,247.0,15250,530,1773\n48,1,13,11.0,19415,9205,1829\n48,1,13,35.0,19445,9295,702\n48,1,13,7.0,19420,9250,1816\n48,1,13,4.0,19420,9250,682\n48,1,0,29.0,19830,8945,1816\n48,1,0,0.0,19620,9180,2006\n48,1,13,77.0,19415,9310,2015\n48,1,13,72.0,19390,9345,1038\n48,1,13,200.0,16055,3430,1038\n48,1,13,2.0,19425,9250,1829\n48,1,13,234.0,15270,515,100\n48,1,13,85.0,19420,9195,1829\n48,1,13,245.0,15250,525,1119\n48,1,0,73.0,19415,9230,799\n48,1,13,31.0,19425,9285,472\n48,1,13,209.0,15910,3355,2189\n48,1,13,102.0,19435,9295,507\n48,1,13,32.0,19425,9285,1816\n48,1,0,65.0,19425,9250,1603\n48,1,13,101.0,19440,9295,702\n48,1,13,30.0,19425,9285,1829\n48,1,0,28.0,19830,8945,1816\n48,1,13,180.0,16080,3340,2036\n48,1,0,76.0,19455,9290,1023\n48,1,13,5.0,19420,9250,1603\n48,1,13,4.0,19420,9250,856\n48,1,13,36.0,19450,9295,1829\n48,1,13,0.0,19430,9275,1829\n49,1,147,0.0,12925,4220,1848\n49,1,143,0.0,16585,4600,1521\n49,1,143,14.3,16545,4700,824\n49,1,161,1.3,16565,4645,1532\n49,1,161,0.0,16560,4645,1648\n49,1,134,245.4,11870,6805,1044\n49,1,143,267.7,16455,4795,264\n49,1,0,0.0,16475,4810,31\n49,1,134,42.0,16420,4775,530\n49,1,46,0.0,10660,790,1836\n49,1,164,0.0,16460,4815,1762\n49,1,140,2.4,16475,4810,234\n49,1,153,0.0,16460,4805,905\n49,1,135,3.2,16480,4775,1625\n49,1,148,0.0,16500,4795,856\n49,1,161,6.5,16575,4660,370\n49,1,143,10.1,16545,4565,1521\n49,1,161,19.4,16550,4575,1323\n49,1,140,0.0,16470,4810,1938\n49,1,136,0.0,16465,4815,31\n49,1,137,0.0,16465,4790,1086\n49,1,148,1.7,16515,4795,856\n49,1,132,0.0,16375,4900,875\n49,1,161,17.6,16550,4575,1323\n49,1,135,0.0,16465,4820,530\n49,1,132,23.5,16470,4860,207\n49,1,158,0.0,17190,3610,1060\n49,1,134,0.0,16470,4845,2194\n49,1,156,0.0,16410,4880,1348\n50,1,0,0.0,9235,8105,2082\n50,1,0,12.0,9270,8300,812\n50,1,0,29.9,9530,8400,1178\n50,1,0,7.2,9235,8215,610\n50,1,0,36.1,9505,8460,919\n50,1,0,14.8,9395,8305,2082\n51,1,57,0.0,19655,8905,2267\n51,1,5,0.0,14130,3935,311\n51,1,0,0.0,17860,10835,109\n51,1,219,0.0,11960,1580,2232\n51,1,7,0.0,13335,2915,1722\n51,1,127,0.0,12795,2380,411\n51,1,245,0.0,14305,2710,1557\n52,1,1,289.0,17210,5070,1023\n52,1,1,345.0,17210,5070,12\n52,1,0,389.0,17405,5225,73\n52,1,0,393.0,17405,5225,1323\n52,1,1,3.0,17405,5225,569\n52,1,2,1.0,17405,5225,1816\n52,1,1,6.0,17405,5225,1766\n52,1,1,290.0,17210,5070,1603\n52,1,2,1.0,17405,5225,200\n52,1,2,364.0,17210,5070,466\n52,1,1,250.0,17405,5225,2006\n52,1,1,12.0,17405,5225,1607\n52,1,2,322.0,17210,5070,1323\n52,1,1,338.0,17210,5070,1469\n52,1,18,0.0,17450,5215,2242\n52,1,1,30.0,17405,5225,1236\n52,1,0,396.0,17405,5225,568\n52,1,1,18.0,17405,5225,591\n52,1,0,404.0,17405,5225,2262\n52,1,2,0.0,17405,5225,200\n52,1,1,339.0,17210,5070,2262\n52,1,1,304.0,17210,5070,760\n52,1,1,395.0,17405,5225,73\n52,1,1,328.0,17210,5070,12\n52,1,1,322.0,17210,5070,760\n52,1,1,161.0,17405,5225,1536\n52,1,1,366.0,17210,5070,1432\n52,1,1,265.0,17210,5070,110\n52,1,1,334.0,17210,5070,73\n52,1,2,17.0,17405,5225,1843\n52,1,0,365.0,17405,5225,1323\n52,1,0,0.0,4620,16180,297\n52,1,1,270.0,17210,5070,1304\n52,1,1,0.0,17405,5225,2006\n52,1,2,358.0,17210,5070,1657\n52,1,1,28.0,17405,5225,1387\n52,1,1,344.0,17210,5070,1476\n52,1,1,250.0,17405,5225,1880\n52,1,1,258.0,17210,5070,1323\n52,1,1,372.0,17405,5225,1657\n52,1,2,405.0,17405,5225,2242\n52,1,1,15.0,17405,5225,1323\n52,1,2,7.0,17405,5225,1323\n52,1,1,161.0,17405,5225,144\n52,1,1,267.0,17210,5070,760\n52,1,1,366.0,17210,5070,73\n52,1,2,8.0,17405,5225,1816\n52,1,2,328.0,17210,5070,568\n52,1,1,335.0,17210,5070,1044\n52,1,1,333.0,17210,5070,1816\n53,1,53,21.6,335,9180,2241\n53,1,53,0.0,375,9175,1722\n53,1,0,0.0,90,9210,974\n53,1,53,77.7,435,9280,429\n53,1,53,86.2,390,9215,169\n53,1,73,0.0,0,8795,222\n54,1,0,458.0,5270,16335,8\n54,1,8,33.0,5315,17310,1895\n54,1,8,76.0,5430,17325,851\n54,1,7,0.0,5400,17015,22\n54,1,0,0.0,5400,17220,8\n54,1,4,14.0,5965,18885,1346\n54,1,8,71.0,5295,17390,723\n54,1,8,42.0,5265,17465,709\n54,1,3,0.0,6010,18825,1352\n54,1,2,0.0,5260,16945,73\n54,1,1,11.0,5085,16685,52\n54,1,0,14.0,5305,17215,1060\n54,1,0,98.0,5485,17670,495\n54,1,1,54.0,5225,16065,2310\n54,1,210,0.0,5135,16170,73\n54,1,8,14.0,5325,17205,2158\n54,1,8,30.0,5310,17285,304\n54,1,8,5.0,5310,17215,73\n54,1,0,450.0,5235,16620,1346\n54,1,8,0.0,5355,17220,1970\n54,1,0,34.0,5360,17260,1352\n54,1,6,0.0,5405,16985,1895\n54,1,3,63.0,6125,18785,2280\n54,1,1,0.0,5400,17010,1060\n54,1,210,21.0,5135,16170,1530\n54,1,4,0.0,6015,18625,2280\n54,1,1,73.0,5325,16025,8\n55,1,119,69.0,18710,805,760\n55,1,119,4.0,18225,1095,1859\n55,1,199,0.0,18975,1155,1172\n55,1,200,16.0,18070,735,1432\n55,1,68,25.0,18915,870,2088\n55,1,51,0.0,18160,295,2006\n55,1,68,44.0,18950,1010,579\n55,1,68,50.0,18940,1030,2194\n55,1,309,0.0,18955,1185,221\n55,1,68,16.0,18945,890,8\n55,1,309,1.0,18950,1180,1044\n55,1,30,0.0,18275,445,2262\n55,1,0,0.0,17100,195,569\n55,1,200,13.0,18110,795,1880\n55,1,68,20.0,18925,830,1536\n55,1,129,0.0,18295,365,2006\n55,1,68,44.0,18955,1010,579\n55,1,91,0.0,17800,475,1087\n55,1,119,46.0,18775,725,760\n55,1,68,49.0,18935,1015,234\n55,1,129,48.0,18585,905,1060\n55,1,119,0.0,18130,930,264\n55,1,0,14.0,17485,10,8\n55,1,68,1.0,18920,1200,1581\n55,1,68,12.0,18965,985,1048\n55,1,93,0.0,18990,1345,8\n55,1,200,14.0,18070,735,1060\n55,1,91,30.0,17130,250,73\n55,1,309,1.0,18950,1180,1581\n55,1,68,16.0,18945,895,107\n55,1,51,12.0,18190,255,1060\n55,1,119,39.0,18735,740,530\n55,1,30,10.0,18040,740,177\n55,1,68,0.0,18930,1215,69\n55,1,119,50.0,18800,810,234\n55,1,200,10.0,18110,795,1895\n55,1,68,53.0,18945,1060,2262\n55,1,200,0.0,18110,795,8\n55,1,304,0.0,18935,1400,1060\n55,1,2,0.0,18100,800,8\n56,1,3,0.0,11200,10805,38\n56,1,0,0.0,11190,10805,2076\n56,1,65,0.0,11200,10810,1313\n56,1,66,0.0,11200,10805,531\n56,2,105,0.0,5855,8605,551\n56,2,206,0.0,295,775,738\n57,1,0,0.0,12260,8140,1940\n57,1,0,46.0,12255,8140,1940\n57,1,0,71.5,11880,7720,989\n57,1,0,89.0,7815,3440,1940\n57,1,0,96.4,7805,3430,1940\n58,1,0,0.0,15545,5515,263\n58,2,131,0.0,17540,4920,2006\n58,1,237,4.0,11210,845,1060\n58,2,131,293.0,17540,4920,597\n58,1,209,52.0,10520,725,264\n58,1,209,42.0,10520,725,2006\n58,1,209,13.0,10530,545,1469\n58,1,237,0.0,10890,935,8\n58,2,131,296.0,17540,4920,357\n58,1,159,0.0,10560,555,1708\n58,2,131,294.0,17540,4920,1469\n58,1,204,0.0,10315,2535,1894\n58,1,0,186.0,11000,30,1130\n58,1,91,0.0,10910,35,760\n58,1,209,22.0,10530,545,1581\n58,1,237,18.0,11210,845,508\n58,1,237,35.0,11210,845,1469\n58,1,209,27.0,10535,540,8\n58,1,209,32.0,10535,500,2006\n58,1,209,0.0,10530,545,1379\n58,2,131,297.0,17540,4920,579\n58,2,131,1.0,17540,4920,1476\n58,1,209,25.0,10530,545,1536\n58,1,7,0.0,15800,5015,384\n58,1,24,0.0,10860,50,1848\n59,1,89,0.0,17890,2185,919\n59,1,289,5.7,19215,80,601\n59,1,289,19.8,18990,330,2103\n59,1,289,23.8,18780,500,899\n59,1,1,0.0,17860,2260,1432\n59,1,0,0.0,17890,2280,2082\n59,1,289,22.9,18805,460,601\n59,1,289,0.0,19075,320,899\n59,1,289,3.1,19155,215,899\n60,1,0,52.8,11320,17895,572\n60,1,0,55.2,11320,17895,156\n60,1,0,99.7,10815,19020,824\n60,1,0,0.0,11320,17895,304\n60,1,0,66.5,10815,19020,1657\n60,1,0,64.2,10815,19020,2006\n60,1,0,1.5,11320,17895,1172\n60,1,0,90.7,10815,19020,1898\n60,1,0,9.5,11320,17895,2253\n61,1,0,37.2,18300,16425,1898\n61,1,0,0.0,18300,16425,1202\n61,1,0,20.8,18300,16425,1044\n61,1,0,39.7,18300,16425,614\n61,1,0,4.3,18300,16425,1880\n61,1,0,2.5,18300,16425,1788\n62,2,60,0.0,8080,18485,1502\n62,2,77,0.0,9115,19800,2022\n62,1,0,0.0,13825,18520,49\n62,2,200,0.0,10610,13730,473\n62,2,334,0.0,8185,18125,1903\n62,1,51,30.5,8745,19225,581\n62,2,281,0.0,9640,18585,1534\n62,1,54,0.0,8110,18560,1056\n62,2,198,0.0,8855,19950,1774\n62,1,51,0.0,7745,19310,1297\n62,1,245,0.0,11910,17805,603\n62,2,133,0.0,8255,18020,2157\n62,1,156,0.0,7755,19270,919\n62,1,243,0.0,8745,18855,1066\n62,2,224,0.0,10090,17285,2308\n62,1,244,24.6,10745,13295,1192\n62,2,324,0.0,8515,19385,1455\n62,1,155,0.0,8185,4685,2306\n62,1,244,0.0,10770,13725,1659\n62,2,198,14.8,8790,19880,1455\n62,2,325,0.0,8005,18860,1026\n62,2,336,0.0,10415,17300,951\n62,2,270,0.0,8635,18290,1592\n63,1,1,259.2,5630,13150,535\n63,1,1,0.0,17830,15860,1240\n63,1,1,259.4,5630,13150,384\n63,1,1,259.2,5630,13150,1202\n63,1,0,0.0,4490,15695,1521\n63,1,1,269.0,5590,13220,1385\n63,1,1,0.0,17830,15860,1898\n63,1,1,0.0,17830,15860,1476\n63,1,1,259.4,5630,13150,73\n63,1,1,0.0,17830,15860,304\n63,1,1,259.2,5630,13150,1273\n63,1,1,0.0,17830,15860,1686\n63,1,1,0.0,17830,15860,753\n63,1,1,0.0,17830,15860,110\n63,1,2,0.1,2220,16985,1048\n63,1,1,259.4,5630,13150,1476\n63,1,1,0.0,17830,15860,753\n63,1,1,259.4,5630,13150,302\n63,1,1,0.0,17830,15860,228\n63,1,1,0.0,17830,15860,1581\n63,1,1,0.0,17830,15860,228\n63,1,1,0.0,17830,15860,1732\n63,1,1,0.0,17830,15860,1240\n63,1,1,259.4,5630,13150,372\n63,1,0,0.0,4490,15695,1732\n63,1,1,0.0,17830,15860,1581\n63,1,1,0.0,17830,15860,1970\n63,1,1,259.4,5630,13150,614\n63,1,2,0.0,2220,16985,177\n63,1,1,0.0,17830,15860,228\n63,1,1,259.2,5630,13150,579\n63,1,1,259.2,5630,13150,1087\n64,1,190,4.4,11945,1905,2103\n64,1,195,0.0,13120,3370,2103\n64,1,190,0.0,11620,1055,2103\n64,1,190,12.8,13345,3590,2103\n64,1,57,0.0,12815,3080,2103\n64,1,0,0.0,18465,7525,2103\n65,1,11,81.0,19710,5985,1072\n65,1,4,345.0,19445,5580,201\n65,1,0,65.0,19895,6455,201\n65,1,7,524.0,19455,6175,2189\n65,1,4,22.0,19770,6370,1490\n65,1,3,21.0,19465,6180,1119\n65,1,2,423.0,19440,6185,1376\n65,1,12,564.0,19545,6235,516\n65,1,16,2.0,19530,6215,2040\n65,1,2,249.0,19625,6055,1330\n65,1,7,507.0,19365,6130,2189\n65,1,1,804.0,19535,6270,2040\n65,1,10,833.0,19810,7020,2306\n65,1,1,642.0,19625,6200,1773\n65,1,15,632.0,19540,6280,1499\n65,1,2,257.0,19585,6020,1330\n65,1,1,606.0,19640,6215,1773\n65,1,11,21.0,19635,6215,1490\n65,1,1,582.0,19655,6235,1330\n65,1,11,40.0,19660,6210,1490\n65,1,3,354.0,19570,6210,2194\n65,1,12,571.0,19560,6235,1732\n65,1,11,327.0,19875,6455,2189\n65,1,12,773.0,19515,5800,1299\n65,1,15,146.0,16680,3420,207\n65,1,4,217.0,19445,6085,1887\n65,1,1,636.0,19635,6215,2108\n65,1,2,29.0,19495,6300,1603\n65,1,11,263.0,19655,6140,1773\n65,1,3,201.0,19450,6095,1887\n65,1,4,277.0,19615,6065,1330\n65,1,2,451.0,19305,6350,1953\n65,1,3,64.0,19655,6210,1490\n65,1,11,313.0,19650,6240,1816\n65,1,4,413.0,19575,5950,1271\n65,1,2,103.0,19635,6225,1773\n65,1,4,323.0,19430,5660,1959\n65,1,1,1434.0,19530,6255,311\n65,1,11,73.0,19710,5990,1072\n65,1,7,35.0,19300,6350,1887\n65,1,12,567.0,19540,6240,1732\n65,1,6,46.0,19560,6260,1732\n65,1,0,176.0,19530,6265,532\n65,1,7,0.0,19580,6215,858\n65,1,11,106.0,19675,5930,1330\n65,1,4,223.0,19475,6175,2030\n65,1,3,19.0,19485,6185,2040\n65,1,11,22.0,19635,6215,2189\n65,1,10,59.0,19540,6240,1732\n65,1,4,66.0,19980,6485,1959\n65,1,12,565.0,19545,6235,516\n65,1,2,475.0,19475,6230,300\n65,1,10,85.0,19310,6345,582\n65,1,2,129.0,19665,6205,2040\n65,1,2,101.0,19635,6225,1773\n65,1,2,0.0,19605,6225,1385\n65,1,4,226.0,19490,6185,474\n65,1,15,125.0,18285,4145,2189\n65,1,8,29.0,19645,6150,870\n65,1,3,0.0,19635,6220,1399\n65,1,3,260.0,19365,6145,1490\n65,1,9,610.0,19625,6055,850\n65,1,10,244.0,19620,7265,1330\n65,1,5,89.0,19290,7880,606\n65,1,7,30.0,19300,6350,893\n65,1,3,265.0,19360,6100,1490\n65,1,8,0.0,19595,6230,1732\n65,1,2,283.0,19660,6080,674\n65,1,2,282.0,19655,6075,466\n65,1,4,335.0,19420,5610,1959\n65,1,5,11.0,19800,6745,538\n65,1,5,181.0,19495,7425,674\n65,1,1,770.0,19550,6275,2040\n65,1,11,100.0,19655,5970,207\n65,1,2,151.0,19645,6225,291\n65,1,11,31.0,19655,6210,1490\n65,1,12,570.0,19560,6235,1732\n65,1,16,226.0,19550,6270,1330\n65,1,1,608.0,19645,6215,2189\n65,1,0,29.0,19755,6345,1773\n65,1,2,130.0,19665,6205,2040\n65,1,2,114.0,19635,6215,2189\n65,1,2,115.0,19640,6215,2189\n65,1,4,331.0,19415,5605,1959\n65,1,1,676.0,19640,6240,1330\n65,1,2,247.0,19620,6055,1330\n65,1,4,288.0,19520,5750,360\n65,1,7,23.0,19305,6350,2040\n65,1,10,278.0,19290,7875,454\n65,1,12,572.0,19560,6235,1732\n65,1,2,3.0,19645,6210,1773\n65,1,16,478.0,19630,6230,1773\n65,1,2,107.0,19640,6225,1376\n65,1,2,11.0,19565,6215,2194\n65,1,2,32.0,19540,6300,1091\n65,1,15,677.0,20000,6285,1299\n65,1,4,334.0,19420,5610,1959\n65,1,3,274.0,19365,6185,201\n65,1,11,53.0,19655,6080,1330\n65,1,3,279.0,19415,6185,9\n65,1,15,27.0,13635,2400,702\n65,1,2,117.0,19655,6210,870\n65,1,12,3.0,19335,6320,538\n65,1,1,577.0,19595,6230,2040\n65,1,3,275.0,19365,6185,2036\n65,1,6,1.0,19565,6260,1732\n65,1,17,0.0,19545,6230,1773\n65,1,2,123.0,19660,6210,1773\n65,1,9,0.0,19540,6270,1887\n65,1,6,8.0,19565,6255,1732\n65,1,5,0.0,19710,6680,1603\n65,1,0,44.0,19795,6395,682\n65,1,0,174.0,19535,6250,591\n65,1,11,76.0,19715,5985,1072\n65,1,3,173.0,19485,6180,1399\n65,1,1,624.0,19640,6210,2189\n65,1,1,618.0,19650,6215,870\n65,1,0,50.0,19805,6405,201\n65,1,1,592.0,19645,6235,702\n65,1,0,1.0,19590,6220,2189\n65,1,3,70.0,19655,6210,1490\n65,1,15,740.0,19555,6230,1732\n65,1,15,147.0,16685,3415,1470\n65,1,4,334.0,19420,5610,1959\n65,1,2,246.0,19620,6055,466\n65,1,11,451.0,19540,6235,1732\n65,1,1,618.0,19645,6210,870\n65,1,10,231.0,19750,7100,606\n65,1,1,598.0,19645,6235,1603\n65,1,2,442.0,19340,6350,2036\n65,1,0,0.0,19575,6215,313\n65,1,2,280.0,19650,6075,1330\n65,1,1,585.0,19645,6240,674\n65,1,11,154.0,19525,5800,313\n65,1,1,681.0,19590,6225,1773\n65,1,1,593.0,19645,6235,466\n65,1,2,144.0,19660,6205,870\n65,1,11,1.0,19605,6200,870\n65,1,10,235.0,19720,7150,1358\n65,1,4,388.0,19455,5725,2140\n65,1,2,25.0,19505,6340,466\n65,1,6,47.0,19560,6255,516\n65,1,12,819.0,19590,6220,1732\n65,1,4,13.0,19705,6310,739\n65,1,1,623.0,19640,6215,606\n65,1,10,799.0,19330,7630,850\n65,1,15,740.0,19555,6225,1732\n65,1,15,78.0,18260,4145,466\n65,1,12,713.0,19540,6235,1732\n65,1,1,767.0,19540,6275,1072\n65,1,4,327.0,19420,5610,1959\n65,1,12,570.0,19560,6235,1732\n65,1,5,161.0,19290,7820,2140\n65,1,2,18.0,19535,6300,466\n65,1,4,105.0,19605,6235,1952\n65,1,1,813.0,19540,6270,358\n65,1,3,209.0,19450,6060,2194\n65,1,15,0.0,13610,1710,1773\n65,1,10,313.0,18950,7765,1329\n65,1,15,152.0,16665,3400,1323\n65,2,159,3.0,18015,3055,892\n65,1,16,96.0,16175,3475,1773\n65,1,5,80.0,19285,7855,466\n65,1,0,709.0,19540,6275,2033\n65,1,3,48.0,19465,6175,2189\n65,1,3,159.0,19610,6230,300\n65,1,0,449.0,19535,6275,2033\n65,1,15,638.0,19525,6295,2033\n65,1,15,16.0,13600,1730,674\n65,1,1,596.0,19645,6235,702\n65,1,3,207.0,19450,6065,538\n65,1,3,327.0,19335,6350,2036\n65,1,16,805.0,19540,6240,1732\n65,1,6,269.0,19535,6245,850\n65,2,159,0.0,18015,3055,1732\n65,1,2,20.0,19525,6305,2189\n65,1,1,809.0,19545,6275,1072\n65,1,2,453.0,19305,6350,2030\n65,1,1,615.0,19630,6215,1376\n65,1,2,128.0,19665,6205,2040\n65,1,3,26.0,19465,6175,674\n65,2,159,1.0,18015,3055,690\n65,1,2,9.0,19600,6240,1952\n65,1,10,803.0,19330,7535,1499\n65,1,1,679.0,19620,6235,201\n65,1,3,193.0,19445,6125,466\n65,1,2,126.0,19665,6205,2040\n65,1,4,276.0,19615,6065,1330\n65,1,15,4.0,13605,1710,2189\n65,1,3,334.0,19355,6290,1773\n65,2,159,2.0,18015,3055,690\n65,1,3,269.0,19365,6115,90\n65,1,10,0.0,19585,6215,466\n65,1,6,3.0,19565,6260,1732\n65,1,15,187.0,16680,3410,1145\n65,1,10,816.0,19525,7380,850\n65,1,7,1.0,19605,6225,201\n65,1,15,7.0,13605,1715,466\n65,1,6,2.0,19565,6260,1732\n65,1,11,93.0,19660,5980,676\n65,1,2,280.0,19650,6075,674\n65,1,2,454.0,19305,6350,1953\n65,1,1,595.0,19645,6235,702\n65,1,1,0.0,19550,6225,1499\n65,1,2,270.0,19675,6010,1406\n65,1,3,49.0,19460,6175,674\n65,1,0,331.0,19420,6245,2138\n65,1,16,0.0,19595,6225,1773\n65,1,0,322.0,19625,6230,858\n65,1,3,310.0,19300,6345,1490\n65,1,5,187.0,19520,7385,1764\n65,1,12,0.0,19310,6345,2040\n65,1,5,112.0,18995,7795,965\n65,1,0,694.0,19535,6245,850\n65,1,10,65.0,19310,6345,1711\n65,1,12,737.0,19655,6005,1732\n65,1,2,103.0,19635,6225,1773\n65,1,1,630.0,19635,6215,674\n65,1,2,35.0,19555,6215,516\n65,1,1,634.0,19635,6215,1773\n65,1,2,245.0,19620,6050,538\n65,1,12,780.0,19535,5790,313\n65,1,10,107.0,19310,6345,582\n65,1,3,6.0,19640,6230,291\n65,1,0,77.0,19780,6375,2040\n65,1,3,67.0,19655,6210,1490\n65,1,16,235.0,19545,6270,905\n65,1,4,0.0,19615,6240,466\n65,1,2,380.0,19435,6060,360\n65,1,0,112.0,19650,6235,305\n65,1,1,590.0,19645,6235,702\n65,1,16,486.0,19590,6220,1773\n65,1,6,9.0,19565,6255,1732\n65,1,2,110.0,19640,6225,2189\n65,1,2,450.0,19305,6350,1711\n65,1,6,272.0,19535,6245,850\n65,1,8,19.0,19660,6095,1299\n65,1,0,99.0,19650,6235,544\n65,1,5,9.0,19775,6730,1732\n65,1,4,333.0,19420,5615,1959\n65,1,16,486.0,19590,6220,1773\n65,1,6,0.0,19565,6260,516\n65,1,3,241.0,19470,6165,2036\n65,1,10,325.0,19205,7920,538\n65,1,11,159.0,19550,5760,2036\n65,1,10,198.0,19790,6725,1330\n65,1,15,188.0,16680,3410,1323\n65,1,1,611.0,19645,6215,606\n65,1,3,294.0,19350,6265,1172\n65,1,6,268.0,19540,6245,850\n65,1,2,269.0,19680,6005,1330\n65,1,11,0.0,19605,6200,870\n65,1,15,109.0,18290,4200,360\n65,1,10,313.0,18950,7765,1329\n66,1,1,17.7,9365,7855,761\n66,1,1,20.7,9365,7890,1603\n66,1,1,0.0,9375,7850,2030\n66,1,1,34.7,9355,7870,682\n66,1,1,35.7,9375,7850,1816\n66,1,1,24.7,9375,7850,761\n66,1,1,30.1,9375,7850,648\n66,1,1,33.5,9385,7840,358\n66,1,0,0.0,9375,7850,1783\n66,1,1,20.7,9375,7850,1829\n67,1,0,60.0,6425,2845,1802\n67,1,0,220.0,7315,2325,515\n67,1,0,182.0,7315,2325,107\n67,1,0,168.0,7025,2595,69\n67,1,0,153.0,7025,2595,207\n67,1,0,0.0,6425,2845,1829\n67,1,0,198.0,7315,2325,1385\n67,1,0,194.0,7315,2325,1898\n67,1,0,194.0,7315,2325,1401\n67,1,0,187.0,7315,2325,1521\n67,1,0,11.0,6425,2845,1552\n67,1,0,199.0,7315,2325,1401\n67,1,0,187.0,7315,2325,1385\n67,1,0,170.0,7025,2595,1943\n67,1,0,193.0,7315,2325,1552\n67,1,0,184.0,7315,2325,1890\n67,1,0,186.0,7315,2325,1469\n67,1,0,155.0,7025,2595,1657\n67,1,0,144.0,7025,2595,73\n67,1,0,135.0,7025,2595,304\n67,1,0,57.0,6425,2845,826\n67,1,0,1.0,6425,2845,507\n68,1,0,0.0,11030,5490,875\n68,1,63,141.5,11185,5620,551\n68,1,64,17.2,10925,5685,2198\n68,1,63,70.7,11185,5435,431\n68,1,63,5.1,11055,5500,1742\n68,1,93,0.0,4360,6765,1352\n68,1,65,0.0,8620,4070,1906\n68,1,64,0.0,11085,5645,919\n68,1,64,8.5,11060,5670,2152\n68,1,63,5.8,11025,5520,1648\n68,1,63,154.6,11585,5510,621\n68,1,63,0.0,11005,5510,1596\n68,1,63,59.7,11155,5510,167\n68,1,64,16.7,10940,5680,1536\n68,1,63,3.5,11035,5495,1426\n68,1,63,162.4,11675,5400,1596\n68,1,63,4.1,11045,5500,2088\n69,1,94,5.2,12965,1425,1210\n69,1,94,0.0,12965,1440,2120\n69,1,94,26.3,12980,1445,530\n69,1,0,0.0,10670,3950,604\n69,1,94,5.2,12965,1425,1331\n70,1,0,104.5,940,8325,1452\n70,1,0,199.0,1205,8540,64\n70,1,1,0.0,1275,8130,68\n70,1,1,26.6,1155,8085,1830\n70,1,0,0.0,1280,8040,441\n70,1,0,297.4,1610,8570,1407\n70,1,0,214.2,1240,8525,2083\n71,3,2,674.0,12170,5765,892\n71,1,229,0.0,8295,12685,2306\n71,1,146,0.0,9260,13610,650\n71,2,22,0.0,18625,15610,551\n71,2,25,0.0,17045,13235,600\n71,1,168,0.0,9270,13610,2050\n71,1,146,390.1,9495,14425,334\n71,1,160,0.0,9265,13610,1732\n71,1,133,2.7,9260,13615,1957\n71,1,169,244.8,9270,13610,207\n71,2,65,0.0,12385,10430,1698\n71,3,7,0.0,11645,6065,535\n71,3,2,651.9,12170,5765,69\n71,3,2,686.4,12170,5765,579\n71,3,8,90.6,11645,6065,1732\n71,2,3,0.0,15505,11505,1648\n71,2,3,0.7,15500,11480,1648\n71,1,169,0.0,11460,17715,1383\n71,3,2,678.9,12170,5765,2262\n71,1,178,0.0,9265,13610,1222\n71,1,134,0.0,9255,13610,1459\n71,1,87,0.0,9265,13610,1385\n71,3,2,702.3,12170,5765,31\n71,3,8,95.3,11645,6065,1581\n71,1,0,0.0,9255,13610,690\n71,1,224,0.0,9260,13610,1383\n71,3,2,698.9,12170,5765,1240\n71,3,8,29.2,12210,5730,2118\n71,3,8,67.7,12210,5730,1469\n71,2,141,0.0,11465,9270,919\n71,1,140,0.0,9260,13615,422\n71,3,2,644.5,12170,5765,1732\n71,3,2,711.4,12170,5765,164\n71,1,130,0.0,9510,13785,551\n71,3,8,65.5,12210,5730,221\n71,1,123,132.7,9270,13610,875\n71,2,2,0.0,15165,12590,919\n71,1,119,0.0,9260,13610,875\n71,3,8,0.0,12210,5730,1788\n71,1,106,0.0,9260,13615,875\n71,2,117,7.4,11955,9690,765\n71,1,92,0.0,9265,13610,1385\n71,3,2,652.9,12170,5765,1581\n71,1,127,0.0,9260,13610,2050\n71,1,124,0.0,9265,13610,834\n71,3,2,661.2,12170,5765,164\n71,1,133,0.0,9220,13695,551\n71,2,117,0.0,11820,9650,236\n71,1,123,0.0,9270,13610,1323\n71,1,184,0.0,9270,13610,1323\n71,1,78,0.0,9260,13610,1521\n71,3,8,22.2,12210,5730,2262\n71,3,2,673.8,12170,5765,1970\n71,3,8,39.9,12210,5730,760\n72,1,21,0.0,10150,13595,368\n72,1,0,0.0,16345,13990,403\n72,1,22,0.0,10150,13595,1323\n72,1,21,295.0,10150,13595,1499\n72,1,21,2.0,10150,13595,2158\n72,1,0,47.0,16420,12615,1686\n72,1,22,98.0,10150,13595,2200\n72,1,0,40.0,16145,12665,1686\n73,1,2,66.1,15005,3980,73\n73,1,0,74.9,19550,3220,372\n73,1,2,65.9,15005,3980,509\n73,1,3,215.6,14920,4185,1732\n73,1,2,66.1,15005,3980,1698\n73,1,2,458.6,18530,4680,1385\n73,1,2,65.9,15005,3980,509\n73,1,2,66.1,15005,3980,1189\n73,1,1,0.0,14955,4050,69\n73,1,3,224.4,14935,4105,36\n73,1,3,0.0,14935,4105,73\n73,1,0,86.3,19580,1370,2262\n73,1,1,440.4,18835,2010,824\n73,1,2,458.5,18530,4675,1086\n73,1,1,440.4,18835,2010,2059\n73,1,2,65.9,15005,3980,1732\n73,1,2,447.7,18615,11010,603\n73,1,0,74.9,19550,3220,899\n73,1,1,334.6,19100,1210,1898\n73,1,2,458.5,18530,4675,2262\n73,1,0,0.0,14915,3825,1150\n73,1,0,74.9,19550,3220,1894\n73,1,0,74.9,19550,3220,1589\n73,1,2,451.8,18615,11010,1589\n73,1,3,186.4,14915,4185,309\n73,1,3,112.2,14920,4185,384\n73,1,3,220.6,14920,4185,556\n73,1,0,0.0,14915,3825,556\n73,1,2,457.5,18615,11010,1466\n73,1,0,74.9,19550,3220,384\n73,1,2,0.0,14935,4105,1607\n73,1,1,0.0,14955,4050,556\n73,1,3,107.6,14920,4185,73\n73,1,2,458.5,18530,4675,1087\n73,1,2,458.5,18530,4675,1469\n74,1,85,16.0,2640,6560,1603\n74,1,86,4.0,3105,6105,291\n74,1,8,0.0,2335,6990,1172\n74,1,9,1.0,2250,6740,1657\n74,1,87,0.0,2635,6560,674\n74,1,21,437.0,2630,6560,709\n74,1,85,0.0,2640,6565,760\n74,1,85,28.0,2635,6555,228\n74,1,85,73.0,2645,6550,52\n74,1,87,404.0,2430,6885,958\n74,1,86,0.0,2660,6555,1829\n74,1,9,129.0,2270,7025,1739\n74,1,21,0.0,2630,6545,253\n74,1,22,47.0,2385,6715,1898\n74,1,23,0.0,2200,6770,1202\n74,1,22,0.0,2165,6780,1379\n74,1,87,443.0,2125,6855,2044\n74,1,22,6.0,2070,6995,579\n74,1,9,0.0,2205,7105,73\n74,1,10,496.0,2190,6875,2262\n74,1,23,8.0,2535,6620,507\n74,1,23,418.0,2455,6710,1902\n74,1,10,451.0,2075,6930,1451\n74,1,10,0.0,2230,6780,1933\n74,1,0,0.0,2750,6465,1454\n74,1,21,23.0,2620,6570,164\n74,1,85,14.0,2630,6560,856\n74,1,8,63.0,2635,6560,1732\n75,1,6,73.0,13675,19585,606\n75,1,0,328.0,13900,14620,1816\n75,1,0,111.0,11405,15905,466\n75,1,3,120.0,10790,18665,870\n75,1,3,59.0,11095,18985,858\n75,1,3,0.0,11105,18950,538\n75,2,153,32.0,11835,15620,2205\n75,1,3,126.0,10800,18665,870\n75,1,1,5.0,11475,18360,682\n75,1,6,246.0,12285,19005,1330\n75,2,153,22.0,11835,15620,1376\n75,1,1,47.0,11560,18115,1953\n75,1,0,0.0,9270,17280,360\n75,1,0,282.0,13195,13155,1603\n75,1,0,354.0,14070,14605,1023\n75,1,0,78.0,10790,15960,606\n75,1,0,78.0,10790,15955,606\n75,1,1,61.0,11580,18060,1816\n75,1,0,323.0,13925,14615,858\n75,1,0,319.0,13950,14605,856\n75,1,3,46.0,11065,19020,100\n75,1,3,54.0,11065,19020,870\n75,1,6,164.0,13620,18590,538\n75,1,0,317.0,13955,14605,1603\n75,2,153,0.0,11835,15620,1153\n75,1,0,244.0,12025,12545,461\n75,1,1,156.0,11340,18140,1887\n75,1,0,70.0,10805,15945,799\n75,2,153,1.0,11835,15620,1603\n75,1,1,13.0,11515,18365,2030\n75,1,1,115.0,12435,17020,73\n75,1,0,190.0,10995,12540,702\n75,1,1,27.0,11470,18190,798\n75,1,0,335.0,13930,14590,1816\n75,1,6,12.0,13620,19715,2189\n75,1,1,48.0,11560,18115,761\n75,1,0,226.0,12020,12575,1330\n75,1,3,264.0,10720,19495,1603\n75,1,3,224.0,11085,18965,1816\n75,1,0,276.0,13200,13170,291\n75,1,6,162.0,13570,18585,702\n75,1,0,361.0,13955,14575,2015\n75,1,3,47.0,11065,19020,100\n75,1,0,124.0,11430,15915,466\n75,1,0,3.0,9270,17275,360\n75,1,1,221.0,11095,18890,1816\n75,1,0,189.0,10995,12540,1764\n75,1,0,272.0,13145,13150,466\n75,1,0,315.0,13970,14590,760\n75,1,6,0.0,13700,19495,1490\n75,1,0,73.0,10800,15950,606\n75,1,0,296.0,13145,13155,798\n75,1,3,119.0,10795,18660,870\n75,1,0,269.0,13140,13125,466\n75,1,0,69.0,10810,15940,606\n75,1,6,7.0,13640,19635,606\n75,1,0,71.0,10800,15945,760\n75,1,0,67.0,10835,15945,1952\n75,1,0,291.0,13145,13155,538\n75,1,3,196.0,10845,18680,360\n75,1,0,40.0,10460,16095,291\n75,1,6,139.0,13660,19000,96\n75,1,0,316.0,13955,14605,799\n75,1,3,63.0,11065,19020,1581\n75,1,1,0.0,11480,18300,2030\n75,1,0,233.0,12015,12590,1959\n75,1,1,84.0,11640,17910,291\n75,1,6,194.0,14200,18720,466\n75,1,0,329.0,13900,14620,1330\n75,1,1,62.0,11585,18060,1953\n75,1,0,102.0,11390,15895,466\n75,1,0,105.0,11385,15905,474\n75,1,1,225.0,11105,18910,1145\n75,1,6,141.0,13645,18995,591\n75,1,3,286.0,11020,19920,1330\n75,1,6,191.0,14130,18745,1323\n76,1,280,0.0,410,17585,1040\n76,1,303,29.9,2760,15335,1143\n76,1,303,75.4,2760,15335,104\n76,1,303,0.0,2760,15335,677\n76,1,0,0.0,1725,16635,696\n76,1,292,0.0,2760,15335,987\n76,1,291,0.0,2760,15335,685\n76,1,303,120.9,2760,15335,1335\n76,1,303,51.1,2760,15335,613\n77,1,0,33.0,6905,8835,573\n77,1,3,0.0,6945,8770,1065\n77,1,0,0.0,6905,8780,768\n77,1,0,35.0,6905,8785,1443\n77,1,0,0.0,6905,8780,1955\n78,1,238,0.0,12460,7345,1961\n78,1,238,5.1,12535,7375,1630\n78,1,217,0.0,11140,9760,1798\n78,2,166,0.0,12390,3690,2248\n78,1,306,0.0,12025,7145,204\n78,1,0,0.0,14055,3850,2294\n78,1,238,49.6,12460,7345,1630\n78,1,238,46.2,12565,7390,1800\n79,1,219,0.0,1365,16745,1439\n79,1,128,0.0,250,16970,2080\n79,1,128,9.0,255,16975,1147\n79,1,0,0.0,1360,16740,1549\n79,1,217,0.0,1345,16730,499\n79,1,128,199.0,1340,16745,407\n79,1,219,371.0,1480,16640,1841\n79,1,220,1.0,1375,16750,639\n79,1,0,394.0,240,16975,288\n79,1,220,0.0,1380,16750,2115\n80,1,141,0.0,6815,3965,121\n80,1,95,0.0,6815,3975,1088\n80,1,21,0.0,6815,3745,132\n80,2,29,206.2,15,4415,1506\n80,1,0,0.0,6710,3565,2050\n80,2,29,0.0,905,8965,1308\n81,1,13,0.0,11025,11200,2056\n81,1,77,60.8,10520,11690,319\n81,1,6,0.0,11275,11065,204\n81,1,77,0.0,11180,11490,1727\n81,1,105,219.6,11060,11400,343\n81,1,0,97.2,10845,11185,641\n81,1,105,0.0,11070,11685,227\n81,1,0,0.0,11050,11510,343\n82,1,0,0.0,2195,19415,685\n82,1,0,133.0,1150,17350,1055\n82,1,0,196.0,1945,19690,1982\n82,1,0,9.0,2525,19140,929\n82,1,0,131.0,1175,17345,1826\n82,1,0,88.0,2575,18975,1936\n82,1,0,47.0,1980,19510,1881\n82,1,0,132.0,1165,17360,2065\n83,2,256,29.0,1535,19960,1896\n83,2,170,103.0,1550,19890,1805\n83,1,131,0.0,13785,10905,1727\n83,2,170,99.0,1540,19910,1805\n83,1,130,0.0,13780,10875,2065\n83,2,170,86.0,1545,19990,1630\n83,1,75,19.0,13815,10900,273\n83,1,242,0.0,16005,13665,2207\n83,1,75,20.0,13815,10900,1743\n83,2,170,126.0,1540,19995,1630\n83,4,326,0.0,6250,19420,2050\n83,2,163,98.0,2010,7865,1113\n83,2,256,0.0,1605,19990,2119\n83,2,170,10.0,1555,19985,1660\n83,2,170,93.0,1550,19990,1889\n83,2,256,29.0,1530,19960,1630\n83,2,170,2.0,1550,19990,400\n83,1,190,0.0,13180,11085,1113\n83,1,75,22.0,13815,10900,400\n83,1,121,0.0,13815,10900,1734\n83,1,0,0.0,15920,13550,250\n83,2,175,28.0,1120,7505,1973\n83,2,170,210.0,1280,19970,1889\n83,1,75,29.0,13815,10900,2065\n83,2,175,328.0,1635,8080,2255\n83,2,163,57.0,2045,7650,137\n83,2,170,136.0,1540,19990,1630\n83,2,170,85.0,1550,19990,2058\n83,2,170,86.0,1545,19990,2058\n83,1,1,0.0,12590,11000,1984\n83,1,75,0.0,13815,10900,418\n83,2,175,0.0,1425,7935,1690\n83,2,256,38.0,1510,19910,1984\n83,2,175,304.0,1600,8070,566\n83,2,170,13.0,1565,19980,566\n83,1,169,0.0,13760,10915,1549\n83,2,170,86.0,1545,19990,1743\n83,2,170,98.0,1515,19925,1630\n83,2,163,0.0,1620,8105,2165\n83,1,128,0.0,13815,10900,2214\n83,3,172,0.0,11255,14115,629\n83,1,243,0.0,13780,10930,867\n83,2,256,4.0,1620,19955,1039\n83,2,170,3.0,1560,19980,178\n83,2,170,101.0,1540,19850,602\n83,1,67,0.0,13815,10900,867\n83,2,170,0.0,1550,19995,1805\n83,2,175,303.0,1600,8070,566\n83,2,256,39.0,1525,19945,1630\n83,2,170,133.0,1530,19960,1660\n83,1,242,0.0,16005,13665,2253\n83,2,170,85.0,1540,19990,1630\n83,2,170,87.0,1540,19990,599\n83,1,75,26.0,13815,10900,529\n83,2,170,123.0,1525,19975,1984\n84,1,0,11.0,1985,10540,2259\n84,1,0,180.0,1985,10545,1318\n84,1,0,146.0,1980,10540,788\n84,1,0,107.0,1985,10540,1949\n84,1,1,0.0,11305,18415,2252\n84,1,0,144.0,1980,10540,1571\n84,1,0,149.0,1980,10545,2159\n84,1,0,108.0,1980,10540,1347\n84,1,0,227.0,1985,10540,529\n84,1,0,159.0,1985,10540,440\n84,1,0,3.0,1985,10540,1990\n84,1,0,0.0,1985,10540,1990\n84,1,0,17.0,1985,10540,1674\n84,1,0,206.0,1980,10540,961\n84,1,0,146.0,1985,10540,1676\n84,1,0,41.0,1985,10540,1841\n85,1,14,0.0,1175,2060,658\n85,1,38,0.0,1175,2060,272\n85,1,108,10.0,1175,2060,1206\n85,1,130,0.0,1175,2060,957\n85,1,227,0.0,17725,16015,365\n85,1,0,0.0,1175,2060,173\n85,1,127,0.0,1175,2060,920\n85,1,80,0.0,6735,4035,1107\n85,1,108,0.0,1175,2060,1627\n86,1,126,0.0,7595,14860,867\n86,1,339,0.0,10430,14650,1088\n86,1,153,0.0,10325,14525,334\n86,1,233,13.0,10195,14100,1734\n86,1,139,0.0,10340,14495,1088\n86,1,153,3.5,10405,14560,1060\n86,1,0,0.0,10445,14650,1088\n86,1,164,2.6,19825,9880,1420\n86,1,81,0.0,10445,14660,1088\n86,1,274,0.0,10205,14465,717\n86,1,152,5.9,10395,14715,2100\n86,1,158,218.6,10140,14600,629\n86,1,226,0.0,10565,14225,1742\n86,1,164,0.0,19820,9875,1088\n86,1,249,0.0,7540,14855,867\n86,1,332,0.0,7615,13610,1984\n86,1,171,1.2,10160,13780,1218\n86,1,144,0.0,10320,14530,537\n86,1,290,0.0,13775,11955,2131\n86,1,63,0.0,10415,14650,2050\n86,1,152,8.8,10420,14700,2100\n86,1,90,0.0,10425,14655,2050\n86,1,227,0.0,19840,9885,1088\n86,1,171,0.6,10155,13775,1218\n86,1,136,0.0,10075,13610,2235\n86,1,178,0.0,10220,13670,1088\n86,1,262,0.4,19945,10135,867\n86,1,323,0.0,11380,16170,1088\n86,1,186,0.0,10235,14415,1060\n86,1,63,319.0,10415,14650,2050\n86,1,152,0.0,10140,14615,504\n86,1,158,0.0,7535,14845,125\n86,1,285,0.0,10450,14655,132\n86,1,282,0.0,10120,13675,1426\n86,1,171,0.0,10155,13785,1218\n86,1,293,0.0,7585,14860,1743\n86,1,191,0.0,10070,13590,1130\n86,1,213,0.0,14220,6310,439\n86,1,171,4.1,10150,13765,334\n86,1,182,0.0,10205,14455,144\n86,1,83,0.0,10420,14655,1088\n86,1,159,0.0,10655,14520,1088\n86,1,289,0.0,10130,13710,263\n86,1,289,13.4,10255,13760,2081\n86,1,212,0.0,3270,18780,1063\n86,1,262,0.0,19945,10135,867\n86,1,152,9.9,10425,14705,1596\n86,1,233,0.0,10045,13440,188\n86,1,214,0.0,7585,14850,132\n86,1,212,1.2,3250,18795,1951\n86,1,228,0.0,7585,14870,1464\n86,1,121,0.0,10070,13615,867\n86,1,262,0.1,19945,10135,867\n87,1,81,141.2,7410,6530,1700\n87,2,302,0.0,9785,4300,132\n87,1,81,7.2,8530,7360,966\n87,1,81,0.0,8560,7370,966\n87,1,19,7.1,11195,1720,1700\n87,1,81,137.0,7430,6525,663\n87,1,55,28.9,11220,3710,563\n87,1,123,0.0,5205,9405,29\n87,1,123,20.3,5620,10315,688\n87,1,55,0.0,10830,3830,724\n87,1,75,0.0,10985,1380,1506\n87,1,123,30.5,5945,10060,455\n87,1,55,22.2,11235,3765,1984\n87,1,19,14.9,10925,1940,1035\n87,1,123,35.6,6170,9890,688\n87,1,19,0.0,11000,1745,1488\n87,1,0,0.0,10945,1755,2050\n87,1,123,83.8,5785,10135,132\n87,1,286,0.0,9815,1640,2065\n88,1,0,380.0,4085,12805,602\n88,1,1,450.0,4105,12825,1039\n88,1,1,420.0,4095,12785,440\n88,1,0,0.0,6915,9165,602\n88,1,1,60.0,4095,12795,1974\n88,1,1,0.0,4105,12790,112\n89,1,5,93.0,7645,19595,400\n89,1,5,0.0,7665,19570,831\n89,1,0,0.0,7655,19590,1303\n89,1,234,0.0,7695,19535,1187\n89,1,230,0.0,7695,19535,831\n89,1,225,0.0,7695,19535,1002\n89,1,3,0.0,7665,19570,1491\n89,1,5,89.0,7670,19570,1150\n89,1,0,22.0,7655,19590,2259\n89,1,4,0.0,7645,19595,1491\n90,1,0,45.0,3245,18235,2065\n90,1,0,8.0,3395,18230,1840\n90,1,2,40.0,3225,18220,1413\n90,1,2,24.0,3265,18185,2185\n90,1,2,0.0,3235,18230,788\n90,1,0,10.0,3330,18205,1743\n90,1,0,101.0,3435,18075,112\n90,1,0,35.0,3300,18220,2160\n90,1,0,0.0,3295,18205,208\n90,1,0,21.0,3270,18220,1709\n90,1,2,22.0,3270,18185,1789\n90,1,0,34.0,3365,18190,896\n90,1,0,55.0,3500,18205,1265\n90,1,0,43.0,3255,18235,2065\n90,1,0,45.0,3400,18180,639\n91,1,0,66.0,14900,7425,1518\n91,1,0,41.0,14875,7495,1411\n91,1,0,90.0,14890,7440,1638\n91,1,0,541.0,15460,7855,1369\n91,1,0,0.0,15460,7860,2066\n92,2,36,68.0,5025,10935,365\n92,1,1,0.0,6575,13265,1518\n92,2,36,146.1,5025,10935,1549\n92,2,36,0.0,5025,10935,1676\n92,2,36,147.2,5025,10935,1110\n92,1,0,11.0,5035,10960,2095\n92,1,0,47.0,4820,10910,1125\n92,2,36,148.8,5025,10935,1190\n92,2,36,201.1,5025,10935,1789\n92,1,1,164.5,2245,7025,420\n92,2,36,75.9,5025,10935,1789\n92,2,36,97.4,5025,10935,2115\n92,1,1,4.0,6610,13285,1140\n92,2,36,11.5,5025,10935,1706\n92,1,0,0.0,5035,10960,2095\n93,1,126,0.0,19805,16715,997\n93,1,134,0.0,19670,16835,997\n93,1,92,0.0,4730,9255,782\n93,1,5,0.0,17725,13860,418\n93,1,202,0.0,17505,10350,234\n93,1,258,37.0,17330,8795,746\n93,1,134,28.0,19790,16270,1078\n93,1,250,0.0,7365,12335,198\n93,1,96,0.0,17940,13985,186\n93,1,4,25.0,8035,8555,273\n93,1,4,36.0,8045,8555,1984\n93,1,250,119.0,4540,8945,1974\n93,1,4,12.0,8255,8825,553\n93,1,138,0.0,19905,16620,1302\n93,1,4,41.0,8055,8535,1302\n93,1,250,120.0,4565,8865,1734\n93,1,258,39.0,17360,8780,739\n93,1,134,55.0,19725,16595,613\n93,1,223,0.0,19895,16750,1997\n93,1,105,0.0,18005,10655,5\n93,1,223,38.0,19940,16750,880\n93,1,258,0.0,17180,8850,2305\n93,1,64,0.0,17680,13565,1418\n93,1,126,9.0,19730,16705,273\n93,1,4,14.0,8260,8825,566\n93,1,130,0.0,15575,14015,1049\n93,1,258,20.0,17355,8800,643\n93,1,4,0.0,8220,8855,2292\n93,1,223,5.0,19830,16465,566\n93,1,134,7.0,19730,16280,273\n93,1,96,9.0,17780,13895,246\n93,1,223,34.0,19910,16540,2292\n93,1,230,0.0,19600,14450,2081\n93,1,0,0.0,4915,9195,284\n93,1,205,0.0,4815,9220,1360\n93,1,138,3.0,19895,16550,1024\n93,1,4,16.0,8245,8835,710\n93,1,165,0.0,18165,14655,1974\n93,1,4,18.0,8245,8815,2058\n93,1,134,13.0,19735,16590,2056\n93,1,126,35.0,19825,16745,1841\n93,1,46,0.0,17805,13460,1814\n94,1,0,0.0,8495,18045,1105\n94,1,0,10.0,8515,18085,1365\n94,1,0,5.0,8495,18045,1579\n94,1,0,80.0,9720,17635,397\n94,1,0,65.0,9725,17635,1052\n95,1,0,12.0,18745,7545,768\n95,1,0,44.0,12115,18830,742\n95,1,0,0.0,18745,7545,529\n95,1,0,11.0,18745,7545,2058\n95,1,0,11.0,18745,7545,2289\n95,1,0,32.0,12090,18820,293\n96,1,344,0.0,3140,13890,506\n96,1,41,0.0,3275,13680,2134\n96,1,350,0.0,3275,13685,1691\n96,1,0,0.0,2905,13645,719\n96,1,124,0.0,3295,13680,204\n96,1,18,0.0,3280,13665,250\n96,1,75,0.0,65,2080,1361\n96,1,106,0.0,3305,13675,2104\n96,2,138,0.0,5055,5115,2058\n96,1,110,0.0,3275,13670,440\n96,1,336,0.0,3280,13665,400\n96,1,109,0.0,2620,13435,326\n96,1,256,659.9,3275,13675,88\n96,1,256,0.0,3275,13660,633\n96,1,162,0.0,3275,13695,1912\n96,1,111,0.0,3270,13670,1691\n96,1,348,0.0,2685,13400,1840\n96,1,270,0.0,3280,13665,1187\n96,1,108,3.7,2655,13515,2119\n96,1,89,0.0,3280,13665,751\n96,1,93,0.0,3085,13730,519\n96,1,108,0.0,2780,13650,1112\n97,1,15,7.0,18935,18955,266\n97,1,167,87.0,18885,18680,1528\n97,1,182,0.0,18930,18725,844\n97,1,15,27.7,18710,19035,1035\n97,1,15,14.4,18925,18865,417\n97,1,15,32.4,18705,19020,631\n97,1,15,15.3,18875,18925,1700\n97,1,167,6.4,18910,18795,589\n97,1,119,55.8,3035,14170,320\n97,1,280,88.0,18850,18340,589\n97,1,155,0.0,18930,18720,132\n97,1,280,95.5,18785,18445,1617\n97,1,0,0.0,18910,18695,1620\n97,1,280,89.5,18830,18360,589\n97,1,119,0.0,2520,16700,2086\n97,1,280,5.9,18905,18710,1617\n97,1,15,13.5,18915,18870,1186\n97,1,0,96.4,18920,18740,1617\n97,1,0,55.7,18930,18715,844\n97,1,42,0.0,18905,18885,663\n97,1,0,104.0,18815,18755,494\n97,1,280,76.7,18840,18355,1617\n97,1,0,90.6,18885,18705,326\n97,1,15,10.9,18910,18965,1984\n97,1,15,0.0,18920,19025,542\n97,1,280,0.0,18905,18710,1617\n97,1,167,0.0,18960,18790,966\n97,1,15,95.6,18735,18875,1620\n97,1,15,19.7,18785,19050,1186\n97,1,15,184.0,18765,18885,1978\n97,1,15,92.2,18740,18895,647\n98,2,60,0.0,5595,15495,1931\n98,2,60,577.0,5695,15525,1489\n98,2,60,3.0,5595,15510,1239\n98,2,60,1.0,5770,15605,1957\n98,1,0,0.0,8965,17415,1328\n98,2,60,461.0,5595,15510,1239\n98,2,60,497.7,5640,15475,1088\n98,2,60,589.0,5680,15515,1489\n98,2,60,562.0,5765,15610,2113\n98,2,60,0.0,5595,15495,1239\n98,2,60,552.0,5765,15580,434\n98,2,60,541.0,5765,15610,2113\n98,2,60,542.0,5765,15610,2113\n99,1,3,93.9,17965,8950,1641\n99,1,3,0.0,17550,8170,433\n99,1,0,0.0,17985,9090,153\n99,1,1,0.0,17575,8230,881\n99,1,6,0.0,17605,8245,772\n99,1,0,482.1,17690,9085,1734\n100,1,1,8.0,8060,2775,494\n100,1,0,49.0,8515,2740,1187\n100,1,0,0.0,8190,2975,839\n100,1,1,14.0,8045,2705,254\n100,1,0,35.0,8475,2780,365\n100,1,1,42.0,8050,2760,1080\n100,1,1,0.0,8030,2770,1206\n100,1,1,7.0,8030,2770,1367\n100,1,0,85.0,8395,2800,1160\n100,1,1,36.0,8050,2755,1159\n100,1,0,44.0,8520,2750,465\n100,1,1,5.0,8030,2770,1896\n100,1,0,71.0,8450,2790,1129\n101,3,243,0.0,7820,12640,1359\n101,2,72,0.0,7520,12755,599\n101,1,0,0.0,13010,14550,1734\n101,3,243,8.0,7820,12640,1050\n101,2,107,0.0,7170,12815,1724\n101,1,16,0.0,12985,14415,1882\n101,3,243,39.0,7820,12640,1704\n102,1,0,200.0,14795,11240,1713\n102,2,211,5.0,17435,13000,262\n102,2,211,0.0,17480,13020,389\n102,2,211,273.0,19505,11760,492\n102,1,0,2.0,17005,13155,2282\n102,1,0,91.0,15445,14015,1149\n102,2,211,97.0,17480,13015,1486\n102,1,0,0.0,17005,13155,696\n102,2,211,260.0,19485,11745,2065\n102,1,0,44.0,19435,11740,1055\n102,1,0,138.0,15010,12460,2165\n102,1,0,35.0,19435,11740,782\n102,1,0,127.0,15445,14015,1702\n102,2,211,246.0,19475,11740,518\n103,1,215,14.0,14050,7245,1841\n103,1,215,80.0,17695,8535,192\n103,1,215,3.0,14575,7135,2292\n103,1,215,29.0,15655,7440,273\n103,1,215,0.0,14635,7150,1277\n103,1,215,45.0,15715,7510,1715\n103,1,0,0.0,590,17195,284\n104,7,228,0.0,1405,7905,14\n104,3,53,0.0,1595,7780,232\n104,1,116,0.0,5330,670,499\n104,1,78,0.0,5320,880,1094\n104,1,27,7.0,1090,8225,158\n104,7,227,610.0,1385,8835,1471\n104,1,131,0.0,2005,1720,822\n104,1,250,1.0,2805,1920,1918\n104,1,116,57.0,5325,685,2115\n104,4,36,0.0,1405,8685,921\n104,7,227,0.0,1400,7905,256\n104,2,22,0.0,1460,8390,921\n104,7,230,14.0,1400,7895,256\n104,1,0,0.0,5055,620,1504\n104,3,52,0.0,1290,8910,2049\n104,7,230,14.0,1400,7900,261\n104,1,117,0.0,5415,1015,1395\n104,7,228,46.0,1370,8010,2056\n104,1,27,0.0,1260,8265,921\n104,3,52,553.7,1380,8005,2056\n104,7,226,0.0,1335,7930,768\n104,1,131,73.0,795,8450,1179\n104,5,145,0.0,1085,8300,921\n104,1,27,3.0,1260,8265,921\n104,6,157,0.0,615,9130,2020\n104,7,228,472.0,1430,8290,2049\n104,1,6,0.0,2260,1795,1504\n104,7,230,0.0,1430,7845,1586\n104,1,250,0.0,2805,1915,1918\n104,7,229,0.0,1400,7905,14\n104,6,156,0.0,1355,8355,921\n104,1,6,49.0,1765,1685,1645\n104,1,290,0.0,2145,1765,675\n104,1,116,54.0,5345,665,178\n104,1,103,0.0,605,9090,2049\n104,4,36,19.5,1250,8870,2253\n104,1,116,37.0,5330,670,1113\n104,1,117,0.9,5415,1015,1389\n104,5,145,23.1,1200,8285,1212\n104,1,351,0.0,5180,625,14\n104,1,85,0.0,5095,570,1914\n105,1,224,0.0,18105,10,1706\n105,1,0,0.0,18445,885,2010\n105,1,24,0.0,18105,25,440\n105,1,45,0.0,18105,20,1355\n105,1,44,0.0,18100,20,449\n105,1,17,0.0,18105,30,658\n106,1,0,47.3,6130,1990,1157\n106,1,0,14.7,6790,3210,1596\n106,1,0,26.5,6415,3125,312\n106,1,0,0.0,6325,2490,714\n106,1,0,14.1,6785,3220,1596\n107,1,1,0.0,17405,8720,385\n107,1,0,0.0,13790,5805,955\n107,1,0,308.0,13775,5800,340\n107,1,0,201.0,13075,6995,373\n107,1,0,340.0,13800,5800,1389\n107,1,0,357.0,13775,5800,340\n107,1,0,309.0,13785,5810,718\n107,1,0,307.0,13780,5775,1179\n107,1,0,367.0,13800,5780,1661\n107,1,0,460.0,13790,5780,639\n107,1,0,820.9,14055,6595,1539\n107,1,1,10.0,17400,9955,1382\n107,1,0,591.0,14150,6075,2003\n108,1,45,884.0,10755,5015,1503\n108,1,7,0.0,10485,4770,1652\n108,1,78,247.0,10910,4970,1324\n108,1,47,0.0,10725,5010,1090\n108,1,78,0.0,10585,5095,853\n108,1,8,299.0,10820,5035,433\n108,1,76,224.0,16370,4845,1651\n108,1,45,0.0,10735,5035,1535\n108,2,108,0.0,16395,4780,44\n108,1,8,0.0,10295,5220,887\n108,1,6,0.0,10435,5160,385\n108,1,8,1019.0,10825,5040,685\n108,1,76,0.0,16285,4650,1046\n108,1,3,0.0,10820,5030,2169\n108,1,0,0.0,10775,5005,1617\n108,1,7,6.9,10435,4720,2075\n108,1,7,13.4,10355,4670,887\n108,1,45,977.0,10715,4970,940\n109,1,0,0.0,18915,4100,859\n109,1,3,9.0,18905,5475,1113\n109,1,5,0.0,12690,6250,1873\n109,1,1,0.0,19475,2970,2294\n109,1,3,2.0,18915,5440,1113\n109,1,3,0.0,18910,5445,175\n110,1,21,0.0,2825,11240,658\n110,1,267,45.4,2715,12255,1734\n110,1,43,0.0,2835,11265,1013\n110,1,6,348.6,2835,11240,1081\n110,1,174,0.0,2855,11280,132\n110,1,204,0.0,2830,11240,658\n110,1,9,0.0,2790,11345,663\n110,1,15,0.0,2860,11270,663\n110,1,220,0.0,2960,11655,1687\n110,1,208,3.8,2920,11270,589\n110,1,130,11.8,2635,12085,174\n110,1,56,0.0,2845,11205,658\n110,1,28,648.6,2845,11270,1013\n110,1,267,0.9,2640,12090,966\n110,1,221,0.0,19530,1635,29\n110,1,247,0.0,3020,11630,2058\n110,1,241,50.3,12535,10915,966\n110,1,85,2.6,2845,11265,1840\n110,1,51,0.0,2820,11250,1013\n110,1,207,0.0,2405,11405,589\n110,1,208,5.9,2955,11220,589\n110,1,130,1.9,2540,12190,1805\n110,1,275,0.0,2860,11125,1308\n110,1,44,0.0,2785,11265,1009\n110,1,6,0.0,2995,11110,542\n110,1,232,19.7,2405,11395,1700\n110,1,92,0.0,2795,11240,2134\n110,1,96,0.0,9955,7300,2253\n110,1,220,1.4,2960,11650,1978\n110,1,208,5.0,2945,11230,1700\n110,1,62,0.0,2925,11630,1687\n110,1,268,0.0,19505,1650,787\n110,1,208,4.4,2930,11255,1742\n110,1,267,28.8,2755,12140,417\n110,1,221,0.9,19535,1635,29\n110,1,35,0.0,2815,11260,213\n110,1,267,0.0,2620,12090,417\n110,1,23,0.0,2835,11250,768\n110,1,130,11.4,2625,12085,1734\n110,1,241,83.9,12610,11005,1363\n110,1,207,2.6,2405,11395,1700\n110,1,267,60.1,2750,12170,1734\n110,1,207,18.7,1935,11555,1700\n110,1,241,45.9,12550,10925,966\n110,1,154,1.6,2890,11190,2165\n110,1,241,0.0,12595,10980,513\n110,1,230,0.0,2840,11270,41\n110,1,232,8.1,2480,11380,1700\n110,1,64,2.4,2480,11350,1700\n110,1,20,87.3,2830,11275,515\n110,1,135,0.0,2825,11245,2065\n110,1,232,1.7,2500,11330,1700\n110,1,221,1.9,19540,1640,29\n110,1,232,2.8,2545,11375,1957\n110,1,241,82.0,12595,10985,1700\n110,1,0,0.0,2810,11210,1854\n110,1,20,0.0,2810,11265,658\n110,1,241,45.2,12565,10935,1267\n110,1,221,233.2,19465,1540,1191\n110,1,130,7.1,2565,12120,417\n110,1,267,65.6,2575,12135,410\n110,1,208,0.0,2880,11345,1060\n110,1,76,0.0,2825,11240,1113\n110,1,130,39.5,2550,12180,1035\n110,1,232,0.0,2535,11325,1700\n110,1,39,0.0,9400,7905,1035\n110,1,238,0.0,2950,11120,1854\n110,1,70,0.0,2640,11310,1734\n110,1,62,347.7,2770,11320,1088\n110,1,208,8.9,3055,11165,1734\n110,1,267,42.9,2725,12235,417\n110,1,239,0.0,2865,11225,1734\n110,1,122,0.0,3015,11540,1113\n110,1,239,716.4,2765,11310,1088\n110,1,232,10.4,2460,11395,1700\n110,1,108,0.0,2885,11175,589\n110,1,208,6.9,2965,11215,589\n110,1,267,32.4,2755,12160,966\n110,1,85,0.0,2835,11260,1088\n110,1,246,0.0,2840,11345,29\n110,1,130,36.1,2570,12140,2253\n110,1,98,0.0,2845,11260,658\n110,1,230,2.2,2840,11265,696\n110,1,154,0.0,2870,11165,1740\n110,1,221,3.2,19510,1635,787\n110,1,223,0.0,2835,11305,2009\n110,1,34,0.0,2805,11240,663\n110,1,240,0.0,2920,11135,2050\n110,1,28,0.0,2835,11265,658\n110,1,208,2.8,2910,11295,1700\n110,1,64,0.0,2475,11355,455\n110,1,207,18.1,1960,11550,1700\n110,1,208,3.1,2910,11285,589\n110,1,241,82.9,12595,11010,1308\n110,1,267,45.9,2705,12295,417\n110,1,39,1.2,9395,7915,663\n110,1,130,0.0,2580,12105,660\n111,1,3,34.0,13095,7410,768\n111,1,0,0.0,13095,7410,651\n111,1,2,159.4,13250,7290,1366\n111,1,0,510.5,13095,7410,768\n111,1,3,0.0,13095,7410,1740\n111,1,2,9.9,13095,7410,1520\n111,1,0,114.3,13095,7410,2230\n111,1,2,0.0,13095,7410,1419\n112,1,146,0.0,17425,18910,1840\n112,1,168,24.0,17445,18935,241\n112,1,168,129.0,17400,18950,400\n112,1,0,0.0,17445,18875,2056\n112,1,261,129.0,17405,18920,1320\n112,1,168,130.0,17400,18950,1113\n112,1,168,0.0,17415,18960,1748\n112,1,261,0.0,17405,18920,842\n112,1,147,0.0,18190,18200,2143\n112,1,146,3.0,17375,18995,2119\n112,1,168,22.0,17450,18940,112\n112,1,147,81.0,18390,18345,1389\n112,1,168,130.0,17395,18945,2318\n112,1,106,0.0,17395,18940,2058\n112,1,57,0.0,17465,18870,1088\n112,1,147,82.0,18385,18350,1389\n112,1,146,328.0,17445,18940,751\n112,1,107,50.0,17560,18905,2181\n112,1,45,0.0,17465,18925,1596\n112,1,146,315.0,17390,18940,400\n112,1,106,2.0,17420,18915,2119\n112,1,106,2.0,17465,18855,2119\n112,1,147,82.0,18395,18340,1179\n112,1,146,375.0,17410,18955,181\n112,1,168,16.0,17390,18940,1395\n112,1,168,2.0,17450,18965,1822\n112,1,107,0.0,17440,18845,2058\n112,1,154,0.0,17525,18870,2181\n113,1,0,75.0,2480,13455,2312\n113,1,0,0.0,2480,13455,2216\n113,1,0,85.0,2480,13455,1381\n113,1,0,74.0,2480,13455,1419\n113,1,0,82.0,2480,13455,961\n113,1,0,64.0,2480,13455,838\n113,1,0,70.0,2480,13455,961\n113,1,0,22.0,2480,13455,1955\n114,3,0,13.0,10450,19910,1043\n114,1,4,0.0,8590,9580,1088\n114,3,0,0.0,10460,19940,2159\n114,1,5,23.0,8590,9580,1088\n114,1,5,0.0,8590,9580,590\n114,2,14,0.0,8635,9440,1908\n114,2,13,0.0,8635,9425,768\n115,1,315,60.0,17065,16100,1302\n115,1,345,23.0,10595,11320,613\n115,1,227,4.0,19965,16580,1637\n115,1,295,59.0,14930,15790,1863\n115,1,217,78.0,10580,16775,526\n115,1,215,2.0,17690,16585,400\n115,1,232,0.0,17055,16110,1296\n115,1,191,33.0,18665,15955,2056\n115,1,338,58.0,18280,15870,2081\n115,1,280,166.0,18200,15875,1805\n115,1,47,0.0,16735,11760,17\n115,1,215,0.0,17690,16575,273\n115,1,235,75.0,19915,16350,1637\n115,1,302,42.0,16965,15880,839\n115,1,298,0.0,11095,15660,2119\n115,1,331,4.0,16200,16560,1706\n115,1,287,14.0,18250,15900,2255\n115,1,315,20.0,19950,16570,1078\n115,1,322,47.0,12910,10680,50\n115,1,191,13.0,18300,15725,2318\n115,1,219,34.0,13950,16205,2303\n115,1,294,61.0,13590,3920,894\n115,1,322,7.0,13045,10850,2081\n115,1,194,0.0,17805,16170,839\n115,1,267,1.0,18150,15915,728\n115,1,338,62.0,18230,15860,768\n115,1,294,82.0,12460,7170,433\n115,1,350,0.0,18105,13790,768\n115,1,249,0.0,14825,14445,1683\n115,1,267,18.0,18100,15940,2288\n115,1,232,64.0,15040,15910,1080\n115,1,265,0.0,15485,16340,1845\n115,1,217,115.0,3880,16450,84\n115,1,315,6.0,18225,15860,1863\n115,1,310,47.0,15080,15595,2256\n115,1,354,0.0,19405,6810,746\n115,1,315,0.0,18255,15855,997\n115,1,152,0.0,18310,15725,1743\n115,1,315,18.0,19950,16570,1525\n115,1,331,0.0,16205,16410,512\n115,1,291,26.0,19740,16820,1365\n115,1,324,90.0,16440,16300,114\n115,1,252,93.0,16895,16320,2307\n115,1,322,45.0,12910,10675,1997\n115,1,191,16.0,18305,15720,790\n115,1,218,42.0,18360,15795,677\n115,1,152,32.0,18280,15770,121\n115,1,280,162.0,18190,15890,1413\n115,1,256,0.0,18990,16125,997\n115,1,310,44.0,15100,15620,2081\n115,1,224,10.0,18185,15915,2119\n115,1,232,44.0,16810,16390,790\n115,1,338,12.0,18190,15945,790\n115,1,239,0.0,18285,15940,1471\n115,1,295,20.0,14950,16010,1960\n115,1,239,69.0,16950,16385,1197\n115,1,291,24.0,19725,16800,1525\n115,1,356,146.0,7900,11120,613\n115,1,338,23.0,18230,15790,1715\n115,1,350,55.0,18610,15995,2253\n115,1,152,43.0,19215,16325,2056\n115,1,260,0.0,16710,16245,1050\n115,1,219,0.0,14230,15920,2255\n115,1,356,186.0,17040,16205,2292\n115,1,338,37.0,18330,15830,1627\n115,1,294,95.0,12130,8725,526\n115,1,235,22.0,19915,16695,2292\n115,1,356,0.0,2840,11335,1627\n115,1,345,30.0,11290,11405,526\n115,1,287,37.0,19975,16620,273\n115,1,256,33.0,19705,16590,1637\n115,1,119,0.0,18050,15330,1772\n115,1,229,109.0,16370,12070,1296\n115,1,252,97.0,16700,16305,1180\n115,1,256,58.0,16925,16405,1505\n115,1,295,21.0,14975,16025,2307\n115,1,308,0.0,19425,6820,767\n115,1,219,13.0,14170,16140,399\n115,1,120,0.0,18245,15855,2255\n115,1,257,53.0,17015,17460,710\n115,1,235,96.0,19690,16785,1365\n115,1,338,15.0,18230,16060,2253\n115,1,254,70.0,15035,13190,1302\n115,1,18,0.0,11070,11795,1896\n115,1,175,0.0,11105,15715,1146\n115,1,312,16.0,13790,12150,35\n115,1,312,12.0,13820,12245,2171\n115,1,338,31.0,18305,15870,1555\n115,1,349,0.0,19780,14415,1627\n115,1,312,0.0,13690,12020,2255\n115,1,291,0.0,18160,15745,790\n115,1,206,4.0,15205,13430,1650\n115,1,224,35.0,17235,16280,790\n115,1,36,0.0,2730,11115,2091\n115,1,309,0.0,16970,15865,938\n115,1,280,168.0,18190,15890,1863\n115,1,280,172.0,18185,15895,2255\n115,1,322,45.0,12895,10765,2255\n115,1,98,0.0,3935,12270,408\n115,1,302,0.0,16250,16180,512\n115,1,259,0.0,17860,14825,1706\n115,1,194,37.0,15630,14995,2292\n115,1,232,18.0,16915,16370,1381\n115,1,295,30.0,14965,16015,1630\n115,1,191,32.0,18660,15935,677\n115,1,315,5.0,18245,15845,84\n115,1,252,0.0,18245,15955,1805\n115,1,315,4.0,18250,15865,2081\n115,1,235,87.0,19995,16335,1825\n115,1,232,30.0,16700,16340,1277\n115,1,322,0.0,12810,11010,1302\n115,1,304,0.0,17765,15690,844\n115,1,294,0.0,13330,4450,408\n115,1,333,0.0,16505,16950,1039\n115,1,256,99.0,14865,15890,1630\n115,1,341,0.0,16280,17060,2186\n115,1,218,0.0,17150,15695,2119\n115,1,256,105.0,14880,15810,567\n115,1,152,18.0,18300,15720,696\n115,1,219,38.0,13815,16245,915\n115,1,63,0.0,3460,12025,746\n115,1,45,0.0,10345,16945,2058\n115,1,236,0.0,3885,16925,443\n115,1,256,75.0,16420,16380,2216\n115,1,152,15.0,18325,15730,1302\n115,1,47,7.0,17145,11785,1538\n115,1,287,42.0,19715,16815,1525\n115,1,76,0.0,14835,9305,629\n115,1,120,29.0,18350,15820,1531\n115,1,313,6.0,18265,15840,2255\n115,1,224,25.0,18210,15890,2216\n115,1,252,99.0,16465,16275,1800\n115,1,315,35.0,19990,16450,2216\n115,1,129,0.0,16765,11815,2214\n115,1,215,29.0,17880,16865,613\n115,1,206,0.0,15185,13380,84\n115,1,280,0.0,19735,6950,1974\n115,1,254,0.0,14725,9285,526\n115,1,336,49.0,16485,16940,677\n115,1,315,21.0,19975,16495,613\n115,1,47,12.0,17165,11765,1627\n115,1,215,8.0,18265,15820,2255\n115,1,120,32.0,18375,15840,1431\n115,1,82,29.0,13555,3995,1572\n115,1,287,10.0,18265,15945,433\n115,1,295,47.0,15030,15685,2081\n115,1,350,59.0,18355,15830,1984\n115,1,218,35.0,18535,15895,1650\n115,1,219,14.0,14170,16115,1743\n115,1,345,0.0,10220,17185,839\n115,1,287,20.0,18945,16110,1845\n115,1,315,12.0,19725,16790,2056\n115,1,232,54.0,15110,15835,2119\n115,1,239,35.0,19955,16390,817\n115,1,287,8.0,18245,15970,50\n115,1,287,24.0,19340,16445,2056\n115,1,252,24.0,19390,16535,1875\n115,1,333,11.0,16495,16970,658\n115,1,280,160.0,18235,15920,1302\n115,1,288,0.0,16010,16385,1039\n115,1,256,85.0,16420,16315,1078\n115,1,236,2.0,3925,16950,198\n115,1,175,3.0,11070,15770,2119\n115,1,109,0.0,16400,11465,613\n115,1,215,18.0,18270,15790,35\n115,1,315,59.0,17060,16120,443\n115,1,232,56.0,14915,15875,2255\n115,1,256,103.0,14720,15795,1296\n115,1,235,0.0,18320,15965,2255\n115,1,18,0.0,10365,12125,1245\n115,1,295,4.0,15715,15615,2292\n115,1,31,0.0,13660,3910,2299\n115,1,287,0.0,18330,15835,952\n115,1,294,82.0,12425,7190,1863\n115,1,191,28.0,18305,15705,1305\n115,1,252,94.0,16875,16335,1344\n115,1,131,0.0,10100,17350,915\n115,1,295,41.0,14930,15990,2119\n115,1,295,18.0,14970,15980,50\n115,1,294,89.0,12165,8390,2081\n115,1,258,0.0,17785,14765,1826\n115,1,324,6.0,19550,16655,2056\n115,1,224,0.0,18210,15855,2255\n115,1,224,48.0,17195,16255,1296\n115,1,152,81.0,18130,17320,1525\n115,1,252,7.0,18230,15880,2119\n115,1,257,25.0,18415,17850,1505\n115,1,267,5.0,18225,15850,1715\n115,1,229,31.0,10230,17150,613\n115,1,356,194.0,17025,16225,2169\n115,1,232,74.0,15080,15955,273\n115,1,256,47.0,17140,16170,2318\n115,1,232,101.0,15040,15735,2058\n115,1,18,14.0,11060,11645,1715\n115,1,313,0.0,18235,15845,2253\n115,1,256,9.0,19755,16800,1525\n115,1,252,81.0,16985,16360,728\n115,1,120,62.0,16515,16225,1706\n115,1,239,32.0,19930,16475,1305\n115,1,310,0.0,14910,15755,433\n115,1,219,14.0,14140,16175,2292\n115,1,215,27.0,17880,16845,1471\n115,1,294,102.0,12140,8745,1296\n115,1,0,0.0,10220,17195,120\n115,1,252,86.0,16880,16330,790\n115,1,315,4.0,18225,15870,433\n115,1,263,0.0,17785,14730,1411\n115,1,239,46.0,19675,16535,1637\n115,1,212,0.0,19005,16100,1525\n115,1,324,85.0,16455,16385,433\n115,1,295,30.0,14970,16010,1112\n115,1,256,4.0,19010,16155,1863\n115,1,120,12.0,18265,15925,790\n115,1,229,0.0,9185,18280,84\n115,1,232,34.0,16920,16345,768\n115,1,315,18.0,19960,16595,1997\n115,1,257,54.0,17055,17440,1863\n115,1,301,0.0,6420,8145,120\n115,1,85,0.0,17040,16025,790\n115,1,324,95.0,16415,16300,790\n115,1,295,55.0,14960,15670,1344\n115,1,254,31.0,14640,9315,1805\n115,1,252,4.0,18250,15955,1831\n115,1,252,116.0,16440,16285,1567\n115,1,324,8.0,19585,16685,1743\n115,1,298,42.0,9280,17980,1296\n115,1,267,0.0,18250,15935,567\n115,1,194,36.0,15620,15000,2058\n115,1,267,11.0,18210,15965,2253\n115,1,219,3.0,14225,15935,567\n115,1,336,12.0,16495,16990,658\n115,1,206,36.0,18260,10060,1882\n115,1,336,0.0,16470,16985,1197\n115,1,232,10.0,16970,16335,1197\n115,1,338,0.0,18415,15890,1863\n115,1,234,0.0,17380,14755,1191\n115,1,51,0.0,17595,14840,1627\n115,1,350,73.0,19775,16790,2081\n115,1,295,0.0,15720,15610,2169\n115,1,229,25.0,11045,15805,2288\n115,1,298,104.0,11295,14985,443\n115,1,120,2.0,18275,15865,567\n115,1,287,1.0,18425,15910,1296\n115,1,287,5.0,18430,15895,613\n115,1,256,52.0,16455,16465,1344\n115,1,191,44.0,18790,16010,1319\n115,1,267,7.0,18210,15865,2081\n115,1,66,0.0,13595,3905,2091\n115,1,356,26.0,6160,13155,2081\n115,1,256,53.0,16940,16355,768\n115,1,252,80.0,16985,16355,1743\n115,1,227,0.0,19945,16605,2303\n115,1,229,36.0,10295,17115,1831\n115,1,256,54.0,16945,16365,399\n115,1,257,0.0,17690,16585,815\n115,1,229,5.0,9100,18390,50\n115,1,295,36.0,14985,16035,1296\n115,1,338,5.0,18215,16050,1344\n115,1,215,13.0,18285,15780,50\n115,1,232,67.0,15070,15950,2289\n115,1,224,19.0,18215,15870,1302\n115,1,254,37.0,14710,9320,782\n115,1,350,80.0,19740,16775,1743\n115,1,120,21.0,18240,15905,1531\n115,1,232,80.0,15080,15715,121\n115,1,267,42.0,16405,16280,1800\n115,1,232,40.0,16905,16340,2137\n115,1,322,17.0,12900,10650,1296\n115,1,191,0.0,18290,15705,1650\n115,1,252,0.0,18260,15935,567\n115,1,31,39.0,13590,3950,2091\n115,1,267,1.0,18260,15930,84\n115,1,252,76.0,16975,16355,2137\n115,1,229,112.0,16375,12105,710\n115,1,338,62.0,18265,15835,768\n115,1,206,30.0,18210,10030,782\n115,1,224,47.0,17370,16235,2256\n115,1,20,0.0,10755,16300,443\n115,1,322,14.0,12905,10665,526\n115,1,295,21.0,14955,16040,2255\n115,1,152,5.0,18300,15745,2058\n115,1,224,2.0,18255,15895,50\n115,1,258,0.0,17800,14775,1826\n115,1,200,0.0,10445,16740,2192\n115,1,324,0.0,19500,16610,1637\n115,1,350,77.0,19825,16790,2056\n115,1,345,10.0,9980,14480,1997\n115,1,252,114.0,16700,16315,1024\n115,1,232,13.0,16865,16340,997\n115,1,232,7.0,17095,16400,2292\n115,1,322,50.0,13240,10905,1863\n115,1,325,0.0,17785,14765,1995\n115,1,291,20.0,19705,16800,2056\n115,1,356,178.0,17020,16205,1344\n115,1,310,0.0,15090,15605,50\n115,1,322,3.0,13045,10815,1414\n115,1,229,130.0,16575,11795,2318\n115,1,295,7.0,15725,15615,15\n115,1,217,7.0,10415,17035,255\n115,1,322,34.0,12920,10725,1984\n115,1,295,31.0,14975,16030,2173\n115,1,229,122.0,16540,11820,198\n115,1,82,0.0,13725,3900,1538\n115,1,235,74.0,19925,16300,1024\n115,1,229,127.0,16570,11805,526\n115,1,217,47.0,10525,16835,1734\n115,1,200,36.0,9055,18455,1277\n115,1,217,0.0,10515,16855,1296\n115,1,294,92.0,12150,8440,1997\n115,1,295,41.0,14975,15980,1302\n115,1,257,31.0,18230,17465,2253\n116,1,4,49.7,3590,16540,1576\n116,1,4,28.7,3460,16390,1576\n116,1,4,0.0,3665,16335,2031\n116,1,4,41.8,3525,16465,926\n116,1,0,0.0,3385,16825,2041\n117,2,111,72.6,930,7210,1734\n117,1,34,0.0,6130,7355,1997\n117,1,304,0.0,7125,9095,677\n117,1,302,28.4,1065,7960,1653\n117,1,243,0.0,10010,9550,1429\n117,2,125,0.0,45,6900,179\n117,1,125,210.3,7125,9120,994\n117,2,29,494.1,1145,7265,13\n117,1,270,6.0,10465,9615,783\n117,2,111,73.6,930,7215,1475\n117,1,28,0.0,4450,6710,1211\n117,1,270,10.0,10575,9600,649\n117,2,29,465.7,1630,7755,1391\n117,1,249,0.0,9805,9765,549\n117,1,216,0.0,3365,5980,954\n117,2,29,529.4,615,7125,1475\n117,1,270,13.0,10605,9605,1932\n117,2,86,0.0,2120,8125,203\n117,1,29,0.0,7135,9105,1727\n117,1,133,10.6,5715,7625,1653\n117,1,126,83.0,4145,6875,922\n117,1,34,116.5,6920,7640,280\n117,1,0,0.0,5310,7365,1712\n117,2,111,79.5,930,7210,783\n117,2,88,0.0,375,7045,2109\n117,1,182,3.4,3445,5975,1187\n117,1,322,0.0,7115,9100,136\n117,1,182,278.0,3450,5985,954\n117,2,111,12.8,925,7140,1060\n117,1,276,0.0,10585,9930,669\n117,1,311,0.0,7120,9325,1808\n117,2,29,428.7,2345,8015,1126\n117,1,126,12.0,3880,6525,280\n117,2,26,0.0,8105,11960,87\n117,1,270,0.0,10205,9655,1360\n117,2,111,38.6,910,7205,734\n117,3,349,0.0,2800,14000,213\n117,1,182,0.0,3355,5955,231\n117,2,29,448.9,1845,8070,1650\n117,2,86,8.2,1990,8105,179\n117,1,34,154.5,7380,7945,1997\n117,1,30,0.0,7330,10045,960\n117,1,252,0.0,3845,6460,1805\n117,1,270,313.0,7120,9100,194\n117,1,133,0.0,5520,7540,515\n117,1,314,0.0,7125,9100,2119\n117,2,29,445.0,1855,8060,1873\n117,1,126,0.0,3825,6450,1188\n117,1,93,0.0,13245,13460,1745\n117,1,210,0.0,7120,9090,1637\n117,1,270,307.0,7120,9370,672\n117,2,111,0.0,875,6970,2190\n117,3,315,0.0,775,7195,203\n117,1,126,50.0,4120,6835,1472\n117,1,0,81.8,3855,6445,1873\n117,3,239,0.0,720,7955,515\n117,1,35,67.8,5510,7530,280\n117,2,29,477.8,1565,7640,1805\n117,2,29,420.2,2640,8020,954\n117,2,29,437.6,1845,8035,2253\n117,2,29,440.5,1850,8055,1472\n117,1,126,38.0,4040,6785,954\n117,1,172,0.0,7100,9355,1907\n117,2,29,502.7,945,7215,280\n117,1,271,0.0,10720,11070,1637\n117,1,35,24.8,5460,7455,1211\n117,1,35,0.0,5260,7335,763\n117,2,111,73.2,930,7210,1997\n117,1,302,25.5,1075,7950,275\n117,1,124,0.0,7130,9090,613\n117,1,310,0.0,9800,9580,1808\n117,1,302,0.0,825,7255,2253\n118,2,72,0.0,1000,12375,1211\n118,2,151,0.0,610,14145,2146\n118,2,78,3.0,875,12155,1718\n118,2,127,0.0,610,12780,1805\n118,2,175,0.0,370,12730,2253\n118,2,156,15.5,750,12300,1813\n118,2,78,0.0,945,12095,334\n118,2,81,0.0,720,12325,640\n118,1,86,0.0,12110,5245,1260\n118,2,156,0.0,530,12425,1377\n118,2,143,0.0,720,12290,814\n118,1,0,0.0,11250,1065,2271\n119,1,0,207.0,1900,5780,1475\n119,3,323,1.1,9630,19800,1136\n119,3,323,472.8,18250,2915,548\n119,1,0,53.0,780,4690,55\n119,1,0,231.0,1840,5950,81\n119,1,0,6.0,775,4695,1873\n119,1,0,59.0,465,4485,1424\n119,1,0,255.0,1810,6060,207\n119,1,0,328.0,1635,6540,926\n119,1,0,26.0,1565,5105,1472\n119,2,178,0.6,9325,3815,105\n119,1,0,209.0,1915,5800,1475\n119,1,0,232.0,1850,5955,2038\n119,3,323,395.9,18380,3010,424\n119,1,0,313.0,1620,6385,1576\n119,1,0,391.0,1765,7040,999\n119,1,0,0.0,645,4635,1509\n119,1,0,194.0,1870,5750,183\n119,1,0,138.0,720,4695,501\n119,1,0,233.0,1845,5955,1523\n119,1,0,224.0,1835,5860,2109\n119,2,178,0.0,9320,3820,424\n119,1,0,431.0,1720,6200,1261\n119,1,0,377.0,1675,6900,2211\n119,1,0,273.0,1775,6175,533\n119,1,0,34.0,1530,5075,217\n119,1,0,476.0,1200,4950,2253\n119,1,0,54.0,705,4685,55\n119,1,0,211.0,1915,5800,2294\n119,1,0,48.0,855,4775,409\n119,1,0,138.0,720,4695,1424\n119,1,0,173.0,1795,5505,136\n119,3,323,0.0,9630,19800,1981\n119,1,0,210.0,1910,5800,1183\n119,1,0,4.0,725,4685,1100\n119,1,0,208.0,1920,5810,1694\n119,1,0,352.0,1635,6740,2151\n119,1,0,199.0,1885,5780,1957\n119,1,0,373.0,1620,6825,129\n119,1,0,153.0,1035,4925,1873\n119,2,178,3.3,9305,3795,2070\n119,1,0,1.0,650,4640,1768\n119,1,0,451.0,1815,5880,1913\n119,1,0,189.0,1870,5735,995\n119,1,0,195.0,1865,5745,483\n119,1,0,239.0,1870,5980,475\n119,1,0,51.0,780,4690,1100\n119,1,0,459.0,1565,5305,2294\n119,1,0,63.0,465,4490,1424\n119,1,0,4.0,725,4685,1805\n119,1,0,54.0,705,4685,55\n119,1,0,286.0,1645,6180,904\n120,3,78,14.1,13625,5930,1511\n120,1,0,0.0,8220,7995,2279\n120,2,63,16.0,14025,5565,1899\n120,3,106,14.0,16955,7125,809\n120,3,78,10.7,13635,5925,2007\n120,2,63,80.0,14025,5565,51\n120,3,78,14.6,13625,5935,1957\n120,3,78,0.0,13690,5845,1205\n120,3,106,0.0,17025,7110,1511\n120,1,0,10.0,8220,7995,533\n120,2,63,65.0,14025,5565,979\n120,2,63,0.0,14035,5555,93\n120,1,0,7.0,8220,7995,2213\n120,2,63,53.0,14025,5565,1391\n120,4,263,0.0,16875,7195,401\n120,2,63,94.0,14040,5550,2213\n120,1,0,0.0,8220,7995,996\n120,3,78,12.8,13620,5935,1478\n120,1,0,9.0,8220,7995,1873\n120,1,0,16.0,8220,7995,93\n120,1,0,15.0,8220,7995,996\n120,3,106,23.2,17010,7060,1005\n121,4,301,0.0,13185,8640,159\n121,4,296,0.0,13340,8640,2297\n121,4,300,0.0,13255,8495,2104\n121,4,301,55.9,13370,8400,87\n121,3,205,0.0,4935,17520,1921\n121,4,299,20.0,13190,8435,562\n121,2,21,21.3,14375,5445,1934\n121,1,0,0.0,4940,15760,1143\n121,2,21,0.0,14310,5300,2156\n121,4,299,17.2,13195,8425,1480\n121,4,297,0.0,13405,8435,886\n121,2,21,7.1,14375,5445,1831\n121,4,299,0.0,13600,8435,2119\n122,1,166,7.0,9640,19595,2250\n122,1,37,73.0,13115,14185,649\n122,1,50,38.0,9740,19580,176\n122,1,168,193.0,13230,14995,1966\n122,1,69,11.0,9635,19675,1362\n122,1,212,3.0,9770,19550,1405\n122,1,132,48.0,9615,19560,2250\n122,1,37,56.0,13110,14210,855\n122,1,212,55.0,9785,19555,1405\n122,1,69,0.0,9730,19620,328\n122,1,205,6.0,9765,19560,1405\n122,1,0,104.0,9550,19255,1075\n122,1,168,23.0,13000,14585,1255\n122,1,0,0.0,9555,19765,569\n122,1,0,83.0,9830,19270,275\n122,1,177,60.0,9545,19370,2077\n122,1,37,116.0,13755,15015,963\n122,1,146,11.0,9560,19520,598\n122,1,218,0.0,9790,19610,960\n122,1,50,24.0,9640,19595,738\n122,1,177,35.0,9790,19560,659\n122,1,132,31.0,9700,19565,640\n122,1,0,1.0,9605,19795,1859\n122,1,218,41.0,9775,19605,1976\n122,1,166,0.0,9790,19550,1290\n122,1,205,20.0,9790,19555,1405\n122,1,69,2.0,9730,19640,146\n122,1,177,47.0,9640,19580,2250\n122,1,231,0.0,9765,19550,388\n122,1,50,38.0,9795,19550,659\n122,1,50,36.0,9745,19470,1025\n122,1,205,25.0,9755,19560,1005\n122,1,69,4.0,9650,19615,331\n122,1,212,55.0,9770,19555,1405\n122,1,168,0.0,13085,14905,1942\n122,1,205,0.0,9760,19555,659\n122,1,37,149.0,13045,14575,331\n122,1,212,55.0,9770,19555,1405\n122,1,50,32.0,9770,19580,1290\n122,1,50,14.0,9650,19585,2250\n122,1,37,82.0,13125,14165,486\n122,1,15,0.0,19175,19670,1808\n122,1,177,63.0,9560,19235,1075\n122,1,212,55.0,9775,19555,1405\n122,1,37,0.0,12990,14635,1054\n122,1,146,18.0,9750,19610,691\n122,1,146,8.0,9655,19570,1957\n122,1,205,6.0,9790,19555,1405\n122,1,212,53.0,9775,19555,1405\n122,1,37,50.0,13110,14200,2129\n122,1,132,43.0,9590,19470,1014\n122,1,205,21.0,9790,19565,1405\n122,1,37,5.0,12985,14610,1126\n122,1,218,31.0,9630,19605,1612\n122,1,50,0.0,9785,19570,692\n122,1,69,34.0,9755,19815,986\n122,1,218,18.0,9780,19550,1405\n122,1,168,23.0,12995,14580,2276\n122,1,0,105.0,9590,19330,2253\n122,1,205,3.0,9700,19590,1126\n122,1,37,124.0,13010,14615,1126\n122,1,168,76.0,13055,14240,477\n122,1,177,0.0,9795,19585,1314\n122,1,168,9.0,13140,14915,2281\n122,1,132,0.0,9540,19580,1095\n122,1,15,33.0,19235,19840,93\n122,1,212,0.0,9790,19535,994\n122,1,212,2.0,9770,19560,1405\n122,1,50,36.0,9785,19515,1873\n122,1,0,82.0,9800,19280,1025\n122,1,218,19.0,9770,19580,2119\n122,1,8,0.0,9765,19425,1025\n122,1,218,61.0,9805,19750,1217\n122,1,69,18.0,9720,19845,1510\n122,1,37,124.0,13005,14625,1126\n122,1,205,18.0,9700,19600,666\n122,1,37,226.0,12270,13850,2172\n122,1,146,0.0,9775,19535,659\n122,1,50,10.0,9715,19595,1912\n123,1,1,0.0,1820,9030,1360\n123,1,296,223.4,4650,10095,486\n123,1,219,0.0,8440,10410,615\n123,1,92,0.0,4025,9710,879\n123,1,296,0.0,5770,9190,1370\n123,1,210,0.0,4600,10165,1198\n123,1,1,19.1,2165,9185,879\n123,1,0,5.8,7450,10530,738\n123,1,302,0.0,7350,9130,2219\n123,1,0,0.0,7420,10555,2176\n123,1,216,0.0,6920,9420,1480\n123,1,1,470.8,11760,9290,486\n123,1,209,0.0,6835,9495,486\n123,1,303,0.0,8365,10430,1033\n123,1,1,4.8,1905,9085,1712\n123,1,293,196.6,4980,8550,738\n123,1,293,0.0,6740,10920,486\n123,1,92,400.1,3310,8820,486\n123,1,2,0.0,6225,10070,1480\n124,1,98,138.0,17940,17655,1568\n124,1,133,0.0,12450,1180,59\n124,1,133,5.0,12440,1280,1961\n124,1,0,87.0,14960,1695,2281\n124,1,133,3.0,12425,1265,2280\n124,1,0,22.0,12410,1575,2274\n124,1,98,87.0,16545,19475,144\n124,1,0,97.0,11750,1740,1005\n124,1,98,30.0,16850,19130,501\n124,1,98,24.0,16790,19250,1121\n124,1,0,56.0,12445,1415,2194\n124,1,0,39.0,14915,1730,1133\n124,1,98,0.0,18045,17510,660\n124,1,0,0.0,12495,1520,1478\n124,1,0,40.0,12470,1580,1024\n124,1,0,79.0,16415,1805,1028\n124,1,0,99.0,14920,1680,2201\n124,1,0,38.0,12465,1595,1227\n124,1,98,21.0,16830,19100,659\n124,1,133,170.0,19445,2165,481\n124,1,98,96.0,16565,19335,226\n124,1,0,38.0,12450,1585,840\n124,1,98,137.0,18055,17590,2051\n124,1,14,0.0,9940,2210,390\n124,1,0,3.0,12095,1690,203\n124,1,0,73.0,15075,1670,1864\n124,1,98,135.0,18140,17490,2051\n125,1,0,40.3,8480,6690,1944\n125,1,0,4.2,8900,12525,376\n125,1,0,14.9,8895,12555,2087\n125,1,0,0.0,8860,12535,1493\n125,1,0,37.5,8470,6715,1944\n125,1,0,3.2,8895,12525,1787\n126,1,232,496.1,7490,2065,2067\n126,1,8,0.0,11835,2440,1703\n126,1,0,0.0,7775,3025,1717\n126,1,234,42.4,7815,2255,1754\n126,1,230,0.0,7115,1260,2046\n126,1,7,0.0,6690,500,984\n126,1,233,0.0,7805,2240,1754\n126,1,232,719.8,6700,505,1703\n126,1,230,424.4,6665,505,1754\n126,1,229,0.0,5600,20,315\n126,1,232,0.0,7605,1760,1703\n126,1,234,708.4,7790,3115,307\n126,1,233,165.6,6670,485,986\n126,1,234,0.0,7810,2250,1079\n126,1,236,0.0,6690,495,986\n126,1,237,0.0,6190,1365,2247\n127,1,0,5.0,5520,4330,1558\n127,1,0,4.0,5520,4330,2130\n127,1,0,0.0,5520,4330,1\n127,1,0,0.0,5520,4330,2130\n127,1,0,1.0,5520,4330,275\n127,1,0,0.0,5520,4330,2296\n127,1,0,0.0,5520,4330,1\n128,1,103,2.1,155,8820,475\n128,1,103,0.0,150,8800,1613\n128,1,103,6.5,175,8790,2211\n128,1,0,0.0,120,665,2274\n128,1,103,2.8,185,8800,1965\n128,1,103,0.3,150,8815,2007\n129,1,0,100.1,13985,8370,1017\n129,1,0,134.3,14600,3115,722\n129,1,1,32.5,3195,19785,1714\n129,1,0,0.0,15420,14745,1388\n129,1,1,0.0,4060,11430,833\n129,1,0,125.3,13185,4750,1427\n129,1,0,74.4,13630,15830,247\n130,1,0,0.0,10385,7390,1602\n130,1,0,11.0,9350,12815,432\n130,1,0,35.3,5080,19900,432\n130,1,0,30.6,4710,18840,432\n130,1,0,30.8,4710,18845,432\n131,2,344,161.0,9650,18875,1176\n131,3,63,23.7,14910,15695,725\n131,2,328,1.0,9650,18875,1598\n131,1,0,0.0,12115,2615,879\n131,2,328,16.0,9650,18875,1245\n131,4,227,0.0,15070,14010,1546\n131,2,318,0.0,9650,18875,922\n131,2,344,173.0,9650,18875,511\n131,2,328,72.0,9650,18875,939\n131,2,64,0.0,9610,18870,386\n131,2,318,3.0,9650,18875,1640\n131,2,344,174.0,9650,18875,511\n131,3,63,0.0,14850,16125,1360\n131,2,328,48.0,9650,18875,1261\n131,2,344,180.0,9650,18875,939\n131,2,29,0.0,9630,18915,1640\n131,2,328,56.0,9650,18875,93\n131,2,344,179.0,9650,18875,1640\n131,3,63,17.3,14950,15820,1769\n131,2,344,0.0,9650,18875,124\n131,2,318,2.0,9650,18875,91\n131,2,328,77.0,9650,18875,1814\n131,2,64,5.0,9640,18935,1229\n131,1,0,56.2,12215,3115,1424\n131,2,328,0.0,9650,18875,388\n131,2,51,0.0,9675,18905,51\n132,1,1,0.0,700,1295,881\n132,3,330,0.0,840,1085,1430\n132,1,1,7.0,670,1235,1509\n132,1,0,0.0,10820,9445,1075\n132,2,181,0.0,12710,18005,1923\n132,1,1,26.0,1420,280,1424\n132,2,163,2.2,5030,19585,1920\n132,3,331,0.0,840,1085,1430\n132,2,163,0.0,5160,19595,1678\n133,1,0,0.0,12090,19705,1700\n133,1,32,198.7,10670,19345,1731\n133,1,118,3.5,13060,19515,1462\n133,1,118,2.6,13055,19515,1462\n133,1,241,18.1,3885,7090,1462\n133,1,118,14.2,13060,19515,813\n133,1,32,0.0,12300,19615,1700\n133,1,118,47.4,13245,19445,1944\n133,1,117,9.7,13115,19555,1430\n133,1,118,7.6,13060,19515,501\n133,1,118,33.4,13145,19385,2131\n133,1,118,38.0,13170,19345,448\n133,1,117,15.8,13165,19470,659\n133,1,241,0.0,3915,5660,475\n133,1,119,62.8,3705,400,706\n133,1,119,64.3,3705,400,900\n133,1,118,52.2,13335,19445,1805\n133,1,119,0.0,12760,18610,789\n133,1,117,17.2,13160,19480,1700\n133,1,241,3.2,3910,5645,1576\n133,1,241,27.4,4050,9230,2070\n133,1,118,31.6,13180,19415,666\n133,1,119,61.2,3705,400,299\n133,1,118,33.7,13145,19380,1511\n133,1,0,16.8,12160,19720,1350\n133,1,118,0.0,13060,19515,659\n133,1,119,60.7,3705,400,2070\n133,1,118,47.8,13245,19445,2220\n133,1,116,0.0,12225,19360,2131\n133,1,117,16.2,13165,19470,1909\n133,1,118,47.0,13240,19445,1700\n133,1,119,64.1,3705,400,1731\n133,1,118,42.6,13190,19355,1186\n133,1,117,0.0,12665,19600,1700\n133,1,119,63.1,3705,400,2007\n133,1,118,35.0,13150,19370,659\n133,1,118,23.7,13180,19460,1944\n134,1,117,291.2,15995,10090,105\n134,1,100,48.8,8435,16320,1511\n134,1,116,284.3,14305,11550,2131\n134,1,0,0.0,10980,19440,2155\n134,1,100,0.0,8415,16315,447\n134,1,100,41.9,8455,16270,448\n134,1,116,100.5,15215,12495,1093\n134,1,100,25.2,8505,16295,1699\n134,1,117,308.6,16005,10090,1291\n134,1,116,86.5,15195,12490,2037\n134,1,117,0.0,14380,11595,123\n134,1,116,290.7,14305,11560,871\n134,1,118,0.0,15140,12955,459\n134,1,117,94.7,15620,10385,323\n134,1,117,170.1,16015,10255,1493\n134,1,117,295.8,16000,10095,71\n134,1,100,36.2,8475,16165,323\n134,1,117,308.4,16025,10095,1461\n134,1,116,295.1,14295,11515,550\n134,1,116,154.2,14755,12315,2155\n134,1,116,6.2,15200,12865,1461\n134,1,116,435.0,14435,11575,706\n134,1,116,25.8,15340,12655,1948\n134,1,117,108.2,15645,10330,1804\n134,1,100,28.7,8520,16310,1093\n134,1,116,47.0,15355,12635,2007\n134,1,116,272.5,14320,11580,1601\n134,1,100,12.4,8445,16360,1510\n134,1,116,0.0,15220,12865,1699\n134,1,116,102.3,15215,12490,1282\n134,1,116,297.0,14305,11505,334\n134,1,116,119.2,15235,12475,123\n134,1,116,485.2,14360,11620,260\n134,1,116,483.8,14370,11630,2037\n134,1,116,108.1,15230,12480,2211\n134,1,116,467.2,14420,11815,1291\n134,1,71,0.0,7355,12930,448\n134,1,116,364.0,14140,11255,1944\n134,1,116,392.7,14140,11135,611\n135,2,36,0.0,17355,8495,1104\n135,1,129,0.0,16110,8595,1730\n135,1,0,0.0,16240,7885,2116\n135,1,0,77.8,16010,7920,1238\n135,2,136,0.0,17340,8465,1560\n136,1,0,14.0,19040,19875,1901\n136,1,0,67.0,19275,19500,231\n136,1,0,330.0,18395,19615,1697\n136,1,0,11.0,19025,19900,92\n136,1,0,88.0,19375,19555,1473\n136,1,0,373.0,19265,18400,398\n136,2,199,61.5,6080,2660,908\n136,2,199,53.8,6005,2660,908\n136,2,199,0.0,4170,490,2264\n136,2,199,144.8,4715,4425,1678\n136,1,0,161.0,19325,18645,1281\n136,1,0,93.0,19405,19450,383\n136,1,0,10.0,19025,19895,1338\n136,1,0,305.0,17965,19595,1083\n136,1,0,7.0,19025,19895,1697\n136,1,0,68.0,19275,19500,1111\n136,1,0,40.0,19190,19390,1765\n136,1,0,130.0,19190,18970,1856\n136,1,0,68.0,19275,19500,1619\n136,1,0,366.0,19290,18590,540\n136,1,0,48.0,19190,19390,747\n136,1,0,382.0,19090,18065,1111\n136,1,0,0.0,19025,19895,1688\n136,1,0,235.0,19180,19360,1950\n137,1,6,23.8,17800,6865,1576\n137,1,6,0.0,17680,7125,299\n137,1,0,0.0,18715,7950,1700\n137,1,6,9.1,17680,7125,2087\n137,1,0,23.1,18450,8195,1947\n138,1,0,23.9,16130,6000,1884\n138,1,0,0.0,14370,1105,26\n138,1,0,32.9,17245,7690,2127\n138,1,1,0.0,5375,16490,432\n138,1,1,6.7,4865,18255,432\n138,1,0,4.0,14425,1600,1139\n138,1,0,67.8,6075,13530,528\n138,1,0,21.7,16025,5915,432\n138,1,0,19.7,15880,5665,1785\n138,1,0,13.5,14580,5050,193\n138,1,1,6.0,4885,18195,432\n139,1,0,0.0,6905,13355,869\n139,1,73,14.8,17860,1835,2125\n139,1,73,1.5,18450,3415,475\n139,1,73,21.2,17875,1850,475\n139,1,73,18.8,17880,1840,299\n139,1,73,19.6,17880,1835,2070\n139,1,73,9.1,18030,2005,1461\n139,1,73,0.0,18455,3435,334\n139,1,73,1.2,18450,3415,900\n140,2,59,117.8,11605,675,542\n140,1,0,0.0,13185,1055,837\n140,2,59,150.1,13200,945,1700\n140,2,59,165.5,13495,1065,986\n140,2,59,0.5,11840,520,1221\n140,2,59,136.6,11160,920,548\n140,2,59,179.0,13340,945,1700\n140,2,59,0.0,11840,540,1568\n141,1,19,4.0,13410,11605,2146\n141,1,18,0.0,13935,11095,825\n141,1,19,0.0,13340,11640,1840\n141,1,6,29.0,13565,11715,1712\n141,1,19,44.0,13365,11605,1024\n141,2,92,81.0,16325,11905,2146\n141,1,9,228.0,13775,11250,1805\n141,1,4,0.0,14000,10860,1549\n141,4,190,744.7,17065,13190,486\n141,1,344,1.0,13435,11350,734\n141,2,91,349.0,16805,12280,1821\n141,1,346,0.0,13745,11325,1509\n141,1,6,0.0,13355,11560,342\n141,1,332,0.0,12145,11280,1126\n141,2,91,249.0,16135,11800,1206\n141,2,39,0.0,11590,11365,433\n141,4,190,179.6,16120,11645,515\n141,1,18,2.0,13900,11115,409\n141,2,91,306.0,16185,11840,1472\n141,1,332,35.0,12140,11295,2146\n141,2,92,0.0,16375,11995,963\n141,1,2,2.0,13455,11270,783\n141,2,92,501.0,17255,13650,1509\n141,1,331,0.0,13445,11275,433\n141,4,190,123.6,16125,11685,280\n141,4,190,0.0,16145,11590,342\n141,2,39,72.0,16255,11925,329\n141,1,334,0.0,13485,11280,1808\n141,1,45,83.0,13340,11605,1808\n141,3,91,0.0,16390,11940,881\n141,1,16,350.0,13145,11825,1278\n141,4,190,126.7,16150,11605,881\n141,1,332,8.0,12160,11300,1611\n141,2,39,89.0,16390,12140,1745\n141,1,332,26.0,12135,11290,2041\n141,2,91,287.0,16425,12050,1964\n141,1,9,233.0,13800,11205,1719\n141,1,344,0.0,13450,11335,2280\n141,1,2,2.0,13445,11230,783\n141,2,92,488.0,17235,13610,55\n141,1,359,17.0,13790,11205,501\n141,2,92,518.0,17650,14015,1005\n141,1,64,0.0,13455,11275,1126\n141,2,91,249.0,16380,11985,1472\n141,2,92,75.0,16425,12095,1805\n141,1,338,0.0,13370,11620,1150\n141,2,39,4.0,11600,11365,1253\n141,2,92,75.0,16435,12080,1805\n141,1,19,38.0,13370,11590,2041\n141,1,9,0.0,13460,11215,734\n141,1,22,0.0,13765,11245,1805\n141,2,91,303.0,16335,11955,659\n141,2,91,254.0,16405,12110,275\n141,2,39,15.0,11760,11415,1075\n141,1,0,0.0,13965,11150,1424\n141,1,19,34.0,13375,11575,2119\n141,1,16,0.0,13450,11260,433\n141,2,39,41.0,11505,11450,501\n141,1,37,0.0,13475,11260,2041\n141,1,45,0.0,13460,11260,433\n141,1,346,2.0,13740,11355,1805\n141,1,19,93.0,13745,11285,501\n141,1,2,0.0,13450,11270,783\n141,2,39,77.0,17100,13150,1465\n141,1,356,0.0,13355,11545,692\n141,2,92,0.0,16585,12220,963\n141,1,359,0.0,13395,11140,178\n141,2,92,1.0,16425,12030,1873\n141,1,51,0.0,13450,11255,2280\n141,1,19,32.0,13360,11585,1808\n141,4,190,123.5,16125,11675,515\n141,2,39,73.0,16170,11755,329\n141,2,91,312.0,16550,12145,280\n141,2,39,7.0,11740,11400,136\n142,1,0,0.0,815,18925,1921\n142,1,0,66.3,765,19320,2117\n142,1,0,89.0,935,19345,1033\n142,1,0,99.5,825,19360,1214\n142,1,0,55.6,780,19325,1675\n142,1,0,145.9,135,18390,763\n142,1,0,128.5,280,18575,1734\n142,1,0,137.8,170,18390,763\n143,1,0,0.0,12795,15450,1731\n143,1,0,50.0,13065,15305,1680\n143,1,0,214.0,12665,15340,1680\n143,1,0,202.0,12640,15450,247\n143,1,0,4.0,12910,15390,278\n144,1,249,0.0,13275,9735,13\n144,2,33,0.0,9665,7200,1099\n144,2,87,6.6,17465,15050,903\n144,1,221,0.0,13495,14220,802\n144,1,213,0.0,14650,13140,2038\n144,1,228,28.1,9580,7520,1391\n144,2,194,0.0,9565,7185,2056\n144,1,247,0.0,14405,13545,490\n144,2,87,35.0,17520,15025,687\n144,1,247,5.9,14425,13525,679\n144,1,212,0.0,14440,13735,1825\n144,2,37,35.1,18725,14525,2271\n144,1,281,0.0,13875,14335,2038\n144,2,87,3.0,17430,15055,687\n144,2,175,0.0,14915,11440,1811\n144,2,131,0.0,9475,7260,1024\n144,1,77,0.0,13730,14360,1808\n144,1,245,0.0,14290,13620,677\n144,2,87,17.0,17555,15055,1118\n144,1,0,0.0,14115,13940,1301\n144,1,45,0.0,17505,8775,2069\n144,2,87,0.0,17460,15080,903\n144,1,304,0.0,13775,14335,1915\n144,2,87,31.0,17585,15080,1118\n144,1,228,0.0,9555,7205,1099\n144,1,196,0.0,14315,13570,679\n144,2,37,0.0,18745,14510,1135\n145,3,191,0.0,12275,1710,501\n145,1,0,0.0,14165,4045,1921\n145,3,192,0.0,12425,1875,886\n145,3,189,2.3,12225,1665,660\n145,3,190,0.0,12410,1850,1934\n145,3,189,0.0,12255,1735,2146\n145,3,190,132.6,12445,1825,2156\n145,3,190,138.9,12615,1760,334\n145,3,190,135.7,12520,1840,1867\n145,2,90,0.0,12560,1565,1033\n145,3,190,141.4,12675,1695,1824\n145,3,190,193.9,12700,1695,2100\n145,2,92,0.0,12315,1805,501\n146,1,89,17.3,14845,18890,1511\n146,1,225,35.1,605,11980,2037\n146,1,135,0.0,16275,14885,2070\n146,1,0,0.0,8380,7345,475\n146,1,89,43.4,14695,18935,2007\n146,1,89,12.9,14810,18900,334\n146,2,265,0.0,2550,7845,1780\n146,1,225,0.0,725,12035,869\n146,1,225,32.8,625,11965,2037\n146,1,89,39.5,14655,18950,2007\n146,1,225,29.9,610,12010,1255\n146,1,89,0.0,14775,18910,809\n147,1,83,20.0,2025,15640,1791\n147,1,347,8.0,3115,16450,2119\n147,1,329,18.0,2055,15670,1799\n147,1,4,49.0,2310,15920,879\n147,1,31,0.0,2045,15645,1741\n147,1,65,67.0,2050,15640,2062\n147,1,339,176.0,2150,15575,1891\n147,2,8,0.0,9330,16570,609\n147,1,339,236.0,1945,15505,692\n147,3,11,147.2,7420,7240,324\n147,1,353,13.0,1600,14935,1465\n147,1,70,0.0,2040,15655,1640\n147,7,154,0.0,2400,15760,434\n147,1,53,55.0,2080,15630,284\n147,1,18,0.0,2075,15640,608\n147,1,50,22.0,2050,15660,1741\n147,1,17,0.0,1465,14890,881\n147,1,66,129.0,2050,15660,2062\n147,1,69,181.0,2150,15575,692\n147,1,80,0.0,2020,15645,1741\n147,1,66,129.0,2045,15650,2062\n147,1,361,59.0,1945,15505,720\n147,1,339,0.0,1570,14805,1472\n147,1,328,47.0,2410,15615,649\n147,1,70,67.0,2050,15660,292\n147,1,363,175.0,2055,15675,1799\n147,1,69,65.0,2090,15630,210\n147,1,15,0.0,2155,15850,720\n147,1,54,221.9,2050,15670,292\n147,1,349,31.0,2055,15670,1799\n147,2,10,380.9,2150,14165,1424\n147,1,353,0.0,1430,14885,881\n147,1,323,0.0,2065,15590,2100\n147,1,65,60.0,2050,15655,210\n147,1,85,14.0,2050,15645,210\n147,5,117,425.7,870,13185,2127\n147,1,331,72.0,2055,15670,692\n147,1,339,36.0,1570,14805,881\n147,1,330,3.0,2070,15575,933\n147,1,347,359.0,1945,15505,720\n147,1,69,177.0,2040,15635,828\n147,1,356,46.0,2235,15820,720\n147,1,358,72.0,2150,15575,375\n147,1,20,256.0,2075,15625,1741\n147,1,84,36.0,2030,15655,375\n147,3,13,0.0,9110,840,1362\n147,1,324,20.0,1945,15505,720\n147,1,349,63.0,1945,15505,375\n147,1,73,141.0,2030,15665,1640\n147,1,63,0.0,2045,15660,210\n147,1,85,46.0,2045,15650,162\n147,1,323,39.0,2055,15670,51\n147,1,362,0.0,3040,16270,1478\n147,1,358,2.0,2050,15670,558\n147,1,346,0.0,2620,15395,2119\n147,1,22,22.0,2095,15625,1741\n147,1,338,0.0,2150,15575,1891\n147,1,324,0.0,1905,15455,1814\n147,1,50,0.0,2025,15645,210\n147,1,86,0.0,2025,15635,1640\n147,3,11,149.2,7405,7315,1700\n147,1,5,44.0,1960,15500,720\n147,1,20,256.0,2030,15655,1741\n147,1,349,0.0,2150,15575,1891\n147,1,361,0.0,2150,15575,1891\n147,1,89,0.0,2040,15650,1640\n147,1,331,0.0,2410,15615,649\n147,1,23,10.0,2045,15640,692\n147,1,48,0.0,2065,15620,375\n147,1,83,0.0,1995,15640,210\n147,1,2,0.0,1955,15490,375\n147,1,340,0.0,2225,15895,720\n147,1,77,0.0,1430,14675,220\n147,1,69,0.0,3165,16830,881\n147,1,47,130.0,2045,15650,2305\n147,1,318,70.0,2150,15575,1226\n147,1,62,44.0,2035,15650,2305\n147,3,11,59.2,4390,6195,816\n147,1,10,0.0,2360,14705,501\n147,1,348,0.0,2150,15575,1891\n147,1,358,73.0,2150,15575,1891\n147,1,63,28.0,2035,15650,1741\n147,1,66,134.0,2055,15655,1640\n147,1,329,0.0,2080,15675,292\n147,1,24,241.0,2100,15625,1741\n147,1,317,0.0,2060,15670,2305\n147,1,52,0.0,2050,15660,1741\n147,1,20,257.0,2055,15655,1741\n147,1,347,323.0,2065,15660,692\n147,1,82,10.0,2035,15650,1400\n147,1,1,0.0,1945,15500,720\n147,1,353,143.0,2150,15575,1891\n147,1,16,0.0,2105,15615,2305\n147,4,54,0.0,8810,65,1060\n147,1,356,26.0,2140,15830,720\n147,7,144,0.0,2445,14755,1424\n147,1,333,0.0,1570,14805,1244\n147,1,0,35.0,2105,15610,2305\n147,1,356,85.0,2150,15575,1891\n147,1,63,32.0,2045,15670,692\n147,1,45,0.0,1840,14860,2111\n147,1,325,0.0,1945,15505,720\n147,1,0,0.0,2255,15925,652\n147,1,52,7.0,2050,15665,2305\n147,1,364,0.0,2150,15575,1891\n147,1,315,59.0,1910,15460,1814\n147,1,65,76.0,2055,15655,692\n147,1,74,0.0,1425,14680,1640\n147,1,364,28.0,2150,15575,1814\n147,1,63,28.0,2050,15660,1741\n147,6,91,0.0,1745,14900,1465\n147,5,117,26.4,4225,19520,525\n147,1,86,4.0,2015,15655,1741\n147,5,173,0.0,1965,15280,607\n147,1,66,0.0,1460,14675,220\n147,1,68,64.0,2050,15660,210\n147,1,348,7.0,2150,15575,2305\n147,1,85,13.0,2035,15655,1640\n147,4,48,246.0,3650,6820,2146\n147,7,155,0.0,2180,14790,1961\n147,2,6,196.8,8465,5610,1509\n147,1,76,35.0,2045,15645,2062\n147,1,350,0.0,1200,14540,220\n147,1,73,149.0,2150,15575,692\n147,1,34,0.0,2040,15665,210\n147,1,318,0.0,2060,15575,587\n147,1,68,4.0,2150,15575,2305\n147,1,50,20.0,2050,15650,292\n147,1,361,85.0,2150,15575,1799\n147,1,62,0.0,2045,15650,210\n147,1,357,0.0,2550,14980,1606\n147,1,58,37.0,2060,15665,2305\n147,1,84,0.0,2035,15640,1640\n147,1,355,2.0,3130,16760,879\n147,1,20,0.0,3125,16510,881\n147,3,11,60.2,4390,6195,2236\n147,1,333,69.0,2405,15560,1488\n147,1,320,0.0,2065,15605,2100\n147,1,74,11.0,1435,14675,1741\n147,1,16,5.0,2065,15620,1741\n147,1,69,129.0,2050,15665,2062\n147,1,86,0.0,2045,15650,210\n147,1,32,0.0,2045,15660,210\n147,1,53,10.0,2050,15655,1741\n147,1,321,0.0,1860,15450,608\n147,3,11,91.2,5875,7460,1037\n147,1,23,0.0,2045,15655,2305\n147,1,20,270.0,2065,15580,1958\n147,1,365,0.0,3040,16265,994\n147,1,360,89.0,2150,15575,1891\n147,1,47,0.0,2355,14820,692\n147,1,318,50.0,2060,15660,1741\n147,1,347,307.0,2150,15575,1891\n147,1,317,25.0,2055,15660,2156\n147,1,328,0.0,2855,16210,1255\n147,2,6,192.3,8570,5685,1424\n147,1,17,295.0,2085,15670,569\n147,1,17,276.0,2065,15585,1741\n147,1,315,0.0,2090,15625,1799\n147,1,330,0.0,2060,15570,720\n147,1,71,0.0,2035,15645,375\n147,2,6,74.9,3780,7005,59\n147,5,117,0.0,4225,19550,491\n147,1,334,0.0,1985,15850,1254\n147,1,6,0.0,2215,15900,720\n147,1,331,33.0,2325,15920,1912\n147,1,353,15.0,1600,14935,144\n147,1,56,3.0,2125,15810,1031\n147,2,11,0.0,8690,4735,881\n147,1,77,17.0,1430,14680,1640\n147,1,83,60.0,2150,15380,1060\n147,1,54,216.9,2035,15655,1640\n147,1,18,54.0,2125,15590,2305\n147,1,52,7.0,2055,15655,2305\n147,1,73,143.0,2040,15655,375\n147,1,68,0.0,2045,15655,828\n147,1,76,36.0,2025,15655,210\n147,1,66,101.0,2045,15665,210\n147,1,363,135.0,2150,15575,1891\n147,1,54,259.9,2055,15665,375\n147,1,347,0.0,3040,16265,1873\n147,1,58,23.0,2055,15650,292\n147,1,87,0.0,2030,15650,1741\n147,1,342,0.0,3115,16450,455\n147,1,76,0.0,2040,15655,828\n147,1,24,0.0,2310,14835,1821\n147,1,38,0.0,2045,15660,210\n147,1,22,20.0,2150,15575,2305\n147,1,77,9.0,1435,14675,632\n147,1,22,0.0,2050,15655,2305\n147,1,78,0.0,2005,15665,1814\n147,1,73,0.0,1685,14010,1478\n147,1,75,0.0,2030,15650,2062\n147,1,52,17.0,2050,15645,692\n147,1,73,144.0,2040,15645,210\n147,1,82,0.0,2045,15650,692\n147,1,64,0.0,2035,15660,1640\n147,1,17,453.0,2355,15485,720\n147,1,4,0.0,1915,15455,51\n147,1,360,0.0,2150,15575,93\n147,1,5,0.0,2235,15820,1254\n147,1,49,0.0,2085,15590,2305\n147,1,67,0.0,2050,15660,210\n147,2,12,0.0,8800,4735,1509\n147,1,53,9.0,2045,15665,1741\n147,1,334,15.0,2215,15905,720\n147,1,58,0.0,2045,15650,375\n147,1,63,20.0,2035,15665,828\n147,1,334,46.0,2065,15660,2062\n147,1,16,14.0,2065,15615,1741\n147,1,41,0.0,2050,15660,1640\n147,1,65,0.0,2045,15650,828\n147,1,53,0.0,2030,15645,2305\n147,1,85,0.0,2085,15620,1799\n147,1,73,29.0,1440,14675,2258\n147,1,363,0.0,2360,15510,783\n147,1,323,33.0,2055,15665,210\n147,1,364,16.0,2150,15575,127\n147,1,33,0.0,2050,15650,210\n147,1,353,172.0,2060,15675,2156\n147,1,355,0.0,3130,16760,1769\n147,1,332,0.0,2055,15670,51\n147,1,90,0.0,3120,16435,692\n147,1,82,8.0,2045,15675,292\n147,1,349,59.0,1945,15505,1814\n147,1,58,23.0,2050,15640,292\n147,1,54,72.9,1735,14885,1465\n147,1,39,0.0,3400,8700,881\n147,2,6,183.2,8410,5560,1424\n147,1,31,12.0,2050,15640,1741\n147,1,356,0.0,2090,15670,652\n147,1,73,166.0,2160,15560,292\n147,1,358,0.0,2050,15670,645\n147,1,56,0.0,2160,15830,692\n147,3,11,55.2,4390,6200,2119\n147,2,6,157.5,8695,4780,501\n147,1,41,7.0,2045,15655,210\n147,1,364,21.0,2150,15575,1640\n147,2,10,379.0,2155,14210,1424\n147,1,328,108.0,2205,15880,879\n147,1,20,260.0,2075,15625,2305\n148,2,0,398.2,165,11190,1393\n148,3,0,27.0,205,11195,1024\n148,4,3,0.0,65,11430,2119\n148,2,1,4.5,205,11295,768\n148,1,4,0.0,7305,17730,467\n148,2,1,21.3,220,11305,2119\n148,3,0,22.0,185,11215,585\n148,3,1,177.1,220,11275,1112\n148,3,1,185.3,155,11215,8\n148,2,1,0.0,185,11215,1445\n148,2,0,16.1,180,11215,1445\n148,3,0,16.0,185,11215,1445\n148,3,0,0.0,155,11205,1024\n149,3,160,0.0,14695,110,334\n149,2,110,0.0,16185,2520,334\n149,1,0,105.6,14450,1600,773\n149,2,110,51.0,15840,2615,1681\n149,1,0,0.0,14045,1450,1919\n149,1,0,88.0,14345,1620,773\n149,1,0,110.2,14450,1605,1\n149,1,0,31.0,14065,1625,1182\n150,3,133,0.0,4770,12830,1533\n150,3,133,18.0,4765,12820,1533\n150,3,133,17.0,4765,12820,1533\n150,2,92,0.0,4920,12505,1232\n150,1,0,0.0,5015,12420,234\n150,2,95,0.0,4775,12800,234\n150,2,95,6.9,4775,12870,2289\n151,3,298,0.0,5490,4505,1074\n151,2,147,61.3,170,7930,2098\n151,3,298,1.4,5515,4490,195\n151,1,0,2.0,490,3765,1896\n151,3,298,0.6,5485,4510,1074\n151,3,298,1.8,5510,4490,1074\n151,1,0,0.0,490,3765,1743\n151,1,0,2.0,490,3765,275\n151,1,0,9.0,490,3765,223\n151,1,0,2.0,490,3765,84\n151,2,147,0.0,555,8050,363\n151,2,147,1.5,535,8025,1074\n151,3,298,0.8,5500,4500,1074\n151,1,0,26.0,490,3765,1024\n152,1,0,3.0,16395,12300,2098\n152,1,0,32.0,16395,12300,1080\n152,1,0,37.0,16395,12300,1188\n152,1,0,14.0,16395,12300,1170\n152,1,0,0.0,16395,12300,2253\n153,1,2,78.0,14960,8295,206\n153,1,0,51.2,11820,6170,2019\n153,1,1,382.0,11965,6185,1567\n153,1,3,267.3,12320,7315,1472\n153,1,0,154.2,12860,7885,575\n153,1,0,206.9,12055,7160,613\n153,1,2,25.0,14865,8265,1840\n153,1,2,62.2,14900,8280,112\n153,1,2,335.2,15425,8160,220\n153,1,3,0.0,12110,6020,1763\n153,1,3,224.7,11905,7435,1403\n153,1,2,53.0,14905,8285,1831\n153,1,3,225.2,11925,7440,2119\n153,1,1,558.0,12060,6830,1403\n153,1,3,880.5,12125,6050,1088\n153,1,1,577.5,11850,6765,1731\n153,1,1,0.0,12105,6005,1712\n153,1,1,382.0,11990,6215,329\n153,1,0,51.2,11900,6105,1509\n153,1,2,193.0,11720,7160,2313\n153,1,2,424.8,13575,7940,608\n153,1,0,221.3,12010,6915,575\n153,1,1,407.0,12095,6115,1486\n153,1,2,271.4,14690,8200,1854\n153,1,2,393.9,14395,8115,1854\n153,1,3,279.3,12165,6715,881\n153,1,0,119.3,12320,7340,575\n153,1,2,424.8,13575,7940,2244\n153,1,1,310.0,11900,7435,1814\n153,1,3,234.0,12025,7475,32\n153,1,0,155.2,12860,7890,578\n153,1,2,345.8,15240,8220,284\n153,1,1,307.0,11895,7435,1315\n153,1,0,10.0,12110,6110,1403\n153,1,2,417.8,13690,7965,206\n153,1,3,224.3,11920,7450,933\n153,1,2,71.0,14935,8295,2313\n153,1,1,537.0,12050,6235,1610\n153,1,2,356.8,15235,8220,565\n153,1,2,193.9,11720,7160,1735\n153,1,3,231.8,12020,7485,1778\n153,1,0,221.3,12045,7115,1200\n153,1,2,61.0,14905,8285,1200\n153,1,2,183.9,11715,7160,1676\n153,1,2,204.9,11720,7155,1735\n153,1,0,122.3,12285,7315,1472\n153,1,1,102.0,11905,7405,2312\n153,1,2,0.0,14510,8140,1422\n153,1,0,8.0,12130,6035,881\n153,1,0,155.2,12860,7885,1631\n153,1,2,192.9,11720,7160,2313\n153,1,0,102.0,12130,6950,284\n153,1,3,785.5,12330,5565,513\n153,1,2,193.9,11720,7155,788\n153,1,2,78.0,14950,8295,206\n153,1,1,337.9,11845,7460,1867\n153,1,3,927.8,12145,6015,94\n153,1,0,85.4,12130,6770,1012\n153,1,2,193.9,11720,7160,1486\n153,1,0,198.9,12090,7195,1053\n153,1,3,742.3,12035,6055,220\n153,1,3,267.3,12320,7315,1805\n153,1,3,278.6,12150,6760,1251\n153,1,1,93.0,11895,7425,2312\n153,1,2,209.9,11720,7155,1187\n153,1,3,264.3,12300,7505,1075\n153,1,2,190.6,11720,7160,2121\n153,1,2,32.0,14860,8265,781\n153,1,0,1.0,12065,6020,1805\n153,1,1,562.1,11870,6735,462\n153,1,2,83.8,14865,8265,1053\n153,1,3,236.0,12030,7480,575\n153,1,1,253.9,12045,6270,1245\n153,1,2,324.7,15090,8265,565\n153,1,2,254.3,14595,8160,1012\n153,1,0,128.5,12780,7835,608\n153,1,1,0.0,12105,6005,1734\n153,1,2,262.4,14680,8195,1854\n153,1,0,204.9,12065,7195,622\n153,1,0,6.0,12110,6025,1486\n153,1,1,372.0,12300,6530,1653\n153,1,0,0.0,12130,5985,1307\n153,1,4,0.0,12115,6025,247\n153,1,1,323.2,11925,7450,284\n153,1,1,349.7,11635,7405,1311\n153,1,0,337.9,12125,6030,94\n153,1,2,356.8,15255,8210,565\n153,1,2,83.8,14860,8265,462\n153,1,1,295.7,11840,7305,1731\n153,1,1,43.0,12345,6380,168\n153,1,3,278.0,12095,6855,2253\n153,1,3,925.4,12140,6015,247\n153,1,3,761.0,11785,6225,324\n153,1,1,539.0,12115,6085,2146\n153,1,1,115.0,11890,7385,1631\n153,1,1,324.2,11930,7460,1854\n153,1,3,274.7,12095,6870,613\n153,1,2,206.9,11720,7160,1347\n153,1,1,101.0,11895,7425,1405\n153,1,2,343.8,15250,8215,1640\n153,1,1,134.5,11940,7450,565\n153,1,2,279.4,14770,8230,2121\n153,1,0,104.0,12145,6980,220\n153,1,2,32.0,14860,8265,1058\n154,3,120,198.9,10215,465,1628\n154,1,0,41.4,10105,505,113\n154,3,120,198.9,10215,465,1628\n154,3,120,0.0,8855,95,641\n154,2,36,0.0,10740,5990,1763\n154,1,0,176.2,9740,530,641\n154,1,0,0.0,10115,500,113\n155,1,0,46.0,17420,16745,1445\n155,2,283,21.4,18735,11865,1225\n155,2,283,190.9,17880,16770,2093\n155,1,0,219.0,17415,16750,2023\n155,1,0,22.0,17420,16740,788\n155,2,283,190.9,17880,16770,1021\n155,2,283,190.9,17880,16770,281\n155,1,0,0.0,17410,16745,1053\n155,1,0,90.0,17410,16750,1771\n155,2,283,190.9,17880,16770,1896\n155,2,283,0.0,18740,11815,884\n155,2,283,190.9,17880,16770,1113\n155,2,283,190.9,17880,16770,788\n155,2,283,21.4,18735,11865,1805\n155,2,283,12.8,18715,11870,371\n155,2,283,190.9,17880,16770,788\n155,2,282,6.2,18750,11820,2246\n155,3,305,68.1,17710,16790,1931\n155,1,0,40.0,17420,16745,244\n155,2,282,0.0,18730,11820,537\n155,1,0,225.0,17420,16745,554\n155,2,283,190.9,17880,16770,1225\n155,2,283,21.4,18735,11865,1021\n155,1,0,41.0,17415,16750,1757\n155,2,283,190.9,17880,16770,1206\n155,2,283,190.9,17880,16770,494\n155,1,0,23.0,17415,16745,1300\n155,2,283,190.9,17880,16770,84\n155,2,283,21.4,18735,11865,1734\n155,1,0,56.0,17410,16750,340\n155,2,283,190.6,17870,16765,537\n155,2,283,236.3,17700,16780,1931\n155,2,283,190.9,17880,16770,788\n155,3,305,0.0,17635,17075,380\n155,1,0,52.0,17415,16745,768\n155,1,0,29.0,17420,16745,1628\n155,1,0,20.0,17415,16745,281\n155,1,0,11.0,17410,16750,2277\n155,2,283,21.4,18735,11865,1225\n155,2,283,190.9,17880,16770,1896\n155,2,283,0.7,18735,11820,537\n156,1,0,19.0,11670,445,1872\n156,1,0,26.0,11670,445,642\n156,1,0,0.0,11670,445,355\n156,1,0,9.0,11670,445,510\n156,1,0,58.0,11670,445,344\n157,1,259,0.0,14315,11830,1634\n157,1,103,0.0,14325,11810,166\n157,1,336,16.0,14330,11810,1027\n157,1,346,0.0,14330,11810,1841\n157,1,339,0.0,14325,11810,355\n157,2,52,0.0,15195,15925,289\n157,1,112,0.0,10740,16245,773\n157,1,315,0.0,14325,11810,1667\n157,1,222,0.0,14210,11980,2275\n157,1,0,0.0,14340,11805,2081\n157,1,69,0.0,14330,11795,1393\n157,1,336,0.0,14325,11810,1027\n157,1,80,0.0,14325,11810,184\n157,1,148,0.0,14340,11830,910\n158,1,0,60.5,9570,18840,628\n158,1,0,77.5,9050,18715,433\n158,1,0,18.5,9800,18620,324\n158,2,37,0.0,10470,13940,1079\n158,1,0,0.0,9770,18625,2088\n158,1,0,13.5,9795,18635,1700\n158,1,0,50.5,9400,18970,1805\n158,2,37,3.2,10485,14000,167\n158,1,0,76.5,9145,18720,2294\n158,1,0,29.5,9820,18685,501\n158,1,0,60.0,9570,18840,628\n158,1,0,31.5,9770,18540,2146\n158,1,0,45.5,9660,18630,2119\n158,1,0,62.5,9340,18900,1112\n158,1,0,46.5,9715,18585,1743\n159,3,119,0.0,10250,18440,1705\n159,1,0,30.0,17250,7220,522\n159,2,311,0.0,295,3495,406\n159,1,0,17.0,17250,7220,131\n159,1,0,0.0,17250,7220,497\n159,1,0,15.0,17260,7230,522\n159,1,0,29.0,17250,7220,497\n159,1,0,17.0,17250,7220,497\n159,3,144,0.0,10200,18470,402\n159,3,326,0.0,10185,18425,402\n159,1,0,10.0,17250,7220,1372\n159,3,306,0.0,10225,18405,1839\n159,1,0,0.0,17250,7220,745\n159,1,0,10.0,17250,7220,1827\n159,1,0,30.0,17250,7220,56\n159,1,0,0.0,17250,7220,1827\n159,1,0,4.0,17260,7230,131\n159,1,0,10.0,17250,7220,2084\n159,3,232,0.0,10215,18475,2005\n159,1,0,33.0,17250,7220,1372\n159,1,0,34.0,17250,7220,2084\n159,1,0,33.0,17250,7220,2084\n159,2,45,0.0,520,4395,2254\n159,2,44,0.0,6250,12095,743\n159,3,210,0.0,10260,18435,1368\n159,1,0,36.0,17250,7220,1169\n159,1,0,28.0,17250,7220,1169\n159,1,0,10.0,17250,7220,2084\n159,1,0,30.0,17250,7220,1169\n159,4,265,0.0,9935,18040,885\n159,1,0,49.0,17250,7220,1767\n159,1,0,30.0,17250,7220,1372\n159,1,0,0.0,17250,7220,2084\n159,1,0,17.0,17250,7220,1827\n160,2,222,0.0,15120,1860,379\n160,1,0,112.0,16940,2790,818\n160,1,1,5.0,15585,2005,24\n160,1,1,0.0,15585,2005,2014\n160,4,301,3.8,15535,2060,498\n160,4,301,152.1,13160,45,369\n160,1,0,40.0,16940,2790,2265\n160,1,1,112.0,15585,2005,1893\n160,2,223,0.0,13285,175,1591\n160,1,0,34.0,16940,2790,1342\n160,1,0,0.0,16940,2790,1839\n160,1,0,455.0,15585,2005,1616\n160,1,1,344.0,13805,1185,1373\n160,1,0,119.0,16940,2790,161\n160,3,265,0.0,12960,260,1954\n160,1,1,173.0,15395,2015,1893\n160,1,0,291.0,16295,2630,274\n160,1,1,450.0,13805,1185,2074\n160,1,1,373.8,13130,10,1814\n160,1,1,382.0,13805,1185,1497\n160,1,1,107.0,15585,2005,684\n160,1,0,313.0,16295,2630,1689\n160,4,301,0.0,15530,2055,1322\n160,4,301,4.0,15535,2060,1689\n160,1,0,313.0,16295,2630,238\n160,1,0,293.0,16295,2630,937\n160,1,0,394.0,16295,2630,2014\n160,1,0,24.0,16940,2790,498\n160,2,223,33.4,13290,250,1591\n160,1,1,109.0,15585,2005,818\n160,1,1,404.0,13805,1185,924\n161,1,0,189.0,19680,4420,1317\n161,2,22,0.0,19985,5075,1097\n161,2,21,0.0,19970,5205,103\n161,1,0,0.0,19980,4980,10\n161,2,21,0.0,19970,5205,103\n161,1,0,535.0,17575,8015,72\n162,2,1,0.0,16015,2635,922\n162,3,288,435.6,16010,2640,755\n162,3,288,349.5,16095,3020,6\n162,3,288,435.6,16010,2640,642\n162,2,0,348.0,16015,2635,1357\n162,3,288,435.6,16010,2640,1585\n162,3,288,435.6,16010,2640,1871\n162,3,288,435.6,16010,2640,1633\n162,3,288,435.6,16010,2640,510\n162,3,288,133.5,15995,2630,1074\n162,3,288,435.6,16010,2640,1416\n162,4,307,147.6,16295,2830,2184\n162,3,288,435.6,16010,2640,1667\n162,3,288,204.3,15995,2630,215\n162,2,1,719.2,16045,2620,2316\n162,2,0,3.0,16015,2635,345\n162,1,13,0.0,16020,2620,1849\n162,3,288,435.6,16010,2640,274\n162,2,2,52.0,16015,2635,1152\n162,3,288,435.6,16010,2640,1585\n162,3,288,435.6,16010,2640,287\n162,3,288,435.6,16010,2640,566\n162,3,288,435.6,16010,2640,286\n162,2,0,18.0,16015,2635,745\n162,3,288,435.6,16010,2640,1164\n162,3,288,435.6,16010,2640,1996\n162,2,2,0.0,16015,2635,843\n162,3,288,435.6,16010,2640,287\n162,3,288,435.6,16010,2640,642\n162,3,288,435.6,16010,2640,872\n162,3,288,435.6,16010,2640,1423\n162,3,288,435.6,16010,2640,1849\n162,3,288,435.6,16010,2640,1996\n162,2,0,338.0,16015,2635,242\n162,2,2,14.0,16015,2635,818\n162,3,287,0.0,16135,2965,1855\n162,3,288,435.6,16010,2640,872\n162,2,0,9.0,16015,2635,131\n162,3,288,435.6,16010,2640,1174\n162,3,288,435.6,16010,2640,230\n162,2,2,99.0,16015,2635,818\n162,3,288,435.6,16010,2640,238\n162,3,288,435.6,16010,2640,1164\n162,3,288,461.1,16020,2615,274\n162,3,288,435.6,16010,2640,345\n162,3,288,435.6,16010,2640,1152\n162,3,288,435.6,16010,2640,1991\n162,3,289,182.9,11665,1425,1596\n162,2,0,166.0,16110,2970,346\n162,3,288,435.6,16010,2640,131\n162,3,288,435.6,16010,2640,274\n162,3,288,435.6,16010,2640,1585\n162,3,288,435.6,16010,2640,238\n162,3,288,435.6,16010,2640,595\n162,2,0,14.0,16015,2635,345\n162,2,0,226.3,16120,3000,346\n162,3,289,0.0,16030,2650,238\n162,3,288,432.4,16010,2635,1164\n162,4,307,0.0,16035,2930,843\n162,2,2,112.0,16015,2635,839\n162,3,288,0.0,16275,2800,1494\n162,2,0,135.0,16015,2635,274\n162,3,288,435.6,16010,2640,818\n162,3,288,435.6,16010,2640,131\n162,3,288,435.6,16010,2640,917\n162,3,288,435.6,16010,2640,667\n162,3,288,435.6,16010,2640,642\n162,3,288,82.2,16130,2970,1855\n162,3,288,435.6,16010,2640,1152\n162,3,288,435.6,16010,2640,446\n162,3,288,435.6,16010,2640,595\n162,3,288,435.6,16010,2640,1839\n162,2,2,158.0,16015,2635,764\n162,3,288,435.6,16010,2640,510\n162,3,288,435.6,16010,2640,238\n162,3,288,435.6,16010,2640,667\n162,3,288,435.6,16010,2640,16\n162,2,1,247.0,16015,2635,80\n162,2,2,203.0,16015,2635,2149\n162,3,288,435.4,16010,2640,238\n162,3,288,435.6,16010,2640,595\n162,3,288,435.6,16010,2640,1849\n162,2,0,0.0,16015,2635,238\n162,3,288,435.6,16010,2640,1416\n162,3,288,435.6,16010,2640,1070\n162,3,288,435.6,16010,2640,1996\n162,2,0,16.0,16015,2635,1164\n162,3,288,435.6,16010,2640,16\n162,3,288,435.6,16010,2640,351\n162,2,2,43.0,16015,2635,287\n162,2,0,13.0,16015,2635,238\n162,2,2,96.0,16015,2635,294\n162,2,0,4.0,16015,2635,274\n162,3,288,435.6,16010,2640,238\n162,2,0,34.0,16015,2635,872\n163,1,0,0.0,12590,200,2090\n163,4,189,70.2,5605,5425,1243\n163,5,325,69.5,7055,6965,1151\n163,2,26,0.0,3260,4030,1846\n163,5,325,69.5,7065,6970,1151\n163,3,21,133.0,3930,4410,583\n163,3,21,0.0,1575,2700,445\n163,4,189,0.0,7955,7800,768\n163,2,26,2.0,3260,4030,84\n163,2,26,153.0,3265,4035,1954\n163,2,26,164.0,3265,4035,1247\n163,2,26,258.0,3260,4030,1167\n163,2,26,217.0,3265,4035,1984\n163,2,26,138.0,3260,4040,1171\n163,2,26,140.0,3260,4040,642\n163,3,21,112.0,3715,4315,1373\n163,2,26,267.0,3260,4030,1577\n163,3,21,258.4,3885,4395,583\n163,3,21,459.0,8005,7870,1305\n163,2,26,56.0,3260,4030,1148\n163,2,26,229.0,3260,4030,2278\n163,5,326,0.0,680,2175,1818\n163,2,26,246.0,3265,4035,1752\n163,2,26,233.0,3270,4035,1357\n163,2,26,60.0,3260,4035,80\n163,3,21,439.0,7380,7315,1349\n163,2,26,162.0,3265,4035,1747\n163,5,325,0.0,6930,6370,102\n163,2,26,88.0,3260,4035,839\n163,3,21,454.0,8010,7870,84\n163,4,189,0.4,6940,6375,1840\n163,3,21,374.0,6810,6065,1747\n163,2,26,269.0,3260,4030,1423\n163,2,26,246.0,3260,4030,182\n163,5,325,0.0,6930,6370,102\n164,1,0,31.8,18990,1920,371\n164,1,2,434.5,18910,1660,768\n164,1,0,93.0,18850,1950,1307\n164,1,2,213.7,18865,1710,252\n164,1,0,0.0,18990,1765,172\n164,1,0,113.0,18985,1925,371\n164,1,1,157.8,18845,2020,629\n164,1,0,63.4,18820,1975,629\n164,1,2,265.9,18895,1905,1239\n164,1,1,497.2,18915,1665,2029\n164,1,1,0.0,18890,1625,641\n164,1,2,0.0,18905,1640,2094\n164,1,1,432.7,18820,1820,371\n164,1,2,433.5,18905,1660,768\n164,1,2,84.2,18925,1690,1191\n164,1,2,84.4,18915,1685,886\n164,1,1,237.0,18885,2065,629\n164,1,1,240.4,18850,2000,1574\n165,1,0,27.0,5085,12210,50\n165,1,0,6.0,5085,12210,1660\n165,1,0,39.0,5085,12210,1099\n165,1,0,25.0,5085,12210,1653\n165,1,0,29.0,5085,12210,1188\n165,1,0,19.0,5085,12210,2171\n165,1,0,0.0,5085,12210,1567\n165,1,0,38.0,5085,12210,1436\n165,1,0,25.0,5085,12210,1653\n165,1,0,12.0,5085,12210,3\n166,2,298,16.7,12140,605,2259\n166,2,298,16.7,12140,605,1840\n166,2,298,16.7,12140,605,2259\n166,2,298,16.7,12140,605,788\n166,1,0,9.0,12130,610,1605\n166,1,0,0.0,12130,610,1053\n166,2,298,16.7,12140,605,2259\n166,1,0,0.0,12130,610,788\n166,1,0,0.0,12130,610,768\n166,1,0,3.0,12130,610,2259\n166,1,0,9.0,12130,610,21\n166,2,298,0.0,12150,610,2094\n166,2,298,16.7,12140,605,2259\n166,2,298,16.7,12140,605,2259\n166,2,298,16.7,12140,605,1841\n166,2,298,16.7,12140,605,2259\n166,2,298,16.7,12140,605,788\n166,2,298,16.7,12140,605,2259\n166,1,0,22.0,12130,610,1841\n166,2,298,16.7,12140,605,2259\n166,2,298,16.7,12140,605,768\n166,2,298,16.7,12140,605,2259\n167,1,2,213.0,5605,5860,456\n167,1,2,266.6,5575,5880,414\n167,1,1,654.4,5400,5650,2194\n167,1,2,141.6,5645,5935,658\n167,1,1,664.6,5360,5585,677\n167,1,2,362.0,5750,6095,944\n167,1,2,46.9,6015,5675,1157\n167,1,1,119.4,5475,6365,933\n167,1,1,485.2,5735,6065,1753\n167,1,1,162.2,5630,6375,977\n167,1,1,0.0,5640,5935,168\n167,1,2,61.5,5645,5765,220\n167,1,1,0.9,5640,5940,171\n167,1,1,70.1,5505,6060,746\n167,1,0,70.0,5735,6085,938\n167,1,1,604.2,5630,5550,178\n167,1,1,239.4,5635,5870,284\n167,1,1,346.5,5665,5950,1643\n167,1,0,60.0,5735,6110,1495\n167,1,0,108.0,5615,5945,1684\n167,1,1,623.2,5645,5545,1676\n167,1,1,307.2,5735,6090,423\n167,1,1,272.2,5730,6045,1667\n167,1,1,105.8,5490,6190,414\n167,1,1,458.6,5750,6015,512\n167,1,2,7.6,5985,5685,938\n167,1,2,348.6,5745,6025,938\n167,1,1,11.9,5610,5950,396\n167,1,1,192.3,5620,6105,608\n167,1,1,58.2,5505,6005,1431\n167,1,2,267.6,5575,5880,1200\n167,1,1,303.8,5735,6095,1302\n167,1,2,69.6,5645,5835,2047\n167,1,1,431.6,5640,5960,168\n167,1,1,430.5,5640,5955,1112\n167,1,1,31.5,5575,5975,2284\n167,1,1,52.5,5505,5995,746\n167,1,1,46.2,5505,6000,1300\n167,1,0,0.0,5615,5945,220\n167,1,0,55.0,5740,6100,1080\n167,1,1,620.2,5640,5550,206\n167,1,0,11.0,5590,5960,220\n167,1,0,106.0,5620,5950,171\n167,1,0,123.0,5640,5935,954\n167,1,1,263.2,5730,6040,1200\n167,1,1,271.2,5730,6035,2259\n167,1,1,13.1,5630,5945,1605\n167,1,2,265.6,5575,5880,1355\n167,1,0,43.0,5730,6060,938\n167,1,1,504.2,5735,5980,1034\n167,1,0,112.0,5650,5960,1445\n167,1,1,490.2,5745,6030,1080\n167,1,1,627.2,5650,5545,2289\n167,1,0,48.0,5735,6105,938\n167,1,1,767.2,5635,5895,1128\n167,1,2,31.0,6195,5570,220\n167,1,1,292.2,5750,6085,1925\n167,1,1,324.6,5745,6050,1753\n167,1,2,127.6,5630,5935,788\n167,1,1,672.6,5715,5730,1064\n167,1,0,106.0,5550,5960,2047\n167,1,0,67.0,5735,6115,1471\n167,1,1,620.2,5645,5545,2259\n167,1,1,648.2,5480,5680,660\n167,1,1,11.2,5615,5950,2047\n167,1,2,370.8,5755,6015,1650\n167,1,1,474.2,5745,6075,1925\n167,1,1,506.5,5735,5980,938\n167,1,2,12.6,6235,5565,626\n167,1,1,111.2,5475,6335,1508\n167,1,2,368.5,5755,6020,1302\n167,1,1,494.2,5755,6015,1629\n167,1,1,71.6,5500,6065,1300\n167,1,0,163.0,5635,5945,1605\n167,1,2,52.4,5845,5750,1141\n167,1,1,48.2,5505,6000,1422\n167,1,2,268.7,5575,5880,578\n167,1,0,51.0,5735,6090,1896\n167,1,1,220.2,5630,5900,220\n167,1,1,510.4,5685,5960,1753\n167,1,1,490.2,5750,6035,881\n167,1,1,262.2,5735,6035,1200\n167,1,2,0.0,6035,5660,933\n167,1,1,627.2,5645,5545,1438\n167,1,1,634.0,5695,5525,574\n167,1,1,425.9,5630,5935,658\n167,1,2,4.2,6005,5680,938\n167,1,2,9.6,6125,5600,220\n168,1,1,237.3,13005,9555,2096\n168,1,2,850.9,13055,9550,1570\n168,1,2,791.6,12895,9370,2048\n168,1,1,0.0,12975,9625,1960\n168,1,0,437.9,13010,9560,239\n168,1,2,826.5,13005,9480,101\n168,1,0,419.7,13010,9560,726\n168,1,1,903.0,12585,9560,41\n168,1,2,87.8,12990,9855,183\n168,1,1,117.3,12980,9555,84\n168,1,0,424.8,13000,9530,1340\n168,1,2,0.0,12905,9725,1960\n168,1,1,403.9,12860,9705,881\n168,1,1,840.3,12570,9550,2026\n168,1,1,431.3,12940,9690,1653\n168,1,0,0.0,12950,9690,881\n169,1,2,0.0,10345,3340,660\n169,2,50,110.5,15015,17460,1750\n169,1,2,149.7,12755,6980,1424\n169,1,5,0.0,12670,6820,1360\n169,2,52,113.4,15620,18175,414\n169,2,51,0.0,12600,18775,1479\n169,2,50,677.2,12550,18840,1165\n169,1,2,440.8,12800,7065,605\n169,2,53,257.8,16645,15700,1371\n169,2,53,167.7,16645,15750,878\n169,2,49,157.4,15535,18295,1750\n169,2,49,209.6,16445,18125,738\n169,2,49,0.0,12545,18825,2025\n169,2,48,409.8,12550,18830,1165\n169,1,2,436.8,12800,7065,881\n169,2,51,426.3,12480,18845,227\n169,1,4,0.0,12820,7215,1854\n169,2,52,362.2,16385,18170,1924\n169,2,48,0.0,12905,18760,1355\n169,2,51,12.8,12655,18635,993\n169,1,3,0.0,12770,6990,32\n169,2,51,483.3,11865,18910,881\n169,2,51,266.7,12700,18675,993\n169,1,5,833.4,12715,7020,247\n169,1,2,12.5,10290,3230,2146\n169,2,50,281.8,16695,15810,1371\n169,2,53,172.1,16645,15740,1550\n169,2,53,201.9,16560,15600,23\n169,2,50,467.9,13855,18360,1381\n169,2,53,0.0,13420,18695,2319\n169,2,52,191.2,17145,18065,374\n169,2,53,64.1,14985,17325,196\n169,2,53,8.7,13660,18470,212\n169,2,50,0.0,13595,18670,1750\n169,2,49,72.8,13840,18380,1715\n169,1,5,80.1,12620,6875,1307\n169,2,48,407.0,12550,18835,1165\n169,2,48,413.6,12550,18830,247\n169,2,52,0.0,13270,18705,1321\n169,1,0,0.0,10350,3335,1734\n169,2,53,272.2,16685,15810,1371\n169,2,52,398.4,15600,18215,295\n169,2,48,409.0,12550,18835,1165\n169,1,4,55.9,12880,7200,1700\n169,2,52,315.4,17240,17785,1715\n169,2,51,421.3,12475,18850,1771\n169,2,53,131.2,16535,16135,247\n169,2,51,489.4,11875,18930,1433\n169,1,6,0.0,12725,6985,2100\n169,2,51,421.3,12480,18850,2227\n169,2,52,705.2,12550,18830,1165\n169,2,48,157.6,14445,18535,1165\n169,1,5,72.7,12660,6910,188\n170,3,78,12.0,3695,15935,768\n170,2,79,56.8,1905,13260,1743\n170,2,77,0.0,1560,13595,1239\n170,8,116,584.5,13130,3575,479\n170,5,79,23.2,12955,8720,1152\n170,5,79,25.4,12960,8715,16\n170,3,78,5.0,3660,15955,1196\n170,2,76,0.0,1755,13540,788\n170,2,76,0.4,1755,13540,1840\n170,8,116,593.5,13140,3575,2210\n170,3,78,2.0,3660,15950,1743\n170,6,79,589.7,600,11985,946\n170,5,77,643.8,3910,16575,754\n170,8,116,0.1,12950,8700,340\n170,5,79,31.9,12980,8720,479\n170,5,79,28.3,12960,8720,1752\n170,3,78,0.0,3655,15955,1840\n170,5,80,0.0,1370,13505,1024\n170,8,116,612.8,13140,3575,1556\n170,3,81,0.0,3490,16750,2119\n170,2,77,643.8,3930,16555,754\n170,8,116,155.5,12925,8600,394\n170,8,116,0.3,12960,8705,479\n170,7,77,415.9,6255,17595,1369\n170,8,116,0.0,12950,8705,340\n170,5,80,551.2,3535,16035,754\n170,3,78,11.0,3695,15940,768\n170,5,80,462.0,3550,16035,1931\n170,5,79,0.6,12950,8720,1954\n170,5,79,7.6,12950,8715,1752\n170,5,79,0.0,12965,8720,1743\n170,4,78,420.6,5055,17110,84\n170,5,78,152.2,4300,17870,434\n170,3,78,11.0,3695,15940,433\n170,5,79,63.7,12965,8710,1556\n170,5,80,553.6,3520,16055,629\n170,5,79,41.5,12955,8715,347\n170,3,80,551.8,3540,16035,754\n170,8,116,575.6,13140,3570,1752\n170,8,117,0.0,13140,3575,1071\n170,1,0,0.0,13105,3525,1737\n170,5,79,2.0,12950,8720,1214\n170,3,78,647.0,3545,16025,1931\n170,8,116,0.3,12960,8705,479\n170,5,76,677.7,4285,17860,434\n170,3,78,670.2,3535,16035,629\n171,2,119,0.0,11335,6910,1853\n171,2,119,90.2,12000,8120,1646\n171,2,119,312.5,11990,8110,10\n171,2,119,123.5,12005,8125,2265\n171,2,119,122.5,11995,8120,1646\n171,1,0,0.0,11125,5905,102\n172,1,231,0.0,15930,1485,1513\n172,1,186,0.0,15825,860,762\n172,1,231,145.7,15840,1120,1513\n172,1,231,70.4,15890,1320,1513\n172,1,231,83.3,15885,1305,1513\n172,1,169,94.9,15825,810,1157\n172,1,231,182.4,15865,1095,1513\n172,1,0,0.0,15850,880,1309\n172,1,164,0.0,15830,860,762\n172,1,169,0.0,15825,950,791\n173,1,0,229.0,305,1440,881\n173,1,0,0.0,305,1440,1605\n173,1,0,399.0,305,1440,916\n173,1,0,245.0,305,1440,1743\n173,2,135,0.0,395,1190,1062\n173,1,0,240.0,305,1440,2119\n173,1,0,4.0,305,1440,112\n173,1,1,0.0,310,1440,391\n174,1,2,402.4,2500,1790,247\n174,1,2,0.0,2485,1800,1643\n174,1,0,336.3,2515,1780,662\n174,1,0,0.0,2510,1790,266\n174,1,0,355.5,2495,1780,1016\n174,1,2,417.0,2465,1795,881\n175,1,2,0.0,11470,675,1763\n175,1,1,0.0,12905,2160,662\n175,1,0,2.2,10625,745,1165\n175,1,1,20.5,12690,2905,366\n175,1,0,0.0,10615,740,1600\n176,1,0,391.0,15735,11260,1771\n176,1,1,62.0,15735,11260,2119\n176,2,318,0.0,15665,11260,1596\n176,1,1,165.0,15735,11260,2023\n176,1,0,353.0,15735,11260,518\n176,1,1,0.0,15735,11260,340\n176,1,0,0.0,15735,11260,310\n176,1,1,63.0,15735,11260,1404\n177,5,294,450.1,3440,12855,566\n177,1,3,174.0,315,8770,566\n177,5,294,120.2,1790,2900,294\n177,2,179,134.3,395,8755,1852\n177,5,294,0.0,1680,2870,238\n177,1,3,0.0,315,8770,2215\n177,5,293,280.6,2010,2920,895\n177,5,294,428.0,3430,12845,2204\n177,5,293,300.0,2190,2980,6\n177,5,294,0.0,1680,2870,595\n177,5,294,120.2,1790,2900,332\n177,6,314,0.0,3430,12845,2204\n177,5,295,0.0,2185,2985,6\n177,1,1,143.8,380,8765,1496\n177,5,293,282.8,2020,2925,895\n177,5,295,286.0,275,8590,1716\n177,5,293,298.7,2170,2990,6\n177,5,294,0.0,1680,2870,394\n177,5,294,431.4,3445,12840,2139\n177,1,0,176.4,390,8755,2053\n177,5,294,484.3,5065,7670,1670\n177,5,294,120.2,1790,2900,1664\n177,5,294,426.6,3465,12860,2139\n177,5,294,226.4,2170,2980,566\n177,5,295,248.5,355,8730,1716\n177,5,294,458.9,3395,12780,2139\n177,5,293,340.1,2230,2925,238\n177,5,295,248.5,355,8730,667\n177,5,295,248.5,355,8730,53\n177,5,293,0.0,2195,2975,6\n177,5,293,213.3,1650,2865,895\n177,5,294,120.2,1790,2900,555\n177,1,0,243.9,375,8765,1618\n177,1,3,304.0,3230,12940,1449\n177,5,295,248.5,355,8730,1169\n177,5,295,248.5,355,8730,191\n177,1,3,121.0,315,8770,1892\n177,5,295,198.6,3400,12785,2139\n177,5,294,450.1,3440,12855,1449\n177,5,294,477.3,3430,12595,2139\n177,1,0,172.3,385,8760,1618\n177,5,294,480.6,3415,12455,1444\n177,5,294,120.2,1790,2900,131\n177,3,227,0.0,3555,12830,2139\n177,5,294,0.0,1680,2870,595\n177,5,294,120.2,1790,2900,1618\n177,6,316,0.0,1790,2900,1664\n177,1,0,120.0,315,8770,39\n177,1,3,30.0,315,8770,165\n177,1,0,258.5,390,8760,191\n177,5,294,68.3,1880,2775,895\n177,5,295,248.5,355,8730,1747\n177,5,294,108.7,1860,2850,895\n177,5,293,280.0,1990,2885,895\n177,6,314,149.0,390,8765,1618\n177,5,293,211.4,1625,2875,895\n177,1,0,171.1,390,8755,1767\n177,5,294,466.9,3520,12755,2139\n177,5,294,470.8,3490,12735,2139\n177,5,293,217.6,1745,2860,895\n177,5,294,450.1,3440,12855,111\n177,5,294,64.9,1855,2850,895\n177,1,2,193.0,3560,12845,2204\n177,6,314,16.7,3415,12850,566\n177,1,1,1.0,315,8770,2053\n177,1,3,303.0,3210,12970,1994\n177,1,0,174.3,380,8760,1496\n177,5,293,211.3,1615,2870,895\n177,5,295,248.5,355,8730,1618\n177,5,294,0.0,1680,2870,1664\n177,5,294,120.2,1790,2900,566\n177,5,295,248.5,355,8730,1767\n177,1,3,348.0,3170,12940,555\n177,5,294,120.2,1790,2900,1076\n177,5,294,430.4,3440,12850,2139\n177,1,3,146.0,315,8770,2053\n177,5,293,213.5,1650,2865,705\n177,1,0,171.4,385,8760,1767\n177,5,295,285.2,235,8590,862\n177,5,295,248.5,355,8730,2053\n177,5,295,248.5,355,8730,1839\n177,1,1,5.0,315,8770,1767\n177,1,0,177.7,385,8765,1169\n177,5,294,120.2,1790,2900,1076\n177,1,1,64.0,315,8770,191\n177,5,294,120.2,1790,2900,2027\n177,1,1,154.6,375,8770,1169\n177,5,293,70.5,2065,2935,895\n177,5,295,248.5,355,8730,332\n177,1,3,164.0,315,8770,2287\n177,5,295,248.5,355,8730,885\n177,1,3,363.9,3425,12835,1994\n177,5,295,248.5,355,8730,745\n177,1,3,128.0,315,8770,667\n177,1,2,0.0,315,8770,165\n177,1,1,0.0,315,8770,1618\n177,5,294,431.6,3440,12850,2139\n177,5,294,0.0,1680,2870,238\n177,5,294,286.9,2255,2920,895\n177,1,3,303.0,1920,9655,2027\n177,6,313,398.3,205,8815,1852\n177,4,277,38.0,385,8765,191\n177,1,0,175.7,390,8760,2053\n177,4,277,0.0,70,8950,1618\n177,5,293,211.9,1635,2870,895\n177,5,295,248.5,355,8730,191\n177,1,0,123.0,315,8770,1618\n177,5,294,68.5,1890,2770,895\n177,5,295,306.0,395,8770,1767\n177,5,294,426.5,3460,12860,2204\n177,5,295,244.0,355,8750,1852\n177,1,1,56.0,315,8770,165\n177,5,294,120.2,1790,2900,240\n177,5,294,0.0,1680,2870,745\n177,5,294,120.2,1790,2900,745\n177,6,313,0.0,1785,2890,240\n177,5,294,484.3,5065,7670,566\n177,2,179,0.0,3475,12860,2204\n177,1,0,0.0,1030,9160,1624\n178,4,266,59.5,8575,10630,2057\n178,4,264,25.8,4965,14550,396\n178,4,265,40.8,4385,15925,2249\n178,4,267,129.1,10910,11895,805\n178,4,265,65.8,4385,15925,1445\n178,2,159,2.0,8570,10620,2057\n178,4,270,0.0,4390,15855,1256\n178,4,270,497.4,4385,15930,433\n178,4,264,452.5,5005,16720,168\n178,1,1,63.0,8095,9215,1225\n178,1,0,283.0,11265,12050,230\n178,4,264,321.6,3200,15775,1378\n178,4,265,466.9,8295,11070,2057\n178,4,266,351.7,8515,10705,1187\n178,4,266,25.2,8515,10705,885\n178,4,264,15.5,4960,14545,1225\n178,4,263,69.4,4375,15950,1445\n178,4,263,86.8,4270,15855,369\n178,4,268,170.4,7580,10430,748\n178,4,271,86.0,4385,15930,1684\n178,4,264,323.7,3200,15775,21\n178,4,266,0.0,8515,10705,2093\n178,4,264,105.1,4960,14550,1737\n178,4,263,0.0,4325,15750,1445\n178,4,264,332.4,3200,15775,1605\n178,4,264,9.8,4965,14540,369\n178,4,269,190.1,4880,14520,1085\n178,1,0,560.0,7175,10625,405\n178,4,268,473.0,4405,15850,310\n178,4,265,0.0,4330,15655,1445\n178,4,270,166.8,4010,15015,1799\n178,1,1,219.0,5045,13780,197\n178,4,271,0.0,4385,15930,178\n178,1,0,0.0,11265,12055,1425\n178,1,0,638.0,7175,10625,2284\n178,4,264,42.9,4960,14550,1113\n178,4,265,12.3,4385,15925,21\n178,4,271,3.1,4390,15930,1605\n178,4,265,477.0,8300,11090,1057\n178,4,265,5.1,4400,15745,227\n178,4,264,5.3,4965,14540,1378\n178,4,270,519.2,4385,15940,1027\n178,4,264,65.4,4960,14550,1605\n178,4,268,165.5,7580,10425,2093\n178,4,264,36.0,4960,14550,554\n178,4,264,94.7,4960,14550,886\n178,4,266,168.5,8240,11105,1720\n178,4,265,14.4,4385,15925,178\n178,4,266,0.0,8515,10705,1398\n178,4,267,164.6,10960,11820,868\n178,4,265,34.9,4390,15925,433\n178,4,268,165.4,7575,10425,1398\n178,1,1,118.0,8095,9215,2093\n178,1,0,300.0,11270,12055,1551\n178,4,264,338.4,3200,15775,21\n178,4,267,22.3,10910,11805,566\n178,1,1,97.0,8095,9215,355\n178,4,264,323.5,3200,15775,1378\n178,4,264,52.2,4960,14545,2029\n178,4,268,157.5,7575,10435,630\n178,4,267,22.4,10910,11810,339\n178,4,264,31.5,4960,14545,896\n178,4,265,192.9,5445,13300,1803\n178,4,271,10.9,4385,15930,2285\n178,1,1,0.0,8100,9215,1973\n178,1,1,173.0,5040,13780,396\n178,1,1,78.0,8095,9215,585\n178,4,271,29.3,4375,15915,1113\n178,4,267,237.8,10685,11750,862\n178,4,264,353.6,3475,15985,1391\n178,4,270,494.9,4380,15935,1021\n178,4,264,472.7,5060,16525,1398\n178,4,269,1.3,4270,15680,396\n178,4,265,466.4,8290,11075,2057\n178,1,1,60.0,8095,9215,1132\n178,4,264,20.8,4960,14545,874\n178,4,267,244.3,10625,11730,1020\n178,4,266,32.4,8515,10705,2302\n178,4,263,15.2,4425,15895,371\n178,4,267,0.0,10875,11840,885\n178,4,265,42.0,4385,15925,906\n178,4,268,277.2,5465,13485,453\n178,4,270,178.8,3505,14255,1643\n178,4,264,108.5,4960,14550,1737\n178,4,265,40.5,4385,15925,1475\n178,4,264,409.6,4415,16660,310\n178,4,267,262.8,10465,11640,534\n178,4,270,496.0,4385,15935,1132\n178,4,268,464.3,4415,15860,2068\n178,4,271,10.6,4385,15930,585\n178,4,267,266.6,10400,11615,1655\n178,4,264,0.0,4960,14545,793\n178,4,265,56.3,4385,15925,1622\n178,4,269,132.2,4960,14590,1085\n178,4,271,28.4,4385,15935,1431\n178,4,270,520.1,4385,15930,906\n178,4,270,534.5,4390,15940,1667\n178,4,264,126.1,4955,14640,279\n178,4,271,16.9,4385,15935,651\n178,4,264,16.9,4960,14545,846\n178,1,0,294.0,11265,12060,54\n178,4,268,164.9,7575,10430,1132\n178,4,265,10.5,4385,15925,451\n178,4,264,49.2,4960,14550,21\n178,1,1,113.0,8090,9215,339\n178,4,265,44.8,4385,15925,2093\n178,4,270,496.6,4385,15925,21\n178,4,264,485.9,5060,16525,1132\n178,4,263,41.0,4435,15870,227\n178,1,1,91.0,8095,9210,283\n178,4,267,119.8,10990,11910,1655\n178,2,159,0.0,8570,10620,492\n178,4,268,474.7,4420,15780,1684\n178,4,267,202.1,10910,11825,1712\n178,4,266,2.1,8515,10705,339\n178,4,265,473.9,8290,11070,492\n178,4,267,109.9,11005,11915,1425\n178,1,1,72.0,8095,9215,1398\n178,3,226,0.0,3425,15700,1378\n178,4,267,121.5,10965,11890,805\n178,4,267,34.3,10880,11845,914\n178,4,268,0.0,8560,10650,686\n178,4,265,521.4,8460,10880,566\n178,4,265,467.0,8295,11075,745\n178,4,269,0.0,4265,15675,2284\n178,4,269,13.5,4420,15895,2122\n178,4,271,26.6,4385,15930,1378\n179,1,24,0.0,18300,11480,721\n179,1,0,0.0,18400,11425,1854\n179,1,82,15.0,18440,11465,213\n179,1,82,0.0,18435,11445,1292\n179,1,72,0.0,18400,11425,1491\n180,1,0,200.0,8945,15305,2311\n180,1,0,7.0,7840,15950,721\n180,1,2,155.0,7625,15945,1650\n180,1,0,15.0,8135,15895,37\n180,1,0,193.2,8885,15305,1761\n180,1,0,246.9,10915,16075,959\n180,1,0,28.0,8245,15865,471\n180,1,0,20.0,8230,15875,990\n180,1,0,133.0,7745,16010,2013\n180,1,2,0.0,7595,16055,85\n180,1,0,82.0,7915,15980,2131\n180,1,0,43.0,8605,15735,149\n180,1,0,234.0,9420,15700,1290\n180,1,0,42.0,8510,15720,1761\n180,1,0,167.0,7745,16010,1637\n180,1,0,92.0,7745,16010,2292\n180,1,0,193.7,8940,15315,1989\n180,1,2,95.0,7960,15990,715\n180,1,0,18.0,8220,15890,1990\n180,1,2,125.0,7625,15945,1453\n180,1,0,55.0,8725,15745,877\n180,1,0,90.0,7745,16010,2175\n180,1,0,98.0,7745,16010,776\n180,1,2,102.0,7960,15990,500\n180,1,0,96.0,7745,16010,2286\n180,1,0,48.0,8615,15775,2013\n180,1,0,145.0,7745,16010,757\n180,1,0,14.0,8115,15890,1510\n180,1,2,5.0,7420,16120,2292\n180,1,2,7.0,7300,16080,2072\n180,1,0,97.0,7745,16010,790\n180,1,0,272.0,10890,16080,1922\n180,1,2,208.0,7625,15945,2251\n180,1,0,79.0,8070,15895,695\n180,1,0,193.5,8815,15260,1734\n180,1,0,7.0,7825,15955,270\n180,1,0,34.0,8360,15835,270\n180,1,0,106.0,7720,16065,459\n180,1,0,141.0,7745,16010,1709\n180,1,0,228.0,9420,15700,1801\n180,1,0,85.0,7855,15975,863\n180,1,0,100.0,7745,16010,1990\n180,1,0,92.0,7745,16010,1212\n180,1,0,57.0,8670,15740,1175\n180,1,0,4.0,7720,15985,695\n180,1,0,0.0,7705,15985,1990\n180,1,0,91.0,7745,16010,2024\n180,1,3,0.0,3280,14310,1877\n180,1,2,153.0,7625,15945,1080\n180,1,0,128.0,7745,16010,613\n180,1,0,295.0,10890,16080,471\n180,1,0,5.0,7725,15980,85\n180,1,0,96.0,7745,16010,1187\n181,1,191,14.0,2880,3385,2126\n181,1,191,20.0,2850,3340,1637\n181,2,140,55.0,2355,4145,776\n181,1,191,21.0,2845,3335,2292\n181,1,0,32.0,2985,5975,1575\n181,1,0,0.0,3025,6000,60\n181,1,191,18.0,2870,3295,1805\n181,2,140,0.0,2400,3775,400\n181,2,140,55.0,2315,4360,2058\n181,1,0,23.0,2985,5960,1632\n181,2,139,0.0,795,4075,1743\n181,1,0,4.0,2995,5970,415\n181,1,191,37.0,2875,3330,1060\n181,1,191,39.0,2865,3340,2045\n181,1,191,13.0,2895,3385,2126\n181,1,191,0.0,2845,3390,130\n181,2,140,60.0,2355,4240,273\n181,2,140,57.0,2360,3970,1841\n182,1,1,222.0,16515,13125,758\n182,1,0,47.6,16365,12915,941\n182,1,0,12.6,16855,12660,1457\n182,1,8,8.2,14030,17505,695\n182,1,1,252.7,16800,13030,695\n182,1,1,207.2,16435,13050,695\n182,1,1,197.6,16360,12905,571\n182,1,8,8.2,14030,17505,695\n182,1,0,50.7,16215,13100,185\n182,1,8,3.6,14100,17415,354\n182,1,0,38.3,16800,12685,663\n182,1,0,18.2,16880,12625,659\n182,1,6,0.0,12445,16695,1150\n182,1,0,17.0,16925,12740,941\n182,1,1,0.0,16170,12980,130\n182,1,0,10.0,16840,12670,1292\n182,1,1,226.5,16575,13145,1180\n182,1,8,0.0,14065,17430,695\n182,1,8,2.6,14090,17430,1457\n182,1,1,204.1,16385,13070,1457\n182,1,1,217.2,16455,13170,1457\n182,1,1,206.0,16405,13105,1888\n182,1,0,32.3,16985,12755,840\n182,1,0,0.0,16415,12895,705\n182,1,8,2.1,14080,17435,941\n182,1,8,2.1,14080,17435,1888\n182,1,1,220.4,16500,13100,1077\n183,1,2,0.0,8835,11495,392\n183,2,216,595.0,9620,5350,1142\n183,1,1,121.0,5855,8950,1630\n183,1,1,0.0,4900,9935,2307\n183,1,2,718.0,4880,9890,420\n183,2,216,144.0,4950,10190,2058\n183,2,216,542.0,10125,4875,273\n183,1,2,5.0,8930,11365,1630\n183,1,1,376.0,5565,8760,220\n183,2,216,147.0,4970,10245,938\n183,2,216,143.0,4970,10255,1302\n183,1,3,0.0,6605,7235,404\n183,2,216,89.0,4970,10270,790\n183,2,216,0.0,6440,8305,1960\n183,2,216,561.0,10360,4655,1792\n183,2,216,524.0,9945,5015,646\n183,1,0,0.0,4395,10400,420\n183,2,216,128.0,5030,10365,1269\n184,1,0,5.5,15950,17120,2045\n184,2,336,137.0,10460,6350,710\n184,1,0,0.0,15915,17100,2202\n184,2,336,103.0,14645,5700,2298\n184,2,336,113.0,14270,5840,1296\n184,2,336,117.0,14150,5850,1525\n184,2,336,100.0,14675,5695,1069\n184,2,336,134.0,10055,5795,810\n184,2,336,138.0,10340,6200,1567\n184,2,336,132.0,10005,5730,1124\n184,1,0,22.0,15925,17085,1089\n184,2,336,97.0,14770,5670,990\n184,1,0,21.5,15925,17085,973\n184,2,336,129.0,10005,5725,443\n184,2,336,52.0,15585,5455,1197\n184,1,0,4.5,15950,17115,973\n184,2,336,20.0,16400,5185,1024\n184,2,336,46.0,16285,5200,356\n184,2,336,50.0,16335,5190,796\n184,2,336,28.0,16535,5180,282\n184,2,336,153.0,10190,5990,1960\n184,2,336,141.0,10325,6190,1296\n184,2,336,5.0,16450,5180,1397\n184,2,336,144.0,10320,6180,2081\n184,1,0,26.6,15925,17110,1507\n184,2,336,177.0,9450,4850,1268\n184,2,336,49.0,16250,5215,121\n184,2,336,54.0,15900,5370,1245\n184,2,336,75.0,15630,5435,1542\n184,2,336,0.0,16700,5155,1725\n184,2,336,78.0,15620,5420,526\n185,1,77,37.0,8455,18535,1960\n185,1,128,12.0,10650,18165,817\n185,1,79,23.0,13060,19615,1112\n185,1,170,213.0,11805,12565,1024\n185,1,128,35.0,7960,18005,1693\n185,1,170,155.0,12110,11825,613\n185,1,23,71.0,13040,11865,961\n185,1,147,0.0,11995,12505,1825\n185,1,128,44.0,7850,17995,301\n185,1,170,151.0,12095,11900,1841\n185,1,128,26.0,10455,18140,1743\n185,1,128,176.0,8540,18055,613\n185,1,170,215.0,11905,12690,2056\n185,1,128,0.0,13495,18145,566\n185,1,79,13.0,12860,19945,2001\n185,1,128,201.0,12680,12000,1825\n185,1,170,142.0,12110,11975,915\n185,1,90,14.0,14585,16280,2119\n185,1,0,143.0,12095,11730,768\n185,1,147,79.0,11780,12500,1706\n185,1,90,34.0,10560,15705,1743\n185,1,79,13.0,13060,19615,1939\n185,1,147,83.0,11780,12490,1984\n185,1,79,1.0,13060,19615,2058\n185,1,23,57.0,13035,11865,915\n185,1,128,61.0,7855,18020,942\n185,1,147,7.0,11815,12550,1112\n185,1,128,129.0,8315,18070,1926\n185,1,128,63.0,7845,18040,961\n185,1,77,56.0,8385,18255,839\n185,1,128,56.0,7845,18000,913\n185,1,77,52.0,8395,18220,961\n185,1,147,84.0,11775,12485,2260\n185,1,128,52.0,7845,18020,1337\n185,1,23,0.0,13045,11860,2216\n185,1,147,45.0,11780,12505,1525\n185,1,77,0.0,10580,15520,710\n185,1,111,24.0,12110,11870,301\n185,1,128,11.0,10565,18655,2253\n185,1,0,86.0,12480,16865,613\n185,1,77,47.0,8385,18210,1319\n185,1,128,177.0,10500,18205,1960\n185,1,0,125.0,11855,12225,1825\n185,1,79,7.0,13060,19615,1337\n185,1,0,152.0,12095,11730,677\n185,1,128,113.0,8315,18070,1841\n185,1,111,0.0,12570,11760,1525\n185,1,90,76.0,11090,11810,1112\n185,1,90,0.0,14725,16230,677\n185,1,23,38.0,13040,11860,566\n185,1,90,15.0,14250,16240,567\n185,1,90,9.0,14360,16375,2260\n185,1,170,144.0,12105,11985,2081\n185,1,170,199.0,12100,11715,1409\n185,1,170,129.0,13030,12495,433\n185,1,128,11.0,14165,18140,1743\n185,1,0,119.0,11855,12225,2056\n185,1,147,33.0,11785,12505,2081\n185,1,128,41.0,7920,18010,50\n185,1,23,86.0,12650,12245,2056\n185,1,170,212.0,11785,12565,273\n185,1,77,121.0,12630,11910,1292\n185,1,90,64.0,11090,11780,1825\n185,1,77,76.0,8380,18240,399\n185,1,128,62.0,7725,17915,1693\n185,1,128,222.0,12595,11790,273\n185,1,13,85.0,11795,12620,1525\n185,1,90,15.0,14240,16240,2192\n185,1,23,70.0,13010,11875,1112\n185,1,77,38.0,8365,18215,1112\n185,1,23,73.0,13055,11860,140\n185,1,128,91.0,7850,17995,2268\n185,1,128,126.0,8310,18075,710\n185,1,23,83.0,12945,11895,1525\n185,1,77,121.0,12630,11915,271\n185,1,90,15.0,14260,16325,2058\n185,1,147,54.0,11775,12500,2056\n185,1,128,207.0,12670,12020,1024\n185,1,170,0.0,17505,17700,1333\n185,1,79,3.0,13060,19615,613\n185,1,128,207.0,12595,11805,271\n185,1,77,137.0,12645,11895,1825\n185,1,170,59.0,13045,12500,997\n185,1,170,15.0,17965,17960,915\n185,1,77,58.0,8385,18245,1637\n185,1,128,70.0,7705,17855,736\n185,1,77,73.0,8345,18225,1337\n185,1,77,146.0,12645,11900,2058\n185,1,77,141.0,12630,11920,961\n185,1,111,19.0,12115,11910,1725\n185,1,79,11.0,13060,19615,566\n185,1,147,69.0,11780,12500,273\n185,1,128,53.0,7850,18015,1805\n185,1,170,196.0,12105,12005,961\n185,1,13,77.0,11815,12730,399\n185,1,128,1.0,13230,18165,1841\n185,1,128,117.0,8315,18075,566\n185,1,128,105.0,8240,18020,2216\n185,1,0,153.0,12095,11730,1525\n185,1,111,9.0,12555,11690,1743\n185,1,128,164.0,8495,18040,2192\n185,1,79,18.0,12865,19855,2119\n185,1,111,14.0,12590,11765,1319\n185,1,79,0.0,13060,19615,961\n185,1,23,60.0,13045,11840,1706\n185,1,128,37.0,7980,18040,1514\n185,1,128,75.0,7735,17880,1583\n185,1,90,80.0,11085,11815,273\n185,1,128,230.0,12625,11845,2119\n185,1,170,200.0,12110,11885,140\n185,1,128,25.0,10545,18170,736\n185,1,170,207.0,12125,11855,1984\n185,1,128,66.0,7730,17900,567\n185,1,77,35.0,8385,18545,817\n185,1,0,0.0,10060,18005,1653\n185,1,147,76.0,11775,12500,399\n185,1,77,41.0,8375,18225,2216\n185,1,128,65.0,7725,17890,526\n185,1,111,8.0,12625,11850,140\n185,1,147,30.0,11770,12500,1112\n185,1,23,37.0,13060,11855,768\n185,1,128,37.0,7955,18015,526\n185,1,77,67.0,8375,18225,399\n185,1,90,55.0,10565,13375,273\n185,1,128,35.0,7950,18000,1047\n185,1,170,130.0,13020,12470,1825\n185,1,128,213.0,12615,11845,1520\n185,1,128,92.0,8240,18020,2058\n185,1,170,128.0,13025,12495,2081\n185,1,0,148.0,12095,11730,997\n185,1,13,0.0,12595,11790,121\n185,1,170,134.0,12705,12005,1150\n185,1,128,173.0,8525,18050,677\n185,1,0,123.0,11855,12225,1197\n185,1,23,111.0,13065,16360,710\n185,1,90,64.0,11090,11780,915\n185,1,128,37.0,7945,17990,920\n185,1,147,72.0,11810,12540,121\n185,1,170,129.0,13035,12485,2119\n185,1,170,133.0,13030,12480,915\n185,1,128,15.0,13410,18160,1150\n185,1,170,141.0,12105,12030,1024\n185,1,90,19.0,10555,16140,2268\n185,1,128,164.0,8490,18040,1319\n185,1,90,90.0,11090,11790,2268\n185,1,13,91.0,11950,12920,566\n185,1,0,113.0,11820,12295,1841\n185,1,13,74.0,11810,12680,1706\n185,1,111,3.0,12585,11795,273\n185,1,77,71.0,8380,18225,566\n185,1,128,235.0,12150,12355,2056\n185,1,77,144.0,12625,11920,2160\n185,1,90,30.0,10565,16110,566\n185,1,128,35.0,7905,18010,205\n185,1,0,136.0,12095,11730,140\n185,1,13,58.0,11810,12635,273\n185,1,170,216.0,11760,12930,2056\n185,1,170,213.0,11775,12565,121\n185,1,111,6.0,12605,11800,2160\n185,1,13,28.0,12565,11765,915\n185,1,90,85.0,11090,11800,1841\n186,1,0,0.0,895,8505,1944\n186,1,0,158.7,330,9045,433\n186,1,0,249.7,330,9045,1024\n186,1,0,142.7,330,9045,1693\n186,1,0,24.7,1475,8135,322\n186,1,0,157.7,330,9045,2081\n186,1,0,101.0,2795,7695,526\n186,1,0,169.7,330,9045,1997\n187,1,0,159.2,18585,15130,1743\n187,1,0,166.7,18375,15105,273\n187,1,0,217.4,18120,15080,2260\n187,1,0,0.0,18530,14940,273\n187,2,48,0.0,5880,7715,1842\n187,4,299,0.0,1510,240,2216\n187,3,300,0.6,1505,230,564\n187,4,301,1.0,18440,14850,1743\n187,4,301,0.0,18445,14845,2216\n187,4,299,2.2,1515,245,2216\n187,4,301,0.0,18460,14830,1112\n187,4,301,2.0,18455,14835,566\n187,4,301,0.0,18450,14840,273\n187,3,300,0.0,1505,240,198\n188,1,222,4.0,5785,5690,721\n188,1,159,393.0,8130,2595,677\n188,1,206,9.0,5785,5690,1089\n188,1,173,173.0,5695,5630,1175\n188,1,287,0.0,5685,5680,459\n188,1,201,0.0,5680,5690,2160\n188,1,159,94.0,5695,5705,636\n188,1,159,102.0,5695,5705,990\n188,1,172,22.0,5695,5705,1279\n188,1,288,0.0,5305,5475,75\n188,1,271,0.0,5785,5690,8\n188,1,222,0.0,5565,5795,70\n188,1,218,0.0,5450,5570,695\n188,1,261,0.0,5980,5650,560\n188,1,208,0.0,5695,5705,1187\n188,1,172,0.0,5695,5705,1187\n188,1,253,49.0,6050,5630,1654\n188,1,159,255.0,5250,5455,646\n188,1,96,0.0,5785,5690,356\n188,1,261,552.0,5880,5685,2045\n188,1,156,0.0,5785,5690,721\n188,1,28,0.0,5785,5690,658\n188,1,168,0.0,5975,5240,658\n188,1,22,0.0,5785,5690,1642\n188,1,172,62.0,5695,5705,301\n188,1,217,0.0,5700,5705,151\n188,1,191,0.0,5695,5705,2312\n188,1,173,0.0,5655,5455,1505\n188,1,159,341.0,5695,5705,566\n188,1,206,0.0,5785,5690,1815\n188,1,250,0.0,5715,5555,659\n188,1,159,337.0,5695,5710,1520\n188,1,166,0.0,5785,5690,2045\n188,1,173,241.0,5700,5670,2312\n188,1,172,69.0,5690,5705,2097\n188,1,206,57.0,5785,5690,2153\n188,1,217,39.0,5700,5710,768\n188,1,182,0.0,5275,5380,199\n188,1,173,196.0,5690,5670,356\n188,1,215,0.0,5685,5690,163\n188,1,197,0.0,5785,5690,695\n188,1,299,31.0,6045,5610,1255\n188,1,159,0.0,5240,5470,46\n188,1,178,0.0,5785,5690,961\n188,1,253,0.0,5990,5650,1124\n188,1,299,0.0,6045,5610,1117\n188,1,173,186.0,5720,5635,1734\n188,1,151,58.0,5695,5700,2175\n188,1,217,15.0,5700,5710,710\n188,1,151,0.0,5695,5705,1505\n188,1,196,0.0,3710,10805,143\n188,1,147,0.0,5695,5705,514\n188,1,144,0.0,5785,5690,1292\n188,1,0,0.0,5705,5710,721\n188,1,173,184.0,5685,5660,1642\n188,1,159,100.0,5695,5705,33\n189,1,0,21.0,4310,3055,1296\n189,1,0,11.0,3965,3525,759\n189,1,15,61.0,4330,3170,759\n189,1,15,0.0,3675,3645,997\n189,1,0,11.0,4210,3360,759\n189,1,15,189.0,3260,3520,756\n189,1,0,0.0,3955,3535,997\n189,1,0,104.3,4720,3305,162\n189,1,0,20.0,4420,3140,1414\n189,1,0,50.0,4440,3145,1337\n189,1,0,26.0,4485,3200,1926\n189,1,15,146.0,4230,3690,301\n190,1,24,0.0,17275,3200,1353\n190,1,202,0.0,17010,4985,1336\n190,1,293,0.0,17040,3200,1857\n190,1,202,32.2,17020,3150,505\n190,1,0,0.1,18470,6835,1912\n190,1,293,23.3,17980,4205,949\n190,1,357,0.0,17555,10300,1360\n190,1,290,0.0,17900,8890,808\n190,1,66,0.0,16990,3110,659\n190,1,318,0.0,18005,4225,290\n190,1,0,0.0,18365,7125,1912\n190,1,142,0.0,18625,6460,276\n190,1,344,0.0,18075,8045,1092\n190,1,20,0.0,18570,6815,840\n190,1,343,0.0,17690,3855,485\n190,1,288,0.0,17800,6040,712\n190,1,357,5.1,17145,10930,844\n190,1,9,0.0,18345,7140,663\n190,1,356,0.0,18075,5620,988\n190,1,307,0.0,17950,4215,982\n190,1,126,0.0,17945,4820,947\n190,1,349,0.0,17960,5870,841\n191,1,0,2.0,5615,10615,443\n191,1,0,158.0,6040,11410,1024\n191,1,0,78.0,5420,10340,1296\n191,1,0,16.1,5610,10635,1609\n191,1,0,12.4,5605,10645,1609\n191,1,0,0.0,5615,10615,1302\n191,1,0,1.0,5615,10615,1414\n192,1,317,0.0,12960,15730,646\n192,1,290,0.0,9190,15565,1332\n192,1,256,0.0,14805,15310,1637\n192,1,44,0.0,12570,11420,273\n192,1,1,0.0,12900,12990,1008\n192,1,0,0.0,13800,15025,1712\n193,2,241,0.0,430,17060,680\n193,3,294,0.0,7660,18255,1195\n193,1,0,0.0,6595,16665,176\n193,2,239,350.0,265,17110,873\n193,2,239,0.0,195,15085,65\n194,1,125,0.0,14465,5290,1630\n194,2,28,4.0,13090,11035,273\n194,2,27,0.0,13085,9565,2058\n194,3,154,0.0,19890,17610,1795\n194,1,110,0.0,14455,5345,255\n194,1,0,0.0,13700,12050,693\n194,2,27,229.3,13120,10760,1743\n194,2,28,0.0,13570,11675,1175\n194,2,28,1.0,13450,11535,2292\n195,1,312,0.0,5840,11955,410\n195,2,61,89.6,6225,18150,1968\n195,1,0,0.0,5815,12180,1073\n195,2,61,366.5,5890,11840,1712\n195,1,312,0.0,5840,11955,410\n195,1,0,0.0,5815,12180,1207\n195,1,312,0.0,5840,11955,410\n195,2,61,0.0,6445,18215,2012\n196,1,183,340.0,14345,12125,1984\n196,1,182,30.0,14345,12125,566\n196,1,183,15.0,14345,12125,613\n196,1,183,370.0,14345,12125,1828\n196,1,183,345.0,14340,12125,410\n196,1,182,0.0,14345,12125,400\n196,1,183,335.0,14340,12125,2056\n196,1,274,0.0,14340,12130,2216\n196,1,183,360.0,14345,12125,1100\n196,1,182,0.0,14345,12125,1743\n196,1,182,40.0,14345,12125,182\n196,1,182,45.0,14345,12125,1841\n196,1,183,30.0,14345,12125,2058\n196,1,182,45.0,14340,12125,1841\n196,1,183,15.0,14345,12125,400\n196,1,182,30.0,14345,12125,915\n196,1,0,0.0,11560,7595,410\n196,1,183,0.0,14340,12125,1637\n197,1,0,0.0,6705,1650,2119\n197,1,0,139.0,8665,735,2292\n197,1,0,154.0,8665,735,84\n197,1,0,2.0,6705,1655,1302\n197,1,0,136.0,8665,735,566\n197,1,0,116.0,8665,735,2256\n197,1,0,76.0,8665,735,1265\n198,1,221,0.0,11865,13670,1825\n198,1,165,0.0,11605,15250,1637\n198,2,215,739.2,14045,13675,106\n198,2,119,14.8,14015,13630,744\n198,2,353,72.8,13615,13155,58\n198,2,91,51.1,9635,9360,934\n198,2,213,238.7,9775,9810,2119\n198,1,205,7.0,14590,15215,1922\n198,1,304,56.0,9770,9890,1039\n198,2,91,59.6,9635,9360,60\n198,2,361,104.0,9545,6280,140\n198,1,76,0.0,11835,15560,2184\n198,2,285,0.0,13355,12865,58\n198,1,304,28.1,9810,9825,844\n198,2,213,238.7,9775,9810,1150\n198,1,120,23.3,1040,5240,2184\n198,1,205,0.0,14590,15215,1637\n198,1,207,16.0,7720,2810,613\n198,2,116,110.7,9370,1865,909\n198,2,116,66.0,9170,1810,301\n198,2,116,9.7,9010,1470,1869\n198,2,325,34.4,13615,13155,1000\n198,1,306,0.0,3540,9020,659\n198,2,132,0.0,9760,9880,2089\n198,2,325,0.0,13615,13160,1374\n198,2,215,0.0,14040,13675,60\n198,2,119,8.0,13700,13265,157\n198,2,215,804.5,14040,13670,106\n198,1,304,0.0,9125,9635,515\n198,1,198,0.0,11870,15880,2177\n198,2,196,38.8,10330,5020,2055\n198,2,355,0.0,9285,4330,1482\n198,1,304,25.0,9770,9890,613\n198,2,47,0.0,9345,4340,157\n198,2,215,814.7,14045,13670,1392\n198,2,116,26.0,9150,1535,1630\n198,1,210,0.0,11855,11850,273\n198,2,10,0.0,9830,9870,1283\n198,2,215,781.0,14030,13660,1392\n198,1,305,1.0,11475,15610,1922\n198,2,40,0.0,10245,5360,2239\n198,2,215,762.0,14045,13675,1115\n198,1,213,102.0,9960,6255,909\n198,2,291,0.0,9775,9855,322\n198,2,91,99.0,9635,9360,934\n198,1,74,0.0,11295,15795,1259\n198,2,116,126.0,9470,1905,2160\n198,1,348,0.0,15440,3545,198\n198,1,205,28.0,14590,15215,273\n198,2,83,0.0,9700,9905,1580\n198,2,116,24.7,9010,1470,541\n198,2,191,6.9,13735,13295,60\n198,2,91,14.8,9635,9355,30\n198,1,33,0.0,11860,15885,1418\n198,2,116,127.0,9470,1905,2256\n198,1,75,0.0,11870,15890,2177\n198,2,106,0.0,9800,9930,322\n198,2,361,0.0,9690,6110,987\n198,1,205,24.0,14590,15215,2160\n198,1,210,38.2,9870,11905,1009\n198,2,196,64.6,10670,4975,909\n198,2,44,0.0,9685,9840,322\n198,2,103,0.0,9720,9870,2132\n198,1,305,0.0,11475,15610,1175\n198,1,271,0.0,9475,6000,1175\n198,2,351,0.0,9795,9865,1390\n198,1,207,9.0,7720,2810,1188\n198,2,215,801.0,14045,13670,1392\n198,2,91,21.0,9635,9360,157\n198,2,196,39.6,10335,5030,1696\n198,2,116,29.7,9015,1470,60\n198,2,196,52.4,10420,4995,730\n198,2,213,151.7,9655,9875,1277\n198,1,292,0.0,11855,15890,1028\n198,2,116,13.0,8850,1430,1957\n198,2,119,29.9,14220,13935,1649\n198,2,10,9.6,9825,9865,888\n198,2,196,56.2,10595,4985,145\n198,2,119,27.0,14175,13870,106\n198,2,196,53.2,10540,4980,1837\n198,2,196,0.7,8615,6240,1696\n198,2,213,223.7,9705,9895,273\n198,2,196,1.2,8615,6245,1837\n198,2,191,97.7,13735,13295,60\n198,1,66,0.0,11875,15885,284\n198,2,191,97.3,13730,13290,1115\n198,2,129,0.0,9785,9920,693\n198,2,116,70.0,9170,1810,961\n198,2,196,58.3,10635,4985,204\n198,2,213,240.7,9820,9845,2164\n198,1,305,41.0,11475,15610,400\n198,2,116,14.0,8850,1430,831\n198,2,116,4.0,8850,1430,1577\n198,2,215,754.7,14035,13655,60\n198,2,353,0.0,13615,13155,1108\n198,2,119,0.0,13525,13060,821\n198,1,207,6.0,7720,2810,567\n198,1,207,208.0,9280,1795,145\n198,2,40,228.0,10785,4870,2295\n198,1,0,0.0,11865,15890,2177\n198,1,204,0.0,14965,3755,2045\n198,1,78,0.0,11805,15730,2184\n198,2,47,82.9,9340,4365,2224\n198,1,306,121.8,11870,15885,2177\n198,2,40,215.7,10860,4855,1374\n198,2,215,703.1,14040,13675,60\n198,2,119,7.9,13690,13265,1649\n198,2,116,3.0,8755,1420,752\n198,1,207,0.0,7720,2810,1188\n198,2,153,0.0,9665,9875,677\n198,2,213,235.7,9760,9790,566\n198,2,40,50.2,10240,5365,176\n198,2,304,372.5,9795,9875,469\n198,2,40,214.9,10805,4900,1623\n198,2,213,221.7,9705,9890,2058\n198,2,52,0.0,9785,9885,1039\n198,2,361,3.0,9590,6205,526\n198,1,302,0.0,8620,7615,1671\n198,2,76,149.8,9675,9830,322\n198,1,205,26.0,14590,15215,1112\n198,2,196,61.6,10650,4970,211\n198,2,155,1.9,9650,9850,883\n198,2,119,3.1,13585,13130,106\n198,2,155,0.0,9650,9850,883\n198,1,205,27.0,14590,15215,1277\n198,2,119,7.8,13630,13185,1108\n198,2,116,26.0,9150,1535,2160\n198,2,119,7.8,13635,13180,60\n198,1,348,92.0,15000,3840,1337\n198,2,119,10.5,13720,13280,60\n198,2,213,152.7,9655,9870,2160\n198,2,116,35.7,9150,1525,909\n198,2,213,234.7,9755,9795,776\n198,2,353,31.5,13620,13160,1897\n198,1,122,0.0,9750,9900,1124\n198,1,207,4.0,7720,2810,2318\n198,2,213,137.7,9785,9890,1337\n198,2,325,65.4,13615,13155,923\n198,2,191,62.7,13735,13300,1547\n198,2,116,21.5,9010,1475,730\n198,2,119,30.8,14255,14000,58\n198,2,78,227.4,9790,9915,213\n198,2,40,32.4,10265,5395,1630\n198,2,267,0.0,9780,9920,693\n198,2,256,0.0,14075,13715,444\n198,2,213,251.7,9800,9875,1337\n198,1,207,21.0,7720,2810,768\n198,1,304,2.0,9125,9635,1805\n198,2,116,1.0,8755,1420,1163\n198,2,196,45.3,10415,5010,145\n198,1,348,86.0,14935,3840,114\n198,2,213,235.7,9760,9795,1922\n198,2,116,110.4,9375,1870,541\n198,1,302,27.6,8510,5730,334\n198,2,47,60.0,9340,4355,415\n198,2,191,0.0,13775,13340,744\n198,2,47,33.1,9335,4330,819\n198,2,191,96.7,13735,13290,1392\n198,2,40,213.4,10835,4885,1374\n198,1,207,26.0,7720,2810,1188\n198,2,290,0.0,9720,9930,1039\n198,2,91,59.7,9640,9360,934\n198,2,270,0.0,14170,13845,909\n198,2,116,34.0,9150,1535,176\n198,1,213,0.0,9575,6265,1886\n198,2,91,0.0,9645,9350,1696\n198,2,355,65.0,9255,4240,1409\n198,2,116,32.9,9015,1470,60\n198,2,353,34.8,13620,13160,821\n198,2,196,0.0,8620,6240,106\n198,1,120,0.0,1230,5185,792\n198,2,119,30.8,14255,13995,60\n198,2,353,65.9,13615,13160,1897\n198,2,196,46.0,10415,5005,888\n198,2,270,27.3,14100,13750,1547\n198,2,116,6.0,8850,1430,566\n198,2,116,0.0,8755,1420,2116\n199,1,0,145.0,2125,6385,1319\n199,1,0,187.0,2185,6335,613\n199,1,0,139.0,2045,6490,2260\n199,1,0,121.0,2055,6450,736\n199,1,0,108.0,2040,6475,1725\n199,1,0,0.0,2145,6340,1525\n200,3,31,83.0,4145,1660,780\n200,3,31,66.0,4165,1630,218\n200,2,0,13.0,9025,820,567\n200,1,86,4.0,6115,1665,797\n200,1,58,86.4,4360,1625,1911\n200,3,31,16.0,6035,1580,1980\n200,1,58,25.4,4365,1650,1587\n200,3,31,86.0,4145,1660,2195\n200,3,32,2.0,9170,1420,2027\n200,1,87,0.0,8770,1490,2027\n200,2,9,1.0,9105,760,567\n200,1,24,0.0,7300,585,142\n200,2,0,0.0,9025,820,482\n200,3,32,0.0,8955,1535,677\n200,2,0,10.0,9025,820,677\n200,2,291,25.0,6145,1155,1926\n200,1,86,0.0,6115,1665,1293\n200,3,31,81.0,4160,1630,1911\n200,1,115,0.0,6115,1295,1968\n200,2,318,15.0,6465,1475,1207\n200,2,0,12.0,9025,820,567\n200,2,9,139.0,9400,835,515\n200,2,9,36.0,10320,1465,122\n200,1,22,0.0,6795,1140,353\n200,1,63,34.1,3485,1745,1968\n200,2,331,0.0,6290,1390,1639\n200,2,318,15.0,6465,1475,1293\n200,2,291,3.0,6145,1155,1639\n200,3,31,1.0,6035,1580,1293\n200,2,318,24.0,6465,1475,1207\n200,1,70,0.0,2935,3215,1437\n200,1,66,56.1,4360,1645,1587\n200,1,54,0.0,6080,385,2145\n200,2,9,63.0,10170,1625,1939\n200,1,29,0.0,4750,1170,1751\n200,1,63,67.3,4460,1890,142\n200,2,318,0.0,6465,1475,1293\n200,2,318,16.0,6465,1475,962\n200,3,31,112.0,4340,1805,1394\n200,1,63,0.0,4015,1930,2035\n200,2,9,22.0,9105,760,205\n200,1,28,0.0,6135,635,2184\n200,2,291,0.0,6145,1155,1150\n200,2,9,24.0,10170,1555,920\n200,1,71,77.4,6140,1220,2012\n200,2,331,1.0,6290,1390,1207\n200,3,31,73.0,4165,1630,151\n200,1,63,33.6,3480,1750,2145\n200,1,87,6.0,8770,1485,122\n200,2,9,22.0,10170,1555,205\n200,3,31,85.0,4145,1660,2195\n200,2,9,64.0,10170,1625,920\n200,1,67,20.0,8875,990,1669\n200,2,9,130.0,9400,835,2208\n200,3,31,86.0,4145,1660,700\n200,2,9,22.0,10170,1555,205\n200,2,9,43.0,330,1195,122\n200,1,58,55.4,4390,1705,1911\n200,3,32,7.0,9170,1420,2027\n200,1,67,0.0,9015,810,613\n200,1,25,51.1,6615,815,1394\n200,2,9,124.0,9400,835,1639\n200,2,318,0.0,6465,1475,797\n200,2,331,1.0,6290,1390,797\n200,2,9,59.0,10170,1625,205\n200,1,58,111.2,4710,1810,2012\n200,1,58,87.4,4390,1705,1911\n200,3,31,64.0,4160,1630,2195\n200,2,291,4.0,6145,1155,410\n200,2,9,45.0,10320,1465,122\n200,2,9,52.0,10320,1465,2208\n200,3,31,65.0,4160,1630,566\n200,1,20,325.0,6755,1220,410\n200,2,9,5.0,9105,760,2268\n200,1,71,87.1,6090,1195,2145\n200,2,9,22.0,9105,760,205\n200,1,20,0.0,6695,1400,1639\n200,1,25,46.1,6620,790,700\n200,2,291,4.0,6145,1155,410\n200,2,9,33.0,10170,1555,122\n200,2,9,64.0,10170,1625,205\n200,2,291,21.0,6145,1155,1751\n200,1,25,52.1,6620,790,1150\n200,2,318,1.0,6465,1475,1639\n200,1,122,0.0,6320,1380,1968\n200,1,21,0.0,6535,1260,566\n200,1,66,44.9,4340,1730,2145\n200,1,54,6.2,6125,370,732\n200,2,9,128.0,9400,835,1293\n200,1,70,0.2,2940,3215,1968\n200,2,318,0.0,6465,1475,1293\n200,2,9,28.0,10170,1555,566\n200,1,113,0.0,7885,140,1129\n200,1,70,35.8,2810,3170,1129\n200,2,331,3.0,6290,1390,1207\n200,1,20,483.4,6620,1215,2195\n200,2,318,0.0,6465,1475,1639\n200,1,86,238.0,4345,1670,2195\n200,1,100,0.0,4360,1665,1587\n200,2,9,0.0,9105,760,567\n200,3,31,0.0,6035,1580,797\n200,2,291,4.0,6145,1155,410\n200,1,70,21.2,3285,3255,1587\n200,2,9,0.0,9105,760,567\n200,2,9,0.0,9105,760,567\n200,2,331,1.0,6290,1390,410\n200,2,9,29.0,10170,1555,2027\n200,1,19,0.0,6480,1595,1293\n200,1,66,43.6,4335,1730,1968\n200,2,9,59.0,10170,1625,1939\n200,1,86,277.0,4350,1615,1408\n200,1,71,16.8,6115,1290,1968\n200,1,58,55.4,4360,1650,1911\n200,2,9,1.0,9105,760,567\n200,1,63,33.0,3465,1750,1968\n200,2,9,67.0,10170,1625,567\n200,1,66,0.0,4890,1855,2012\n200,1,67,17.0,8765,905,1207\n200,2,9,117.0,9400,835,1639\n200,1,22,22.0,6795,1150,1984\n200,1,58,0.0,4820,1815,1587\n200,1,71,17.1,6115,1295,1968\n200,1,71,0.0,6130,1150,732\n200,1,70,92.7,2195,3360,1437\n200,1,25,0.0,6410,1460,613\n200,2,9,2.0,9105,760,1984\n200,2,291,3.0,6145,1155,1639\n201,1,0,0.0,10005,3775,1666\n201,1,0,23.0,9550,3770,721\n201,1,0,23.0,9550,3770,1117\n201,1,0,5.1,9075,3765,335\n201,1,1,0.0,7960,3850,1491\n201,1,0,2.0,10005,3775,646\n202,7,340,0.0,14650,16330,2058\n202,1,0,0.0,15780,14590,1637\n202,5,143,0.0,18950,11385,1797\n202,4,91,0.0,12750,19065,613\n202,8,329,8.0,16980,11960,2175\n202,8,329,111.0,18435,11525,942\n202,7,341,382.4,15810,18130,2119\n202,2,200,0.0,16905,11950,1614\n202,8,329,20.0,16985,11915,915\n202,8,329,7.0,16995,11970,2216\n202,5,143,73.7,18065,11360,63\n202,8,329,2.0,17000,11975,2160\n202,7,341,0.0,14895,17120,1112\n202,8,329,154.0,18930,11410,2192\n202,3,24,56.0,15270,16885,658\n202,8,329,1.0,16995,11980,2216\n202,7,330,81.1,18295,12115,629\n202,7,339,0.0,15815,18125,2119\n202,8,329,65.0,17685,11665,1922\n202,8,329,89.0,18495,11430,63\n202,8,329,126.0,18440,11535,1831\n202,3,26,0.0,18665,11050,433\n202,7,341,48.5,14340,16235,273\n202,7,330,0.2,16820,13945,1150\n202,3,24,0.0,15130,17235,2216\n202,7,339,42.5,15730,18270,1009\n202,7,330,0.0,16820,13945,1743\n202,3,26,105.0,16870,11840,2307\n202,2,24,259.0,17025,11980,741\n202,8,329,0.0,16995,11975,2292\n202,8,329,490.1,18130,12975,915\n202,7,341,44.7,14325,16270,1805\n202,8,329,27.0,17075,11845,433\n202,3,26,84.0,16715,11355,1112\n202,2,291,383.3,16990,11975,883\n202,3,24,66.0,15365,17010,273\n202,2,46,0.0,14105,18335,1858\n202,3,24,13.0,15180,17155,2058\n202,7,339,43.1,15735,18265,725\n202,8,329,113.4,18325,11510,942\n202,3,26,49.0,17660,10565,1797\n202,8,329,103.0,18535,11425,295\n202,8,329,123.0,18435,11515,1302\n202,8,329,113.0,18420,11455,2292\n202,2,291,0.0,16970,11860,295\n202,2,42,0.0,15170,17115,2184\n202,2,24,265.0,16985,11900,733\n202,8,329,127.0,18455,11535,1863\n202,5,143,77.7,18245,11420,1112\n202,6,275,0.0,16815,13935,1743\n203,1,54,0.0,17605,5785,1841\n203,2,169,4.0,16140,11895,831\n203,1,43,0.0,17605,5780,1051\n203,1,355,0.0,16810,9745,1984\n203,1,296,0.0,18625,1325,1627\n203,2,169,13.0,16125,11890,915\n203,1,30,0.0,18625,1265,1637\n203,2,169,10.0,16240,11985,1984\n203,1,79,0.0,18630,1315,2177\n203,1,211,0.0,17615,5785,408\n203,1,292,0.0,18625,1325,1096\n203,1,0,0.0,18630,1330,1835\n203,1,56,0.0,17605,5775,1051\n203,1,178,0.0,18640,1305,1797\n203,1,258,0.0,17595,5780,1004\n203,1,65,0.0,17605,5785,408\n203,2,169,0.0,16145,11660,1743\n203,2,169,2.0,16130,11870,1743\n203,1,345,0.0,15555,8795,1984\n203,1,21,0.0,18655,5670,1630\n203,1,296,627.0,18625,1330,1627\n203,1,268,0.0,16695,9500,1039\n203,2,169,1.0,16140,11660,1637\n203,1,155,0.0,17545,5735,1008\n203,1,68,0.0,18600,1295,938\n203,1,273,0.0,15745,8940,204\n204,1,1,148.0,14650,1180,410\n204,1,1,143.0,14645,1160,1207\n204,1,1,150.0,14650,1180,797\n204,1,1,155.0,14660,1250,410\n204,1,1,145.0,14645,1160,1939\n204,1,1,155.0,14660,1250,797\n204,1,1,144.0,14645,1160,1939\n204,1,1,169.0,14740,1560,1926\n204,1,1,156.0,14675,1300,410\n204,1,1,150.0,14650,1180,205\n204,2,70,0.0,14735,1595,1743\n204,1,1,156.0,14675,1300,410\n204,1,1,154.0,14660,1250,410\n204,1,1,156.0,14660,1250,205\n204,1,1,165.0,14740,1560,1926\n204,1,1,152.0,14660,1250,1939\n204,1,1,0.0,14735,1590,780\n204,1,1,144.0,14645,1160,205\n204,1,1,151.0,14650,1180,797\n204,1,1,150.0,14650,1180,567\n204,1,1,150.0,14650,1180,797\n204,1,1,152.0,14660,1250,1939\n204,1,1,144.0,14645,1160,205\n204,1,1,169.0,14740,1560,797\n204,1,1,155.0,14660,1250,797\n204,1,1,147.0,14650,1180,1207\n204,1,1,151.0,14650,1180,410\n204,1,1,141.0,14510,1310,1926\n204,1,1,155.0,14660,1250,797\n204,1,1,144.0,14645,1160,567\n204,1,1,155.0,14660,1250,1939\n204,1,0,0.0,14630,1850,823\n204,1,1,144.0,14645,1160,1207\n205,1,0,181.4,17045,16660,1809\n205,1,2,58.1,19690,13330,1287\n205,1,0,162.2,17585,17040,520\n205,1,3,15.4,16925,16790,435\n205,1,1,40.5,17405,17060,1945\n205,1,0,0.0,16820,14870,318\n205,1,0,188.4,17045,16610,1969\n205,1,0,150.8,17650,17130,40\n205,1,1,29.5,17125,17035,1917\n205,1,0,107.9,17610,16915,1945\n205,1,1,12.3,16875,16705,725\n205,1,2,0.0,18730,14355,1287\n205,1,3,63.9,16580,16755,1790\n205,1,6,70.8,18850,16645,785\n205,1,6,164.0,17100,19655,1565\n205,1,0,94.6,17325,16525,1790\n205,1,0,141.2,17800,17215,1266\n205,1,0,163.2,17550,17005,1144\n205,1,1,142.4,16130,17025,523\n205,1,0,177.7,17105,16735,1906\n205,1,0,92.3,17255,16420,1082\n205,1,5,0.0,16715,16040,2317\n205,1,0,161.2,17595,17055,1794\n205,1,1,33.2,17180,17010,1543\n205,1,3,58.7,16630,17020,1969\n205,1,1,136.7,16085,16800,1790\n205,1,0,160.4,17605,17065,1917\n205,1,0,26.4,17615,14530,1082\n205,1,5,13.3,16895,16500,848\n205,1,3,34.3,17185,17085,1287\n205,1,3,0.0,16705,16155,59\n205,1,1,0.0,16850,16265,2161\n205,1,1,221.7,16220,16130,711\n205,1,1,67.9,17095,17685,1354\n205,1,0,77.7,17170,15895,1917\n205,1,6,0.0,17540,15070,1543\n205,1,1,39.0,17380,17040,1177\n205,1,0,120.5,17755,17155,785\n205,1,1,123.0,16145,17090,1144\n205,1,3,49.4,16965,17230,711\n205,1,6,0.9,17555,15100,785\n205,1,3,47.5,17050,17285,126\n205,1,1,114.4,16175,17380,1287\n205,1,0,214.6,16845,15895,520\n206,1,0,104.0,17885,1070,968\n206,1,0,108.0,17840,1070,1451\n206,1,0,81.0,17940,1060,968\n206,1,0,122.0,18185,1360,1890\n206,1,0,122.0,18185,1355,221\n206,1,0,87.0,17855,1060,1515\n206,1,0,0.0,15955,3225,1042\n206,1,0,79.0,17870,1095,2314\n206,1,0,105.0,17840,1065,357\n206,1,0,123.0,18160,1360,436\n206,1,0,218.0,18260,1205,1273\n206,1,0,214.0,18200,1245,1562\n206,1,0,91.0,17815,1060,1273\n206,1,0,90.0,17850,1075,1042\n206,1,0,213.0,18175,1265,476\n207,1,0,110.0,9270,16845,932\n207,1,0,60.0,9760,15295,233\n207,1,0,194.0,10505,14710,2174\n207,1,0,192.0,10455,14665,2099\n207,1,0,175.0,10645,15020,1184\n207,1,0,14.0,10540,14435,1883\n207,1,0,105.0,9415,16625,882\n207,1,0,114.0,9355,16995,2123\n207,1,0,15.0,10540,14435,1883\n207,1,0,128.0,9570,17045,502\n207,1,0,140.0,9735,16590,1673\n207,1,0,186.0,10340,14640,535\n207,1,0,94.0,9515,16580,1998\n207,1,0,64.0,9745,15405,547\n207,1,0,4.0,10675,14815,749\n207,1,0,94.0,9515,16580,1998\n207,1,0,77.0,9750,15930,79\n207,1,0,22.0,10230,14400,1184\n207,1,0,164.0,10235,15790,1161\n207,1,0,11.0,10605,14475,1153\n207,1,0,58.0,9760,15175,1677\n207,1,0,9.0,10655,14520,1802\n207,1,0,138.0,9770,16715,2304\n207,1,0,25.0,10205,14440,1184\n207,1,0,135.0,9725,16960,1883\n207,1,0,31.0,10170,14520,932\n207,1,0,88.0,9545,16465,1883\n207,1,0,133.0,9505,16935,1246\n207,1,0,30.0,10180,14520,1153\n207,1,0,126.0,9470,16970,1208\n207,1,0,103.0,9400,16545,1127\n207,1,0,38.0,10195,14420,2180\n207,1,0,105.0,9415,16625,770\n207,1,0,185.0,10340,14640,535\n207,1,0,120.0,9460,17035,2196\n207,1,0,168.0,10485,15235,2304\n207,1,0,206.0,10765,14985,2223\n207,1,0,85.0,9445,16330,1883\n207,1,0,72.0,9810,15810,2304\n207,1,0,0.0,10855,14890,2092\n207,1,0,0.0,10840,14870,1745\n207,1,0,204.0,10805,14725,1203\n207,1,0,148.0,9995,16245,527\n207,1,0,186.0,10340,14640,535\n207,1,0,182.0,10595,14855,1208\n207,1,0,85.0,9405,16230,749\n208,1,0,306.0,18745,2390,1759\n208,1,0,14.0,19135,3725,1759\n208,1,0,7.0,19135,3725,2110\n208,1,0,245.0,18530,2000,1246\n208,1,0,0.0,19135,3725,350\n209,4,32,126.6,17385,9330,2223\n209,6,265,64.2,10865,19145,352\n209,2,25,0.0,8320,18055,1626\n209,4,32,0.0,8345,18030,1626\n209,4,32,345.5,17390,9335,2223\n209,3,30,0.0,1040,7150,1626\n209,1,0,0.0,5680,16300,1793\n209,5,149,0.0,11365,18995,352\n209,6,265,0.0,10680,19070,219\n209,3,30,16.9,805,7125,1941\n210,1,1,0.0,3615,18700,948\n210,1,0,0.0,3510,16910,737\n210,2,17,0.0,5685,17320,948\n210,1,0,19.6,3515,16915,1516\n210,1,0,11.9,3515,16915,1695\n211,1,77,0.0,10880,5600,1177\n211,1,271,21.8,12110,5410,520\n211,1,271,0.0,11815,5460,1177\n211,1,0,9.1,10350,4415,1794\n211,1,328,0.0,12870,5520,520\n211,1,271,9.8,12205,5385,1806\n211,1,328,31.8,12085,5405,1220\n211,1,352,0.0,10760,6260,1028\n211,1,0,0.0,10865,4530,1220\n211,1,271,14.8,12370,5405,1806\n211,1,328,4.3,12860,5635,1906\n211,1,328,24.3,12365,5410,1806\n211,1,76,0.0,11095,5465,520\n212,2,46,0.0,15575,16065,794\n212,3,167,0.0,16930,18675,2148\n212,3,167,3.0,16935,18705,225\n212,2,46,0.0,15485,15645,214\n212,2,46,0.0,15515,16435,2128\n212,3,167,6.0,16960,18760,225\n212,3,167,32.0,16920,18665,1276\n212,1,0,0.0,19140,17095,1993\n212,2,46,0.0,15225,15345,1794\n212,2,46,0.0,15520,16270,571\n212,3,167,30.0,16970,18625,932\n213,2,36,0.0,3410,10445,1589\n213,1,0,27.4,1120,3620,59\n213,1,0,0.0,1145,3650,1488\n213,3,73,0.0,520,2510,1718\n213,1,0,28.3,1125,3620,1806\n214,1,0,196.0,13665,3650,2187\n214,1,0,221.0,13635,4060,48\n214,1,0,0.0,14345,2080,1793\n214,2,280,0.0,13555,7465,1929\n214,2,280,18.0,13550,7455,2008\n214,2,280,39.0,13550,7465,2168\n215,2,128,0.0,13530,18575,1626\n215,1,0,319.9,8820,16440,520\n215,1,0,0.0,17685,7180,1975\n215,3,198,0.0,17510,7450,1042\n215,2,129,0.0,13510,18600,460\n215,2,131,0.0,13475,18625,760\n216,2,52,0.0,1495,13900,771\n216,1,0,6.0,1580,13965,1273\n216,1,0,4.0,1570,13995,1246\n216,1,0,18.0,1455,13925,1087\n216,2,137,0.0,1580,13925,1273\n216,1,0,15.0,1460,13855,882\n216,2,52,35.0,1505,13870,547\n216,1,0,24.0,1380,13895,1710\n216,1,0,18.0,1460,13915,1087\n216,1,0,21.0,1445,13915,2180\n216,1,0,0.0,1570,14045,1273\n216,1,0,19.0,1465,13905,502\n216,2,52,42.0,1425,13875,771\n216,2,52,9.0,1500,13915,1759\n216,1,0,14.0,1495,13880,1087\n216,2,137,15.0,1580,14000,1802\n216,1,0,19.0,1455,13930,1087\n216,1,0,1.0,1565,13995,2272\n216,2,137,0.0,1580,13925,1273\n217,3,20,0.0,15095,3025,1019\n217,2,7,0.0,4895,4080,89\n217,3,17,0.0,15025,3005,1975\n217,4,149,0.0,15165,3100,1917\n217,2,185,0.0,15260,2780,1208\n217,3,45,85.4,15105,3135,2197\n217,3,45,49.6,15240,3145,2309\n217,2,271,0.0,17555,8085,1636\n217,2,59,0.0,14620,2765,107\n217,1,0,0.0,4460,745,337\n217,3,45,0.0,15265,3135,348\n218,1,0,69.0,12840,2250,2124\n218,1,0,14.0,12800,2775,2142\n218,1,0,290.0,11640,1830,557\n218,1,0,294.0,11600,1780,413\n218,1,0,148.0,12510,2175,2102\n218,1,0,291.0,11610,1785,1561\n218,1,0,56.0,12825,2270,2199\n218,1,0,0.0,12815,2785,1252\n218,1,0,144.0,12510,2175,618\n218,1,0,68.0,12845,2250,1993\n218,1,0,4.0,12770,2690,794\n218,1,0,293.0,11615,1795,1876\n218,1,0,185.0,12330,2270,2107\n218,1,0,223.0,11730,1790,517\n218,1,0,271.0,11630,1850,224\n219,1,0,62.0,5195,8465,2102\n219,1,0,93.0,5235,8380,857\n219,1,0,143.0,5105,8405,442\n219,1,0,80.0,5200,8390,857\n219,1,0,0.0,4520,8055,1440\n219,1,0,222.0,4190,7990,1776\n219,1,0,306.0,2690,6855,517\n219,1,0,297.0,2780,6610,1993\n219,1,0,94.0,5250,8380,2\n219,1,0,146.0,4685,8275,592\n219,1,0,310.0,2840,6615,325\n220,1,0,55.0,17075,13665,1102\n220,1,1,0.0,16580,14330,749\n220,1,1,64.0,16350,14160,1114\n220,1,1,72.0,16585,14355,655\n220,1,1,328.0,16435,14700,2174\n220,1,1,275.0,16800,14555,1208\n220,1,0,68.0,16700,14585,2124\n220,1,0,8.0,16675,13855,1153\n220,1,1,281.0,16700,14585,2124\n220,1,1,43.0,15790,14555,547\n220,1,1,281.0,16700,14585,2124\n220,1,0,5.0,16760,13890,1802\n220,1,1,97.0,16715,13790,882\n220,1,1,25.0,16320,14210,1312\n220,1,1,86.0,16645,13880,303\n220,1,1,11.0,16675,13895,303\n220,1,1,100.0,16675,13730,2148\n220,1,1,310.0,16490,15275,1902\n220,1,0,66.0,16580,14325,749\n220,1,0,37.0,17060,13695,749\n220,1,1,115.0,16755,14080,2174\n220,1,1,38.0,15745,14560,749\n220,1,0,49.0,17275,13490,1802\n220,1,1,71.0,16585,14425,1802\n220,1,1,46.0,15780,14535,502\n220,1,1,23.0,16360,14105,2196\n220,1,1,282.0,16090,14560,1993\n220,1,1,55.0,16105,14505,932\n220,1,1,34.0,16060,14515,770\n220,1,0,24.0,16775,13945,547\n220,1,0,36.0,17030,13735,749\n220,1,0,0.0,16720,14185,2142\n220,1,0,9.0,16680,13880,303\n220,1,1,10.0,16670,13895,2099\n220,1,0,68.0,16700,14585,2124\n220,1,0,13.0,16680,13880,627\n220,1,1,33.0,16080,14480,770\n220,1,1,17.0,16605,13950,2148\n220,1,0,53.0,17040,13725,2280\n220,1,1,91.0,16690,13770,1529\n220,1,0,7.0,16700,13890,1276\n220,1,0,3.0,16710,14005,967\n221,1,1,472.0,14240,14885,333\n221,1,1,2.0,14240,14885,1194\n221,1,1,62.0,14240,14885,967\n221,1,1,495.0,14240,14885,967\n221,1,1,0.0,14240,14885,1644\n221,1,1,11.0,14240,14885,1194\n221,1,0,0.0,13960,16655,725\n221,1,0,209.0,14515,14760,1644\n221,1,1,16.0,14240,14885,488\n221,1,1,56.0,14240,14885,801\n221,1,0,216.0,14515,14760,727\n221,1,1,19.0,14240,14885,584\n221,1,1,9.0,14240,14885,967\n221,1,1,451.0,14240,14885,333\n222,1,0,4.0,5655,6255,1208\n222,1,0,3.0,5635,6245,1745\n222,1,0,1.0,5625,6245,1677\n222,1,49,167.0,1210,6595,1015\n222,1,49,0.0,1140,6545,2124\n222,1,49,202.0,1385,6680,350\n222,1,0,0.0,5635,6395,1521\n222,1,49,216.0,1365,6600,1153\n222,1,49,0.0,1140,6545,2124\n222,1,49,166.0,1210,6595,1015\n222,1,49,356.0,1025,5940,771\n222,1,49,0.0,1140,6545,2124\n222,1,49,179.0,1275,6665,1184\n222,1,0,4.0,5705,6255,1993\n222,1,49,221.0,1330,6600,547\n223,2,30,15.4,13675,11170,1473\n223,4,165,21.1,5880,2680,713\n223,1,6,0.0,12570,13320,2123\n223,2,30,38.9,11250,18480,1101\n223,4,165,20.3,5870,2680,520\n223,1,18,0.0,13210,15215,1541\n223,2,30,39.4,11235,18490,1285\n223,2,30,40.4,11245,18490,1285\n223,1,12,178.2,17660,13950,1275\n223,2,30,0.0,13280,5225,1517\n223,2,30,26.2,12375,15720,1516\n223,1,12,107.7,18330,13095,592\n223,1,12,164.3,17315,14255,2218\n223,1,0,0.0,12995,14185,596\n223,4,165,0.0,5890,2720,711\n223,2,30,39.0,11250,18485,1285\n223,4,165,274.8,5015,2745,732\n223,3,72,0.0,12990,13385,1334\n223,1,13,0.0,12735,17875,1138\n223,1,12,4.4,17285,14265,517\n223,4,165,12.1,5830,2740,316\n223,3,69,0.0,11805,9430,2043\n223,1,4,0.0,12990,14130,925\n223,1,12,0.0,17220,14330,857\n223,1,5,0.0,13820,9910,1134\n223,4,165,62.5,5705,2770,794\n223,1,12,389.4,12010,18210,1866\n223,4,165,277.7,4995,2825,1028\n223,1,8,0.0,13810,12235,1280\n223,1,7,0.0,14210,12870,618\n224,1,17,118.8,4575,3365,536\n224,1,98,0.0,5970,545,835\n224,1,2,62.8,4860,1970,1354\n224,1,2,0.0,5305,1710,1446\n224,1,7,0.0,7405,725,1588\n224,1,16,0.0,8580,285,737\n224,1,28,0.0,6530,17745,412\n224,1,2,0.5,5300,1730,1103\n224,1,2,33.2,4935,2375,348\n224,1,16,559.4,5525,280,1588\n224,1,0,0.0,5910,550,1695\n224,1,2,66.3,4920,1815,771\n224,1,2,12.9,5335,1930,2016\n224,1,17,0.0,4730,2340,419\n224,1,17,93.3,4445,3620,2217\n224,1,2,20.5,5215,2020,794\n224,1,2,38.5,4860,2445,1794\n224,1,29,0.0,8590,290,2217\n224,1,40,0.0,5520,1220,2315\n224,1,2,24.1,5170,2125,1028\n224,1,28,61.0,6065,17260,99\n225,1,2,149.0,7135,19585,981\n225,1,0,126.1,2215,15395,2223\n225,1,0,122.1,2215,15395,1910\n225,1,0,288.1,2215,15395,180\n225,1,1,47.0,3915,16550,1910\n225,1,2,49.0,6150,18940,2196\n225,1,2,0.0,6150,18940,1402\n225,1,1,0.0,3565,16445,1983\n225,1,2,5.0,6150,18940,1759\n225,1,0,30.9,285,15920,1343\n225,1,0,0.0,275,15940,1275\n225,1,0,125.1,2215,15395,325\n225,1,0,133.1,2215,15395,890\n226,3,216,0.0,11920,14565,1637\n226,1,73,0.0,6780,17785,576\n226,4,269,0.0,12650,13710,771\n226,1,0,0.0,12225,19045,1637\n226,4,269,283.7,12605,14270,1637\n226,2,199,0.0,13605,19525,1456\n227,3,156,0.0,2600,14685,1589\n227,1,0,221.5,3710,12375,1289\n227,4,177,1186.1,4470,19650,1537\n227,4,176,0.0,5495,12000,1937\n227,1,0,0.0,3130,13130,584\n227,3,153,0.0,4025,19350,1760\n227,2,110,0.0,2515,15975,656\n227,4,176,493.7,2570,14095,2177\n227,5,227,0.0,3210,14220,882\n227,4,177,0.0,5500,12010,1501\n227,4,177,995.5,3835,12315,801\n228,2,227,50.0,8145,13310,2301\n228,2,227,68.0,7965,13220,711\n228,2,227,64.0,7945,13310,711\n228,2,227,64.0,7940,13320,711\n228,2,227,41.0,8325,13205,1806\n228,2,227,45.0,8390,13290,543\n228,2,227,50.0,8150,13310,2301\n228,2,227,70.0,7830,13125,2179\n228,1,0,0.0,7590,13130,932\n228,2,227,115.0,7645,14355,2\n228,2,227,9.0,8305,13200,1969\n228,2,227,66.0,7975,13270,1885\n228,2,227,122.0,7535,14290,1177\n228,2,227,0.0,8220,13330,2102\n228,2,227,109.0,7615,14310,1588\n228,2,227,68.0,7980,13235,711\n228,2,227,121.0,7580,14320,59\n229,1,156,235.0,14810,11570,1993\n229,1,120,67.0,17015,11095,623\n229,1,107,69.0,11340,17295,1228\n229,1,177,0.0,11650,17120,1902\n229,1,107,85.0,11860,17205,1084\n229,1,156,180.0,14090,10440,1665\n229,1,136,76.0,7105,16380,2101\n229,1,121,0.0,14975,12095,1998\n229,1,148,51.0,140,12345,1868\n229,1,156,277.0,15015,11910,882\n229,1,155,46.0,12065,17195,189\n229,1,147,31.0,11970,17160,2231\n229,1,107,77.0,11760,17120,1636\n229,1,156,13.0,14715,12015,1883\n229,1,120,789.0,11990,17225,547\n229,1,147,58.0,11675,17195,1456\n229,1,156,51.0,14105,11540,350\n229,1,156,0.0,13750,13820,749\n229,1,156,21.0,15015,11880,2110\n229,1,156,100.0,12920,10765,225\n229,1,120,55.0,16910,11175,1593\n229,1,23,309.0,11340,17735,890\n229,1,107,35.0,11430,17750,2123\n229,1,79,0.0,12260,17015,1127\n229,1,120,15.0,15580,11850,1729\n229,1,107,40.0,11425,17850,953\n229,1,156,174.0,13945,10345,552\n229,1,148,164.0,530,14165,953\n229,1,120,143.0,17840,12120,1900\n229,1,156,677.0,12375,16785,1820\n229,1,120,113.0,17425,11500,117\n229,1,79,329.0,11925,17080,2174\n229,1,16,160.0,11890,17085,2174\n229,1,120,143.0,18395,12340,1802\n229,1,120,225.0,15450,12150,953\n229,1,177,74.0,11730,17175,1456\n229,1,37,0.0,12055,17220,953\n229,1,107,82.0,11825,17220,948\n229,1,136,90.0,6855,16400,953\n229,1,212,0.0,11855,17390,1219\n229,1,107,70.0,11395,17285,1356\n229,1,121,34.0,15830,10950,932\n229,1,148,240.0,390,12815,699\n229,1,212,25.0,11155,17680,2223\n229,1,148,35.0,300,12130,79\n229,1,156,64.0,13790,11300,552\n229,1,121,114.0,15435,10740,1526\n229,1,120,199.0,16515,12395,372\n229,1,121,204.0,14825,12020,2142\n229,1,121,41.0,16055,11145,749\n229,1,127,0.0,19290,18320,1883\n229,1,0,8.0,11475,17205,766\n229,1,156,20.0,15035,11950,2110\n229,1,120,54.0,16985,11140,1883\n229,1,156,117.0,12575,10445,2196\n229,1,107,69.0,11340,17295,1228\n229,1,136,33.0,7635,16885,890\n229,1,136,86.0,6940,16290,1235\n229,1,120,23.0,15905,11560,1883\n229,1,156,82.0,13380,11105,1589\n229,1,44,316.0,11850,17250,1312\n229,1,120,80.0,17200,11295,2196\n229,1,136,180.0,8515,17530,1235\n229,1,136,140.0,6995,17615,1208\n229,1,16,181.0,11805,17100,1745\n229,1,121,74.0,16155,10085,2092\n229,1,136,0.0,8175,17450,2180\n229,1,135,57.0,11440,18225,770\n229,1,136,27.0,7855,16985,2223\n229,1,120,800.0,11895,17245,1084\n229,1,23,255.0,12005,17190,2123\n229,1,108,14.0,12020,17080,1589\n229,1,156,264.0,15000,11665,981\n229,1,156,252.0,14810,11625,1820\n229,1,177,293.0,11305,17850,1356\n229,1,112,6.0,11425,17690,953\n229,1,177,64.0,11390,16830,2304\n229,1,109,2.0,11975,17255,1084\n229,1,44,3.0,12260,16925,1194\n229,1,136,105.0,6625,16885,945\n229,1,156,147.0,13405,10115,1770\n229,1,37,10.0,11900,17250,948\n229,1,232,0.0,11315,17560,2223\n229,1,23,282.0,11650,18515,1593\n229,1,110,12.0,12060,17110,1910\n229,1,136,136.0,6850,17295,1868\n229,1,177,269.0,11430,16975,749\n229,1,148,0.0,3810,11480,2170\n229,1,156,593.0,13630,18515,2148\n229,1,147,13.0,11970,17175,2123\n229,1,121,31.0,15800,11030,890\n229,1,148,171.0,540,13875,2196\n229,1,147,12.0,11975,17175,1084\n229,1,136,93.0,6775,16455,945\n229,1,177,5.0,11400,17290,79\n229,1,121,203.0,14860,12010,527\n229,1,120,7.0,15320,11840,1228\n229,1,148,158.0,325,14045,117\n229,1,212,217.0,10635,17350,189\n229,1,212,245.0,11185,18005,1219\n229,1,120,113.0,17425,11500,117\n229,1,156,266.0,15030,11685,1820\n229,1,148,27.0,325,11945,2148\n229,1,23,167.0,12215,16955,1883\n229,1,44,0.0,12260,16920,653\n229,1,121,79.0,16435,9805,749\n229,1,177,309.0,11570,17450,1593\n229,1,107,20.0,11615,17610,1526\n229,1,37,198.0,8815,17375,1677\n229,1,121,71.0,16080,10200,612\n229,1,112,27.0,11795,17205,547\n229,1,156,257.0,14920,11650,2148\n229,1,120,143.0,18395,12340,1802\n229,1,121,52.0,16015,10580,1770\n229,1,120,0.0,15030,12070,527\n229,1,156,261.0,15180,11625,2291\n229,1,121,171.0,14725,11630,1868\n229,1,136,62.0,7045,16440,2101\n229,1,247,0.0,12050,17270,1608\n229,1,136,53.0,7490,16735,1998\n229,1,212,45.0,12295,18480,766\n229,1,23,306.0,11205,17965,2223\n229,1,127,0.0,19290,18320,1883\n229,1,148,17.0,365,11715,527\n229,1,212,58.0,11365,17255,325\n229,1,148,193.0,590,13330,1993\n229,1,110,7.0,12060,17220,953\n229,1,148,49.0,170,12355,1456\n229,1,147,52.0,11720,17185,948\n229,1,136,116.0,6495,16995,1127\n229,1,120,92.0,17335,11450,1993\n229,1,177,25.0,11360,16910,2223\n229,1,121,206.0,14805,12105,1900\n229,1,147,69.0,11890,17130,948\n229,1,58,43.0,9895,18710,1185\n229,1,212,2.0,11790,17475,1102\n229,1,121,29.0,15825,11245,502\n229,1,120,147.0,17530,11665,1993\n229,1,23,8.0,11875,17245,1084\n229,1,109,11.0,12020,17075,2174\n229,1,37,189.0,8975,17380,1208\n229,1,148,46.0,240,12290,1084\n229,1,156,123.0,12805,10325,766\n229,1,225,0.0,12040,17105,97\n229,1,212,57.0,11375,17265,1219\n229,1,212,229.0,10730,17745,381\n229,1,136,59.0,7220,16535,953\n229,1,37,256.0,8910,17790,79\n229,1,119,0.0,11995,17280,953\n229,1,136,162.0,7640,17535,1526\n229,1,147,20.0,11975,17160,2231\n229,1,148,772.0,11960,17070,1589\n229,1,120,796.0,11985,17315,953\n229,1,184,300.0,12195,16715,2223\n229,1,107,90.0,11880,17230,1998\n229,1,16,220.0,11650,17195,890\n229,1,177,288.0,11340,17690,552\n229,1,177,69.0,11750,17040,1161\n229,1,121,181.0,14965,11650,2196\n229,1,147,44.0,11855,17240,932\n229,1,120,111.0,17365,11500,2223\n229,1,147,28.0,11975,17175,303\n229,1,136,4.0,8180,17305,953\n229,1,107,18.0,11635,17575,1127\n229,1,0,0.0,11430,17415,1102\n229,1,184,305.0,11630,17200,1521\n229,1,148,195.0,610,13605,801\n229,1,212,225.0,10630,17795,2110\n229,1,121,45.0,15965,10855,623\n229,1,136,173.0,8155,17490,953\n229,1,148,170.0,645,13920,259\n229,1,148,33.0,340,12105,135\n229,1,156,128.0,12935,10290,502\n229,1,108,0.0,11880,17230,948\n229,1,107,6.0,11915,17260,1184\n229,1,148,278.0,655,10985,1208\n229,1,177,245.0,12050,17090,2148\n229,1,156,154.0,13500,10160,1665\n229,1,177,82.0,11820,17225,971\n229,1,156,0.0,13750,13820,1883\n229,1,156,281.0,14835,12010,1745\n229,1,147,0.0,12035,17110,953\n229,1,156,68.0,13750,11295,1759\n229,1,121,73.0,16130,10100,953\n229,1,136,11.0,8355,17300,2110\n229,1,120,68.0,17020,11110,882\n229,1,135,39.0,11400,18320,932\n229,1,212,4.0,11785,17490,502\n229,1,44,342.0,12005,17100,948\n229,1,136,84.0,7025,16155,1228\n229,1,147,8.0,12015,17100,2174\n229,1,184,178.0,11825,17155,699\n229,1,88,0.0,11745,17055,835\n229,1,177,76.0,11705,17240,2223\n229,1,120,804.0,11900,17240,932\n229,1,23,300.0,11375,18110,79\n229,1,108,2.0,11880,17225,350\n229,1,135,0.0,11825,17690,2179\n229,1,156,102.0,12890,10730,552\n229,1,136,42.0,7455,16765,948\n229,1,120,63.0,17040,11180,1589\n229,1,177,10.0,11355,17300,97\n229,1,148,52.0,165,12350,2196\n229,1,148,157.0,325,14185,117\n229,1,136,35.0,7530,17005,890\n229,1,177,16.0,11325,17190,1993\n229,1,121,42.0,15855,10960,2196\n229,1,107,41.0,11425,17830,770\n229,1,112,0.0,11330,17890,953\n229,1,37,3.0,12055,17210,953\n229,1,156,222.0,14980,11195,1456\n229,1,136,27.0,7855,16985,2223\n229,1,136,169.0,7985,17550,890\n229,1,23,0.0,11745,17155,1295\n229,1,155,0.0,12075,17140,1910\n229,1,156,36.0,14460,11860,1883\n229,1,120,3.0,15130,12020,953\n229,1,136,135.0,6840,17310,438\n229,1,155,56.0,11935,17275,948\n229,1,156,13.0,14825,12025,2148\n229,1,155,50.0,12055,17220,1456\n229,1,121,34.0,15855,10965,552\n229,1,120,40.0,16690,11375,79\n229,1,156,215.0,14865,11030,1102\n229,1,135,2.0,11630,17475,1127\n229,1,125,0.0,12025,17145,864\n229,1,136,163.0,7670,17560,2196\n229,1,44,333.0,11985,17190,948\n229,1,156,622.0,13775,17575,2223\n229,1,58,81.0,11275,17840,699\n229,1,110,0.0,11995,17220,2231\n229,1,177,19.0,11295,17095,1203\n229,1,44,315.0,11850,17250,1312\n229,1,147,0.0,12060,17110,1910\n229,1,156,92.0,13035,10900,2174\n229,1,23,2.0,11770,17185,317\n229,1,121,69.0,16110,10190,953\n229,1,120,223.0,15505,12215,953\n229,1,23,322.0,11355,17225,1208\n229,1,23,20.0,12370,17145,1902\n229,1,148,221.0,270,13240,1208\n229,1,156,50.0,14105,11540,502\n229,1,177,255.0,11970,17160,547\n229,1,120,154.0,17710,12230,1526\n229,1,177,56.0,11095,16520,97\n229,1,212,18.0,11365,17765,1847\n229,1,136,15.0,8290,16910,1593\n229,1,148,157.0,325,14185,117\n229,1,16,251.0,11335,17810,1521\n229,1,121,33.0,15845,10945,2110\n229,1,120,259.0,14860,12015,527\n229,1,121,64.0,16165,10375,749\n229,1,156,282.0,14835,12010,2174\n229,1,121,83.0,15890,9855,79\n229,1,120,162.0,17525,12295,1644\n229,1,121,20.0,15900,11300,2188\n229,1,147,20.0,11985,17185,303\n229,1,121,28.0,15830,11245,623\n229,1,121,55.0,16085,10605,2110\n229,1,37,259.0,8840,17625,1589\n229,1,58,92.0,11750,17145,547\n229,1,120,204.0,16335,12400,2180\n229,1,148,23.0,345,11805,527\n229,1,79,328.0,11920,17075,1745\n229,1,156,132.0,13010,10215,932\n229,1,107,0.0,11750,17150,1770\n229,1,16,255.0,11460,17745,317\n229,1,156,36.0,14460,11860,1883\n229,1,136,128.0,6675,17170,766\n229,1,120,118.0,17570,11705,1820\n229,1,44,11.0,12365,16640,1261\n229,1,44,21.0,12300,16545,317\n229,1,184,0.0,11350,17285,1161\n229,1,121,14.0,15455,11370,2188\n229,1,121,45.0,15985,10855,1102\n229,1,16,0.0,11800,17215,936\n229,1,156,0.0,13750,13820,1883\n229,1,108,381.0,11370,17620,953\n229,1,148,51.0,140,12345,1102\n229,1,58,0.0,8585,19480,1993\n229,1,108,398.0,12190,17840,655\n229,1,121,206.0,15405,12255,1993\n229,1,147,12.0,11970,17155,1456\n229,1,147,1.0,12060,17110,948\n229,1,147,43.0,11885,17230,1194\n229,1,44,5.0,12295,16830,2142\n229,1,135,65.0,11200,17980,1208\n229,1,136,119.0,6455,17130,1150\n229,1,212,178.0,11585,16265,1993\n229,1,184,169.0,11865,17160,835\n229,1,156,284.0,14825,12035,1084\n229,1,37,188.0,8805,17530,1593\n229,1,156,614.0,13960,17965,1993\n229,1,109,0.0,11995,17220,2231\n229,1,177,244.0,12020,17080,317\n229,1,119,142.0,11570,17660,1967\n229,1,155,2.0,12075,17140,1910\n229,1,232,60.0,11870,17250,2099\n229,1,156,0.0,13750,13820,1883\n229,1,156,243.0,14480,11695,1208\n229,1,121,13.0,15490,11545,547\n229,1,121,22.0,15900,11300,2188\n229,1,177,9.0,11355,17300,97\n229,1,0,7.0,11590,17325,1802\n229,1,110,6.0,12060,17220,953\n229,1,156,36.0,14460,11860,1883\n229,1,58,165.0,12250,16935,1312\n229,1,177,82.0,11815,17235,1656\n229,1,120,785.0,11985,17190,953\n229,1,156,583.0,13220,18270,1127\n229,1,58,73.0,11060,18135,79\n229,1,147,18.0,11975,17175,1677\n229,1,177,27.0,11220,16880,97\n230,1,0,5.1,4345,1365,1220\n230,1,0,4.1,4380,1360,1543\n230,1,0,4.4,4355,1370,520\n230,1,0,10.4,4355,1520,1969\n230,1,0,5.4,4360,1370,1543\n230,1,0,0.0,4390,1385,1220\n230,1,0,3.2,4370,1380,1806\n230,1,0,5.9,4505,1325,1144\n231,1,3,3.2,8045,12085,1208\n231,1,4,45.0,7335,10910,584\n231,1,2,57.0,8425,11120,535\n231,1,1,0.0,7885,12055,766\n231,1,4,45.0,7315,10940,354\n231,1,3,89.9,9320,11345,1806\n231,1,2,38.0,8185,11500,932\n231,1,2,57.0,8450,11425,766\n231,1,0,12.0,7705,11755,678\n231,1,2,50.8,8325,11540,1917\n231,1,3,31.7,8355,11560,1061\n231,1,4,64.0,7125,11550,435\n231,1,4,40.0,7255,11130,354\n231,1,4,45.0,7325,10925,488\n231,1,3,4.2,8005,12080,1312\n231,1,3,73.2,9260,11130,945\n231,1,2,12.2,7780,11650,1060\n231,1,3,68.0,9050,11125,2073\n231,1,2,55.3,8460,11535,2073\n231,1,2,7.0,7725,11705,1102\n231,1,4,11.0,7485,11715,1060\n231,1,4,69.0,7095,11680,1957\n231,1,2,37.0,8190,11500,882\n231,1,2,89.0,7990,11795,1456\n231,1,3,0.0,7905,12055,1018\n231,1,2,18.0,8040,11505,1456\n231,1,1,706.6,7890,12080,943\n231,1,0,6.0,7755,11940,1456\n231,1,2,10.0,7760,11665,1834\n231,1,2,68.3,8480,11520,1806\n231,1,2,18.0,7980,11540,1007\n231,1,3,39.2,8540,11455,1456\n231,1,1,21.1,7885,12055,1184\n231,1,3,93.5,9225,11375,1663\n231,1,4,29.0,7155,11365,1144\n231,1,3,24.2,8160,11505,1007\n231,1,3,36.7,8375,11570,1007\n231,1,4,29.0,7180,11375,1456\n231,1,2,23.1,8010,11525,2073\n231,1,3,109.5,8805,11595,2052\n231,1,4,53.0,7240,11275,1184\n231,1,4,51.0,7265,11100,59\n231,1,3,24.2,8160,11505,2110\n231,1,2,7.0,7755,11670,1584\n231,1,4,53.0,7230,11210,678\n231,1,3,70.2,9215,11055,2123\n231,1,4,27.0,7140,11430,1806\n231,1,2,22.4,7995,11530,656\n231,1,3,43.9,8535,11415,1663\n231,1,4,11.0,7455,11700,59\n231,1,4,54.0,7255,11305,2280\n231,1,2,75.0,8350,11560,2226\n231,1,2,61.0,8535,11510,1102\n231,1,4,87.0,7845,12095,1488\n231,1,4,60.0,7045,11510,1380\n231,1,2,34.0,8115,11515,2131\n231,1,1,705.6,7875,12090,2177\n231,1,4,18.0,7135,11745,2280\n231,1,3,79.3,9420,11190,584\n231,1,4,53.0,7225,11270,678\n231,1,0,0.0,7875,12065,2177\n231,1,4,55.0,7165,11390,1637\n231,1,4,50.0,7270,11060,1150\n231,1,1,707.1,7880,12085,2177\n231,1,2,85.1,8155,11645,1007\n231,1,1,34.2,7690,12060,1802\n231,1,0,113.0,7880,12070,2177\n231,1,4,0.0,7680,12045,1150\n231,1,2,12.2,7785,11645,1018\n231,1,2,85.3,8145,11635,1220\n231,1,2,79.5,8200,11515,586\n231,1,2,42.0,8280,11525,1007\n231,1,2,26.0,8015,11515,502\n231,1,2,14.8,7840,11635,1060\n231,1,4,7.0,7495,11880,668\n231,1,3,38.2,8505,11485,766\n231,1,2,48.2,8335,11640,1007\n231,1,2,72.3,8405,11570,584\n231,1,0,13.6,7740,11690,584\n231,1,3,63.2,9000,11165,1456\n231,1,4,19.0,7130,11740,1312\n231,1,4,66.0,7090,11620,1812\n231,1,1,189.2,7860,12070,2174\n231,1,4,20.0,7100,11705,1637\n231,1,0,17.2,7825,11630,488\n231,1,4,76.0,7560,11725,1215\n231,1,3,24.2,8225,11520,2110\n231,1,3,26.2,8245,11520,2110\n231,1,2,5.0,7705,11710,1102\n231,1,3,42.2,8530,11425,1663\n231,1,2,0.0,7750,11930,1456\n231,1,0,14.5,7750,11680,1806\n231,1,0,18.9,7770,11660,59\n231,1,4,53.0,7235,11205,678\n231,1,3,104.2,8925,11480,1729\n231,1,0,12.7,7705,11725,59\n231,1,3,38.2,8540,11525,2112\n231,1,3,115.2,8620,11505,488\n231,1,0,4.0,7780,12045,1007\n232,2,224,6.7,16930,8375,964\n232,2,228,0.0,15880,8865,2280\n232,2,221,0.0,15670,8365,535\n232,1,0,0.0,11675,1215,681\n232,2,224,2.7,16920,8335,34\n232,2,224,0.0,16915,8350,964\n232,2,229,0.0,18150,9555,1626\n232,2,224,394.9,18920,8995,2000\n232,2,232,0.0,15670,8375,535\n232,2,229,33.7,18535,9325,1435\n232,2,228,51.7,15590,8630,1410\n233,1,49,14.0,9800,10660,1806\n233,1,49,12.0,9875,10670,1906\n233,1,49,14.8,9800,10660,737\n233,1,244,6.4,10800,11545,1906\n233,1,175,0.0,10655,10800,460\n233,1,175,0.7,10770,10740,1028\n233,1,244,0.0,10655,11305,1028\n233,1,49,10.3,9950,10750,1806\n233,1,49,129.4,10985,11685,625\n233,1,49,144.3,10970,11680,625\n233,1,0,0.0,10125,11440,1972\n233,1,49,133.9,11025,11655,664\n233,1,244,7.8,10815,11555,480\n233,1,49,148.9,10820,11550,480\n233,1,49,0.0,10050,10850,520\n233,1,49,128.7,10980,11685,861\n233,1,49,35.6,9515,10335,520\n233,1,244,7.0,10800,11545,237\n233,1,49,18.5,9650,10530,1516\n234,10,226,0.0,10200,13190,148\n234,8,189,15.0,8045,8660,1150\n234,4,191,583.3,6860,7330,1710\n234,16,287,0.0,3400,6950,1354\n234,16,344,0.0,19020,5880,59\n234,4,192,0.0,6000,6240,1710\n234,1,0,190.6,12380,1470,882\n234,4,190,245.2,4665,6775,59\n234,4,191,538.6,6635,8195,2202\n234,14,238,287.9,5990,20,612\n234,5,191,653.1,12595,4985,1957\n234,4,190,4.2,5910,6195,1900\n234,16,345,20.2,18985,5975,2226\n234,16,293,0.0,19855,7935,1354\n234,17,299,0.0,12050,2105,612\n234,8,189,0.0,8045,8660,1637\n234,11,228,0.0,12850,1365,1150\n234,7,195,0.0,6110,8255,520\n234,7,193,606.8,2795,5805,978\n234,18,346,0.0,12370,1655,1802\n234,14,238,289.9,6000,150,2229\n234,16,291,0.0,15130,4695,1354\n234,16,345,22.4,18985,5980,1287\n234,4,193,54.8,6060,6460,1637\n234,4,190,272.9,4540,6630,794\n234,10,236,0.0,10130,13170,1710\n234,15,281,0.0,12120,1620,1150\n234,6,191,376.2,11790,2155,1710\n234,14,238,199.9,5985,5,612\n234,5,196,0.0,11990,2355,616\n234,5,185,1.9,12160,4760,1354\n234,4,190,21.9,5880,6100,1488\n234,4,190,161.5,5265,5860,1710\n234,7,193,606.2,2815,5785,1354\n234,11,227,0.0,12670,2080,1150\n234,4,190,172.8,5030,6150,2133\n234,14,238,216.9,5925,30,1635\n234,12,238,0.0,4610,6735,148\n234,10,245,0.0,18285,11200,1354\n234,4,190,40.5,5820,5970,1971\n234,5,196,6.6,12225,2215,946\n234,4,190,150.3,5260,5805,1354\n234,9,194,0.0,12530,1635,1637\n234,2,47,0.0,11760,1990,1588\n234,13,239,1.7,12130,7535,766\n234,16,293,4.5,19845,7835,1354\n234,10,245,4.4,18250,11185,1287\n234,6,191,375.5,11805,2150,1246\n234,4,190,4.0,5895,6205,1488\n234,14,238,214.9,5925,30,219\n234,6,191,376.3,11790,2155,1710\n234,14,238,289.9,6000,150,1380\n234,4,190,259.1,4645,6815,1213\n234,5,185,0.0,12065,4720,520\n234,4,190,50.0,5765,5925,950\n234,1,0,0.0,12655,1910,1637\n234,3,151,0.0,15110,5875,1295\n234,4,190,153.8,5305,5925,1972\n234,4,191,592.6,6590,6970,1287\n234,4,191,586.6,6815,7215,1759\n234,16,345,0.0,18675,5925,1354\n234,4,190,0.0,5900,6220,1637\n234,4,190,145.0,5375,5840,520\n234,16,332,0.0,19430,6170,1354\n234,4,191,0.0,6015,7345,2174\n234,4,190,158.0,5195,6025,656\n234,16,345,1.7,18760,5965,1354\n234,10,237,0.0,10080,2890,1246\n234,4,190,247.1,4650,6795,705\n234,1,0,175.1,12550,1500,1710\n234,13,239,0.0,12155,7515,2280\n234,12,238,40.1,4870,6565,1213\n234,6,193,0.0,6140,7485,1637\n", "common-species.expected.json": '{\n "centre of the square": {\n  "tested": 6519,\n  "median": 8217.7,\n  "p90": 10492.0,\n  "within100": 0.0,\n  "within1000": 0.0098\n },\n "nearest in time, same person, same day": {\n  "tested": 5594,\n  "median": 40.3,\n  "p90": 608.0,\n  "within100": 0.6446,\n  "within1000": 0.9326\n },\n "same person, same day": {\n  "tested": 5594,\n  "median": 199.6,\n  "p90": 2116.0,\n  "within100": 0.3877,\n  "within1000": 0.8102\n },\n "same day, person withheld": {\n  "tested": 5624,\n  "median": 202.6,\n  "p90": 2207.6,\n  "within100": 0.3846,\n  "within1000": 0.8042\n },\n "same person, same 30 days": {\n  "tested": 6250,\n  "median": 424.1,\n  "p90": 5623.0,\n  "within100": 0.2949,\n  "within1000": 0.6317\n },\n "same 30 days, person withheld": {\n  "tested": 6316,\n  "median": 497.6,\n  "p90": 5947.9,\n  "within100": 0.2739,\n  "within1000": 0.6064\n },\n "no link, middle of the open records in the square": {\n  "tested": 6513,\n  "median": 859.1,\n  "p90": 6968.5,\n  "within100": 0.2119,\n  "within1000": 0.5222\n }\n}' };

// src/proof/frozen.ts
function calculate() {
  const rows = frozen_default["common-species.csv"].trim().split("\n").slice(1).map((line) => {
    const [square, person, day, t, x2, y, species] = line.split(",").map(Number);
    return { square, person, day, t, p: [x2, y], species, month: Math.floor(day / 30) };
  });
  const errors = Array.from({ length: 7 }, () => []);
  for (const square of group(rows, (r) => String(r.square)).values())
    for (const r of square) {
      const helpers = square.filter((j) => j.species !== r.species);
      const d = (p) => Math.hypot(p[0] - r.p[0], p[1] - r.p[1]);
      required(errors[0]).push(d([1e4, 1e4]));
      const day = helpers.filter((j) => j.day === r.day), month3 = helpers.filter((j) => j.month === r.month);
      const own2 = (j) => j.person === r.person, near = day.filter(own2);
      if (near.length)
        required(errors[1]).push(
          d(near.reduce((a, b) => Math.abs(a.t - r.t) <= Math.abs(b.t - r.t) ? a : b).p)
        );
      for (const [i2, js] of [near, day, month3.filter(own2), month3, helpers].entries())
        if (js.length) required(errors[i2 + 2]).push(d(middle(js.map((j) => j.p))));
    }
  return errors;
}
var cached;
function common(i2, n) {
  cached ??= calculate();
  const a = required(cached[i2 === 7 ? 1 : i2]);
  if (a.length !== n) throw Error("Different number of trials");
  return i2 === 7 ? a.filter((x2) => x2 < 100).length / n : med(a);
}

// src/proof/data/camtrap.ts
var camtrap_default = { "datapackage.json": '{\n  "name": "camtrap-dp-example-dataset",\n  "version": "1.0.2",\n  "created": "2023-02-06T11:23:03Z",\n  "coordinatePrecision": 0.001,\n  "resources": [\n    {\n      "name": "deployments",\n      "path": "deployments.csv"\n    },\n    {\n      "name": "media",\n      "path": "media.csv"\n    },\n    {\n      "name": "observations",\n      "path": "observations.csv"\n    }\n  ]\n}\n', "deployments.csv": `deploymentID,locationID,locationName,latitude,longitude,coordinateUncertainty,deploymentStart,deploymentEnd,setupBy,cameraID,cameraModel,cameraDelay,cameraHeight,cameraDepth,cameraTilt,cameraHeading,detectionDistance,timestampIssues,baitUse,featureType,habitat,deploymentGroups,deploymentTags,deploymentComments
00a2c20d,e254a13c,B_HS_val 2_processiepark,51.496,4.774,187,2020-05-30T04:57:37+02:00,2020-07-01T11:41:41+02:00,observer 1,320,Reconyx-HF2X,0,1.30,,-15,285,3.20,false,false,trailGame,Campine area with a number of river valleys with valuable grasslands,area:HS | season:spring,position:above stream,
29b7d356,2df5259b,B_DL_val 5_beek kleine vijver,51.181,5.655,187,2020-07-29T07:29:41+02:00,2020-08-08T06:20:40+02:00,observer 1,250,Reconyx-HF2X,0,0.70,,-15,350,3.00,false,false,trailGame,Protected marsh with ponds and small brooks,area:DL | season:summer,position:above stream,
577b543a,ff1535c0,B_DL_val 3_dikke boom,51.184,5.659,187,2020-06-19T23:00:00+02:00,2020-06-29T01:33:22+02:00,observer 1,303,Reconyx-HF2X,0,0.80,,-15,20,3.00,false,false,trailGame,Protected marsh with ponds and small brooks,area:DL | season:summer,position:left bank,
62c200a9,ce943ced,B_DM_val 4_'t WAD,50.699,4.013,187,2021-03-27T21:38:18+01:00,2021-04-18T22:25:00+01:00,observer 1,315,Reconyx-HF2X,0,1.00,,-15,55,4.00,false,false,trailGame,"Stream valley with complexes of grassland, poplar plantations, alluvial forrest, marsh vegetations, forbs and ponds",area:DM | season:spring,,
`, "media.csv": 'mediaID,deploymentID,captureMethod,timestamp,filePath,filePublic,fileName,fileMediatype,exifData,favorite,mediaComments\n07840dcc,00a2c20d,activityDetection,2020-05-30T04:57:37+02:00,file,true,20200709093328-RCNX0001.JPG,image/jpeg,,,\n401386c7,00a2c20d,activityDetection,2020-05-30T04:57:40+02:00,file,true,20200709093328-RCNX0002.JPG,image/jpeg,,,\nca3ff293,00a2c20d,activityDetection,2020-05-30T04:57:40+02:00,file,true,20200709093328-RCNX0003.JPG,image/jpeg,,,\ne8b8e44c,00a2c20d,activityDetection,2020-05-30T04:57:41+02:00,file,true,20200709093328-RCNX0004.JPG,image/jpeg,,,\nb8690a15,00a2c20d,activityDetection,2020-05-30T04:57:41+02:00,file,true,20200709093328-RCNX0005.JPG,image/jpeg,,,\n64734615,00a2c20d,activityDetection,2020-05-30T04:57:42+02:00,file,true,20200709093329-RCNX0006.JPG,image/jpeg,,,\n12ce5004,00a2c20d,activityDetection,2020-05-30T04:57:43+02:00,file,true,20200709093330-RCNX0007.JPG,image/jpeg,,,\nf372acaf,00a2c20d,activityDetection,2020-05-30T04:57:43+02:00,file,true,20200709093330-RCNX0008.JPG,image/jpeg,,,\n97140835,00a2c20d,activityDetection,2020-05-30T04:57:44+02:00,file,true,20200709093330-RCNX0009.JPG,image/jpeg,,,\nd1326349,00a2c20d,activityDetection,2020-05-30T04:57:44+02:00,file,true,20200709093330-RCNX0010.JPG,image/jpeg,,,\n017e3d07,00a2c20d,activityDetection,2020-05-31T06:05:10+02:00,file,true,20200709093330-RCNX0011.JPG,image/jpeg,,,\ne82ea167,00a2c20d,activityDetection,2020-05-31T06:05:11+02:00,file,true,20200709093331-RCNX0012.JPG,image/jpeg,,,\n8aab9351,00a2c20d,activityDetection,2020-05-31T06:05:11+02:00,file,true,20200709093332-RCNX0013.JPG,image/jpeg,,,\ndd543fc8,00a2c20d,activityDetection,2020-05-31T06:05:12+02:00,file,true,20200709093332-RCNX0014.JPG,image/jpeg,,,\n6affb228,00a2c20d,activityDetection,2020-05-31T06:05:13+02:00,file,true,20200709093332-RCNX0015.JPG,image/jpeg,,,\nef3afb3b,00a2c20d,activityDetection,2020-05-31T06:05:13+02:00,file,true,20200709093332-RCNX0016.JPG,image/jpeg,,,\n29aef5c3,00a2c20d,activityDetection,2020-05-31T06:05:14+02:00,file,true,20200709093333-RCNX0017.JPG,image/jpeg,,,\n200e99c0,00a2c20d,activityDetection,2020-05-31T06:05:14+02:00,file,true,20200709093333-RCNX0018.JPG,image/jpeg,,,\n97b70ded,00a2c20d,activityDetection,2020-05-31T06:05:15+02:00,file,true,20200709093333-RCNX0019.JPG,image/jpeg,,,\nbbd0d520,00a2c20d,activityDetection,2020-05-31T06:05:16+02:00,file,true,20200709093333-RCNX0020.JPG,image/jpeg,,,\n75e6d1df,00a2c20d,activityDetection,2020-05-31T22:06:43+02:00,file,true,20200709093333-RCNX0021.JPG,image/jpeg,,,\n948c2184,00a2c20d,activityDetection,2020-05-31T22:06:44+02:00,file,true,20200709093333-RCNX0022.JPG,image/jpeg,,,\n8f0c5a8c,00a2c20d,activityDetection,2020-05-31T22:06:44+02:00,file,true,20200709093334-RCNX0023.JPG,image/jpeg,,,\n50d30a87,00a2c20d,activityDetection,2020-05-31T22:06:45+02:00,file,true,20200709093334-RCNX0024.JPG,image/jpeg,,,\nbdd7481f,00a2c20d,activityDetection,2020-05-31T22:06:46+02:00,file,true,20200709093334-RCNX0025.JPG,image/jpeg,,,\nc459b1f0,00a2c20d,activityDetection,2020-05-31T22:06:46+02:00,file,true,20200709093335-RCNX0026.JPG,image/jpeg,,,\ndbf41369,00a2c20d,activityDetection,2020-05-31T22:06:47+02:00,file,true,20200709093335-RCNX0027.JPG,image/jpeg,,,\nbdfc4e2d,00a2c20d,activityDetection,2020-05-31T22:06:47+02:00,file,true,20200709093335-RCNX0028.JPG,image/jpeg,,,\n7a1ac372,00a2c20d,activityDetection,2020-05-31T22:06:48+02:00,file,true,20200709093335-RCNX0029.JPG,image/jpeg,,,\n6528fd34,00a2c20d,activityDetection,2020-05-31T22:06:49+02:00,file,true,20200709093336-RCNX0030.JPG,image/jpeg,,,\ndafafac8,00a2c20d,activityDetection,2020-05-31T22:06:51+02:00,file,true,20200709093336-RCNX0031.JPG,image/jpeg,,,\n45ddded1,00a2c20d,activityDetection,2020-05-31T22:06:52+02:00,file,true,20200709093336-RCNX0032.JPG,image/jpeg,,,\n998bdc6a,00a2c20d,activityDetection,2020-05-31T22:06:52+02:00,file,true,20200709093336-RCNX0033.JPG,image/jpeg,,,\n3348ffed,00a2c20d,activityDetection,2020-05-31T22:06:53+02:00,file,true,20200709093336-RCNX0034.JPG,image/jpeg,,,\n4d6cd9b6,00a2c20d,activityDetection,2020-05-31T22:06:54+02:00,file,true,20200709093337-RCNX0035.JPG,image/jpeg,,,\nde1a05d2,00a2c20d,activityDetection,2020-05-31T22:06:54+02:00,file,true,20200709093337-RCNX0036.JPG,image/jpeg,,,\nd7841986,00a2c20d,activityDetection,2020-05-31T22:06:55+02:00,file,true,20200709093337-RCNX0037.JPG,image/jpeg,,,\n9447bae7,00a2c20d,activityDetection,2020-05-31T22:06:55+02:00,file,true,20200709093337-RCNX0038.JPG,image/jpeg,,,\n33b63cf8,00a2c20d,activityDetection,2020-05-31T22:06:56+02:00,file,true,20200709093337-RCNX0039.JPG,image/jpeg,,,\nc07290d8,00a2c20d,activityDetection,2020-05-31T22:06:57+02:00,file,true,20200709093338-RCNX0040.JPG,image/jpeg,,,\n8e7f37f4,00a2c20d,activityDetection,2020-05-31T22:07:30+02:00,file,true,20200709093338-RCNX0041.JPG,image/jpeg,,,\n1f1217b7,00a2c20d,activityDetection,2020-05-31T22:07:31+02:00,file,true,20200709093338-RCNX0042.JPG,image/jpeg,,,\n1640ad29,00a2c20d,activityDetection,2020-05-31T22:07:31+02:00,file,true,20200709093338-RCNX0043.JPG,image/jpeg,,,\nf633bdc2,00a2c20d,activityDetection,2020-05-31T22:07:32+02:00,file,true,20200709093338-RCNX0044.JPG,image/jpeg,,,\n209dc64d,00a2c20d,activityDetection,2020-05-31T22:07:33+02:00,file,true,20200709093338-RCNX0045.JPG,image/jpeg,,,\n87cb0fcb,00a2c20d,activityDetection,2020-05-31T22:07:33+02:00,file,true,20200709093339-RCNX0046.JPG,image/jpeg,,,\n3868adcc,00a2c20d,activityDetection,2020-05-31T22:07:34+02:00,file,true,20200709093339-RCNX0047.JPG,image/jpeg,,,\n690535a6,00a2c20d,activityDetection,2020-05-31T22:07:34+02:00,file,true,20200709093339-RCNX0048.JPG,image/jpeg,,,\nb6fa4933,00a2c20d,activityDetection,2020-05-31T22:07:35+02:00,file,true,20200709093339-RCNX0049.JPG,image/jpeg,,,\nf418bc6c,00a2c20d,activityDetection,2020-05-31T22:07:36+02:00,file,true,20200709093339-RCNX0050.JPG,image/jpeg,,,\n6f8b7649,00a2c20d,activityDetection,2020-06-05T04:49:20+02:00,file,true,20200709093340-RCNX0051.JPG,image/jpeg,,,\nb14ddd01,00a2c20d,activityDetection,2020-06-05T04:49:21+02:00,file,true,20200709093340-RCNX0052.JPG,image/jpeg,,,\nd9ece6b1,00a2c20d,activityDetection,2020-06-05T04:49:21+02:00,file,true,20200709093340-RCNX0053.JPG,image/jpeg,,,\n82d92d53,00a2c20d,activityDetection,2020-06-05T04:49:22+02:00,file,true,20200709093340-RCNX0054.JPG,image/jpeg,,,\nc809222e,00a2c20d,activityDetection,2020-06-05T04:49:23+02:00,file,true,20200709093341-RCNX0055.JPG,image/jpeg,,,\nd764dd29,00a2c20d,activityDetection,2020-06-05T04:49:23+02:00,file,true,20200709093341-RCNX0056.JPG,image/jpeg,,,\n930275a5,00a2c20d,activityDetection,2020-06-05T04:49:24+02:00,file,true,20200709093341-RCNX0057.JPG,image/jpeg,,,\nb090ecb5,00a2c20d,activityDetection,2020-06-05T04:49:24+02:00,file,true,20200709093341-RCNX0058.JPG,image/jpeg,,,\n44122af3,00a2c20d,activityDetection,2020-06-05T04:49:25+02:00,file,true,20200709093342-RCNX0059.JPG,image/jpeg,,,\n35c804f5,00a2c20d,activityDetection,2020-06-05T04:49:26+02:00,file,true,20200709093342-RCNX0060.JPG,image/jpeg,,,\ne43ed570,00a2c20d,activityDetection,2020-06-05T04:49:27+02:00,file,true,20200709093342-RCNX0061.JPG,image/jpeg,,,\n89bb0355,00a2c20d,activityDetection,2020-06-05T04:49:27+02:00,file,true,20200709093342-RCNX0062.JPG,image/jpeg,,,\n6aa925c4,00a2c20d,activityDetection,2020-06-05T04:49:28+02:00,file,true,20200709093343-RCNX0063.JPG,image/jpeg,,,\n131f5288,00a2c20d,activityDetection,2020-06-05T04:49:29+02:00,file,true,20200709093343-RCNX0064.JPG,image/jpeg,,,\na4c9b59d,00a2c20d,activityDetection,2020-06-05T04:49:29+02:00,file,true,20200709093343-RCNX0065.JPG,image/jpeg,,,\nd3494c50,00a2c20d,activityDetection,2020-06-05T04:49:30+02:00,file,true,20200709093343-RCNX0066.JPG,image/jpeg,,,\n0b0dc7b2,00a2c20d,activityDetection,2020-06-05T04:49:30+02:00,file,true,20200709093344-RCNX0067.JPG,image/jpeg,,,\n90e03429,00a2c20d,activityDetection,2020-06-05T04:49:31+02:00,file,true,20200709093344-RCNX0068.JPG,image/jpeg,,,\na0a65a78,00a2c20d,activityDetection,2020-06-05T04:49:32+02:00,file,true,20200709093344-RCNX0069.JPG,image/jpeg,,,\n9c1a5f4a,00a2c20d,activityDetection,2020-06-05T04:49:32+02:00,file,true,20200709093344-RCNX0070.JPG,image/jpeg,,,\na33837bf,00a2c20d,activityDetection,2020-06-06T06:11:07+02:00,file,true,20200709093345-RCNX0071.JPG,image/jpeg,,,\na4c90844,00a2c20d,activityDetection,2020-06-06T06:11:08+02:00,file,true,20200709093345-RCNX0072.JPG,image/jpeg,,,\nb8d6c1ec,00a2c20d,activityDetection,2020-06-06T06:11:09+02:00,file,true,20200709093345-RCNX0073.JPG,image/jpeg,,,\n9c4b83d9,00a2c20d,activityDetection,2020-06-06T06:11:09+02:00,file,true,20200709093346-RCNX0074.JPG,image/jpeg,,,\n7e4de13b,00a2c20d,activityDetection,2020-06-06T06:11:10+02:00,file,true,20200709093346-RCNX0075.JPG,image/jpeg,,,\n72366a31,00a2c20d,activityDetection,2020-06-06T06:11:11+02:00,file,true,20200709093346-RCNX0076.JPG,image/jpeg,,,\na55b821f,00a2c20d,activityDetection,2020-06-06T06:11:11+02:00,file,true,20200709093347-RCNX0077.JPG,image/jpeg,,,\n28290b2c,00a2c20d,activityDetection,2020-06-06T06:11:12+02:00,file,true,20200709093347-RCNX0078.JPG,image/jpeg,,,\n53446511,00a2c20d,activityDetection,2020-06-06T06:11:12+02:00,file,true,20200709093347-RCNX0079.JPG,image/jpeg,,,\n7d3e106e,00a2c20d,activityDetection,2020-06-06T06:11:13+02:00,file,true,20200709093347-RCNX0080.JPG,image/jpeg,,,\nb1e03fbb,00a2c20d,activityDetection,2020-06-09T05:16:11+02:00,file,true,20200709093348-RCNX0081.JPG,image/jpeg,,,\nf69cf443,00a2c20d,activityDetection,2020-06-09T05:16:12+02:00,file,true,20200709093348-RCNX0082.JPG,image/jpeg,,,\n235078cc,00a2c20d,activityDetection,2020-06-09T05:16:13+02:00,file,true,20200709093349-RCNX0083.JPG,image/jpeg,,,\n8b8ba813,00a2c20d,activityDetection,2020-06-09T05:16:13+02:00,file,true,20200709093349-RCNX0084.JPG,image/jpeg,,,\nb5e07538,00a2c20d,activityDetection,2020-06-09T05:16:14+02:00,file,true,20200709093349-RCNX0085.JPG,image/jpeg,,,\nf38e18d4,00a2c20d,activityDetection,2020-06-09T05:16:14+02:00,file,true,20200709093349-RCNX0086.JPG,image/jpeg,,,\n67aecf0d,00a2c20d,activityDetection,2020-06-09T05:16:15+02:00,file,true,20200709093350-RCNX0087.JPG,image/jpeg,,,\nfc05b93d,00a2c20d,activityDetection,2020-06-09T05:16:16+02:00,file,true,20200709093350-RCNX0088.JPG,image/jpeg,,,\n46ee4572,00a2c20d,activityDetection,2020-06-09T05:16:16+02:00,file,true,20200709093350-RCNX0089.JPG,image/jpeg,,,\n2840949c,00a2c20d,activityDetection,2020-06-09T05:16:17+02:00,file,true,20200709093350-RCNX0090.JPG,image/jpeg,,,\ne68deaed,00a2c20d,activityDetection,2020-06-12T06:04:29+02:00,file,true,20200709093351-RCNX0091.JPG,image/jpeg,,,\nc5efbcb3,00a2c20d,activityDetection,2020-06-12T06:04:30+02:00,file,true,20200709093351-RCNX0092.JPG,image/jpeg,,,\n07eee194,00a2c20d,activityDetection,2020-06-12T06:04:31+02:00,file,true,20200709093352-RCNX0093.JPG,image/jpeg,,,\n479a93c4,00a2c20d,activityDetection,2020-06-12T06:04:31+02:00,file,true,20200709093352-RCNX0094.JPG,image/jpeg,,,\n6d65f3e4,00a2c20d,activityDetection,2020-06-12T06:04:32+02:00,file,true,20200709093352-RCNX0095.JPG,image/jpeg,,,\n5ba57018,00a2c20d,activityDetection,2020-06-12T06:04:32+02:00,file,true,20200709093352-RCNX0096.JPG,image/jpeg,,,\nc39a0749,00a2c20d,activityDetection,2020-06-12T06:04:33+02:00,file,true,20200709093352-RCNX0097.JPG,image/jpeg,,,\nd2ed4389,00a2c20d,activityDetection,2020-06-12T06:04:34+02:00,file,true,20200709093353-RCNX0098.JPG,image/jpeg,,,\n51549c25,00a2c20d,activityDetection,2020-06-12T06:04:35+02:00,file,true,20200709093353-RCNX0099.JPG,image/jpeg,,,\nb78bb29f,00a2c20d,activityDetection,2020-06-12T06:04:35+02:00,file,true,20200709093353-RCNX0100.JPG,image/jpeg,,,\nd6785b65,00a2c20d,activityDetection,2020-06-12T06:04:41+02:00,file,true,20200709093354-RCNX0101.JPG,image/jpeg,,,\n2b860458,00a2c20d,activityDetection,2020-06-12T06:04:42+02:00,file,true,20200709093354-RCNX0102.JPG,image/jpeg,,,\nd45648b9,00a2c20d,activityDetection,2020-06-12T06:04:43+02:00,file,true,20200709093354-RCNX0103.JPG,image/jpeg,,,\neecd8ce1,00a2c20d,activityDetection,2020-06-12T06:04:43+02:00,file,true,20200709093355-RCNX0104.JPG,image/jpeg,,,\n48d26ebc,00a2c20d,activityDetection,2020-06-12T06:04:44+02:00,file,true,20200709093355-RCNX0105.JPG,image/jpeg,,,\n4afd0344,00a2c20d,activityDetection,2020-06-12T06:04:44+02:00,file,true,20200709093355-RCNX0106.JPG,image/jpeg,,,\n916964ac,00a2c20d,activityDetection,2020-06-12T06:04:45+02:00,file,true,20200709093355-RCNX0107.JPG,image/jpeg,,,\n3e8e355a,00a2c20d,activityDetection,2020-06-12T06:04:46+02:00,file,true,20200709093356-RCNX0108.JPG,image/jpeg,,,\nb7792672,00a2c20d,activityDetection,2020-06-12T06:04:46+02:00,file,true,20200709093356-RCNX0109.JPG,image/jpeg,,,\n1683dd3b,00a2c20d,activityDetection,2020-06-12T06:04:47+02:00,file,true,20200709093356-RCNX0110.JPG,image/jpeg,,,\ne6c63f88,00a2c20d,activityDetection,2020-06-12T06:04:49+02:00,file,true,20200709093357-RCNX0111.JPG,image/jpeg,,,\n91a1ba54,00a2c20d,activityDetection,2020-06-12T06:04:50+02:00,file,true,20200709093357-RCNX0112.JPG,image/jpeg,,,\n233a2f40,00a2c20d,activityDetection,2020-06-12T06:04:51+02:00,file,true,20200709093358-RCNX0113.JPG,image/jpeg,,,\n5e01e638,00a2c20d,activityDetection,2020-06-12T06:04:51+02:00,file,true,20200709093358-RCNX0114.JPG,image/jpeg,,,\ndadf1718,00a2c20d,activityDetection,2020-06-12T06:04:52+02:00,file,true,20200709093358-RCNX0115.JPG,image/jpeg,,,\n643d63a4,00a2c20d,activityDetection,2020-06-12T06:04:52+02:00,file,true,20200709093359-RCNX0116.JPG,image/jpeg,,,\n19744c44,00a2c20d,activityDetection,2020-06-12T06:04:53+02:00,file,true,20200709093359-RCNX0117.JPG,image/jpeg,,,\nedc345bc,00a2c20d,activityDetection,2020-06-12T06:04:54+02:00,file,true,20200709093359-RCNX0118.JPG,image/jpeg,,,\nb6e435f8,00a2c20d,activityDetection,2020-06-12T06:04:54+02:00,file,true,20200709093400-RCNX0119.JPG,image/jpeg,,,\n54c5d869,00a2c20d,activityDetection,2020-06-12T06:04:55+02:00,file,true,20200709093400-RCNX0120.JPG,image/jpeg,,,\n9997f96e,00a2c20d,activityDetection,2020-06-22T04:11:14+02:00,file,true,20200709093400-RCNX0121.JPG,image/jpeg,,,\ne4765ced,00a2c20d,activityDetection,2020-06-22T04:11:15+02:00,file,true,20200709093400-RCNX0122.JPG,image/jpeg,,,\ne0d3e72e,00a2c20d,activityDetection,2020-06-22T04:11:15+02:00,file,true,20200709093401-RCNX0123.JPG,image/jpeg,,,\n6bd083fd,00a2c20d,activityDetection,2020-06-22T04:11:16+02:00,file,true,20200709093401-RCNX0124.JPG,image/jpeg,,,\nf1b07d90,00a2c20d,activityDetection,2020-06-22T04:11:17+02:00,file,true,20200709093401-RCNX0125.JPG,image/jpeg,,,\n32da352b,00a2c20d,activityDetection,2020-06-22T04:11:17+02:00,file,true,20200709093401-RCNX0126.JPG,image/jpeg,,,\nb0bb7a64,00a2c20d,activityDetection,2020-06-22T04:11:18+02:00,file,true,20200709093402-RCNX0127.JPG,image/jpeg,,,\nad2d234c,00a2c20d,activityDetection,2020-06-22T04:11:18+02:00,file,true,20200709093402-RCNX0128.JPG,image/jpeg,,,\n5ceaf351,00a2c20d,activityDetection,2020-06-22T04:11:19+02:00,file,true,20200709093402-RCNX0129.JPG,image/jpeg,,,\n1fb9601b,00a2c20d,activityDetection,2020-06-22T04:11:20+02:00,file,true,20200709093402-RCNX0130.JPG,image/jpeg,,,\ne8b62b7e,00a2c20d,activityDetection,2020-06-27T03:19:06+02:00,file,true,20200709093402-RCNX0131.JPG,image/jpeg,,,\neb0f5a36,00a2c20d,activityDetection,2020-06-27T03:19:06+02:00,file,true,20200709093403-RCNX0132.JPG,image/jpeg,,,\n51372859,00a2c20d,activityDetection,2020-06-27T03:19:07+02:00,file,true,20200709093403-RCNX0133.JPG,image/jpeg,,,\nfb4f22df,00a2c20d,activityDetection,2020-06-27T03:19:08+02:00,file,true,20200709093403-RCNX0134.JPG,image/jpeg,,,\n4c2e721f,00a2c20d,activityDetection,2020-06-27T03:19:08+02:00,file,true,20200709093403-RCNX0135.JPG,image/jpeg,,,\n4f95d6c1,00a2c20d,activityDetection,2020-06-27T03:19:09+02:00,file,true,20200709093403-RCNX0136.JPG,image/jpeg,,,\n9719433c,00a2c20d,activityDetection,2020-06-27T03:19:09+02:00,file,true,20200709093404-RCNX0137.JPG,image/jpeg,,,\n87d9bbb7,00a2c20d,activityDetection,2020-06-27T03:19:10+02:00,file,true,20200709093404-RCNX0138.JPG,image/jpeg,,,\nd82e840f,00a2c20d,activityDetection,2020-06-27T03:19:11+02:00,file,true,20200709093404-RCNX0139.JPG,image/jpeg,,,\n37bdf4b3,00a2c20d,activityDetection,2020-06-27T03:19:11+02:00,file,true,20200709093404-RCNX0140.JPG,image/jpeg,,,\n534a79c0,00a2c20d,activityDetection,2020-07-01T11:40:45+02:00,file,false,20200709093406-RCNX0144.JPG,image/jpeg,,,\nc66bcfd1,00a2c20d,activityDetection,2020-07-01T11:40:46+02:00,file,false,20200709093406-RCNX0145.JPG,image/jpeg,,,\n11e92a6f,00a2c20d,activityDetection,2020-07-01T11:40:46+02:00,file,false,20200709093406-RCNX0146.JPG,image/jpeg,,,\n15b7b50e,00a2c20d,activityDetection,2020-07-01T11:40:47+02:00,file,false,20200709093406-RCNX0147.JPG,image/jpeg,,,\n9a886c5b,00a2c20d,activityDetection,2020-07-01T11:40:48+02:00,file,false,20200709093406-RCNX0148.JPG,image/jpeg,,,\na98fde19,00a2c20d,activityDetection,2020-07-01T11:40:48+02:00,file,false,20200709093407-RCNX0149.JPG,image/jpeg,,,\n6b57b8cd,00a2c20d,activityDetection,2020-07-01T11:40:49+02:00,file,false,20200709093407-RCNX0150.JPG,image/jpeg,,,\n3e65dfaa,29b7d356,activityDetection,2020-07-29T07:29:41+02:00,file,true,20200815213846-RCNX0061.JPG,image/jpeg,,,\ndbfba6c1,29b7d356,activityDetection,2020-07-29T07:29:42+02:00,file,true,20200815213846-RCNX0062.JPG,image/jpeg,,,\n006d72c5,29b7d356,activityDetection,2020-07-29T07:29:43+02:00,file,true,20200815213846-RCNX0063.JPG,image/jpeg,,,\nd7fde0a6,29b7d356,activityDetection,2020-07-29T07:29:43+02:00,file,true,20200815213846-RCNX0064.JPG,image/jpeg,,,\n0b2b5fb0,29b7d356,activityDetection,2020-07-29T07:29:44+02:00,file,true,20200815213846-RCNX0065.JPG,image/jpeg,,,\n402bd5dd,29b7d356,activityDetection,2020-07-29T07:29:44+02:00,file,true,20200815213848-RCNX0066.JPG,image/jpeg,,,\n6f506725,29b7d356,activityDetection,2020-07-29T07:29:45+02:00,file,true,20200815213849-RCNX0067.JPG,image/jpeg,,,\n1f76ae45,29b7d356,activityDetection,2020-07-29T07:29:46+02:00,file,true,20200815213849-RCNX0068.JPG,image/jpeg,,,\n6fb5e4ca,29b7d356,activityDetection,2020-07-29T07:29:46+02:00,file,true,20200815213849-RCNX0069.JPG,image/jpeg,,,\n2fd956b5,29b7d356,activityDetection,2020-07-29T07:29:47+02:00,file,true,20200815213849-RCNX0070.JPG,image/jpeg,,,\n0ca1bfc7,29b7d356,activityDetection,2020-07-29T07:38:55+02:00,file,true,20200815213855-RCNX0071.JPG,image/jpeg,,,\nfa6d8b73,29b7d356,activityDetection,2020-07-29T07:38:55+02:00,file,true,20200815213855-RCNX0072.JPG,image/jpeg,,,\n3798e2c5,29b7d356,activityDetection,2020-07-29T07:38:56+02:00,file,true,20200815213855-RCNX0073.JPG,image/jpeg,,,\nbe890542,29b7d356,activityDetection,2020-07-29T07:38:56+02:00,file,true,20200815213855-RCNX0074.JPG,image/jpeg,,,\n57214693,29b7d356,activityDetection,2020-07-29T07:38:57+02:00,file,true,20200815213855-RCNX0075.JPG,image/jpeg,,,\nd32e790c,29b7d356,activityDetection,2020-07-29T07:38:58+02:00,file,true,20200815213857-RCNX0076.JPG,image/jpeg,,,\n1df7ff8a,29b7d356,activityDetection,2020-07-29T07:38:58+02:00,file,true,20200815213858-RCNX0077.JPG,image/jpeg,,,\nccab7c7d,29b7d356,activityDetection,2020-07-29T07:38:59+02:00,file,true,20200815213858-RCNX0078.JPG,image/jpeg,,,\nfb19a8b7,29b7d356,activityDetection,2020-07-29T07:38:59+02:00,file,true,20200815213858-RCNX0079.JPG,image/jpeg,,,\n3b11a509,29b7d356,activityDetection,2020-07-29T07:39:00+02:00,file,true,20200815213859-RCNX0080.JPG,image/jpeg,,,\n8263e85b,29b7d356,activityDetection,2020-07-29T07:46:48+02:00,file,true,20200815213900-RCNX0081.JPG,image/jpeg,,,\ncf97e186,29b7d356,activityDetection,2020-07-29T07:46:49+02:00,file,true,20200815213901-RCNX0082.JPG,image/jpeg,,,\n969ee7eb,29b7d356,activityDetection,2020-07-29T07:46:49+02:00,file,true,20200815213902-RCNX0083.JPG,image/jpeg,,,\n2f80c542,29b7d356,activityDetection,2020-07-29T07:46:50+02:00,file,true,20200815213902-RCNX0084.JPG,image/jpeg,,,\na67541cf,29b7d356,activityDetection,2020-07-29T07:46:51+02:00,file,true,20200815213902-RCNX0085.JPG,image/jpeg,,,\n00c300dc,29b7d356,activityDetection,2020-07-29T07:46:51+02:00,file,true,20200815213903-RCNX0086.JPG,image/jpeg,,,\ne5a7fafa,29b7d356,activityDetection,2020-07-29T07:46:52+02:00,file,true,20200815213904-RCNX0087.JPG,image/jpeg,,,\n465e0790,29b7d356,activityDetection,2020-07-29T07:46:52+02:00,file,true,20200815213905-RCNX0088.JPG,image/jpeg,,,\na3d8e093,29b7d356,activityDetection,2020-07-29T07:46:53+02:00,file,true,20200815213905-RCNX0089.JPG,image/jpeg,,,\n9aa6b614,29b7d356,activityDetection,2020-07-29T07:46:54+02:00,file,true,20200815213905-RCNX0090.JPG,image/jpeg,,,\n6ef7e463,29b7d356,activityDetection,2020-07-30T06:29:31+02:00,file,true,20200815213906-RCNX0091.JPG,image/jpeg,,,\n9daa27f6,29b7d356,activityDetection,2020-07-30T06:29:32+02:00,file,true,20200815213908-RCNX0092.JPG,image/jpeg,,,\nd6de3d71,29b7d356,activityDetection,2020-07-30T06:29:33+02:00,file,true,20200815213908-RCNX0093.JPG,image/jpeg,,,\n1e381a4f,29b7d356,activityDetection,2020-07-30T06:29:33+02:00,file,true,20200815213909-RCNX0094.JPG,image/jpeg,,,\nd1d5db8f,29b7d356,activityDetection,2020-07-30T06:29:34+02:00,file,true,20200815213909-RCNX0095.JPG,image/jpeg,,,\n7206f7aa,29b7d356,activityDetection,2020-07-30T06:29:34+02:00,file,true,20200815213910-RCNX0096.JPG,image/jpeg,,,\n4c6b5b3b,29b7d356,activityDetection,2020-07-30T06:29:35+02:00,file,true,20200815213911-RCNX0097.JPG,image/jpeg,,,\nc953bbdb,29b7d356,activityDetection,2020-07-30T06:29:36+02:00,file,true,20200815213912-RCNX0098.JPG,image/jpeg,,,\n9fb67f43,29b7d356,activityDetection,2020-07-30T06:29:36+02:00,file,true,20200815213912-RCNX0099.JPG,image/jpeg,,,\nd432ab6f,29b7d356,activityDetection,2020-07-30T06:29:37+02:00,file,true,20200815213912-RCNX0100.JPG,image/jpeg,,,\n58a41680,29b7d356,activityDetection,2020-07-31T06:43:33+02:00,file,true,20200815213913-RCNX0101.JPG,image/jpeg,,,\nb84bcd80,29b7d356,activityDetection,2020-07-31T06:43:34+02:00,file,true,20200815213915-RCNX0102.JPG,image/jpeg,,,\n81d1219e,29b7d356,activityDetection,2020-07-31T06:43:34+02:00,file,true,20200815213915-RCNX0103.JPG,image/jpeg,,,\n85e5cd57,29b7d356,activityDetection,2020-07-31T06:43:35+02:00,file,true,20200815213916-RCNX0104.JPG,image/jpeg,,,\n020dbfe0,29b7d356,activityDetection,2020-07-31T06:43:35+02:00,file,true,20200815213916-RCNX0105.JPG,image/jpeg,,,\nfb144e45,29b7d356,activityDetection,2020-07-31T06:43:36+02:00,file,true,20200815213916-RCNX0106.JPG,image/jpeg,,,\nfb6eb723,29b7d356,activityDetection,2020-07-31T06:43:37+02:00,file,true,20200815213918-RCNX0107.JPG,image/jpeg,,,\n7aaee7d3,29b7d356,activityDetection,2020-07-31T06:43:37+02:00,file,true,20200815213919-RCNX0108.JPG,image/jpeg,,,\n987e1ab4,29b7d356,activityDetection,2020-07-31T06:43:38+02:00,file,true,20200815213919-RCNX0109.JPG,image/jpeg,,,\n778315fe,29b7d356,activityDetection,2020-07-31T06:43:38+02:00,file,true,20200815213920-RCNX0110.JPG,image/jpeg,,,\nb9da91c2,29b7d356,activityDetection,2020-08-02T07:00:14+02:00,file,true,20200815213919-RCNX0161.JPG,image/jpeg,,,\n1b2d3e73,29b7d356,activityDetection,2020-08-02T07:00:15+02:00,file,true,20200815213921-RCNX0162.JPG,image/jpeg,,,\nda6db024,29b7d356,activityDetection,2020-08-02T07:00:15+02:00,file,true,20200815213922-RCNX0163.JPG,image/jpeg,,,\n4a4c3a2e,29b7d356,activityDetection,2020-08-02T07:00:16+02:00,file,true,20200815213922-RCNX0164.JPG,image/jpeg,,,\n59b38bc6,29b7d356,activityDetection,2020-08-02T07:00:16+02:00,file,true,20200815213922-RCNX0165.JPG,image/jpeg,"{""ISO"": 640, ""Make"": ""RECONYX"", ""Flash"": ""Auto, Did not fire"", ""Model"": ""HF2 SECURITY"", ""ColorSpace"": ""sRGB"", ""CreateDate"": ""2020:08:02 07:00:16"", ""ModifyDate"": ""2020:08:02 07:00:16"", ""ExifVersion"": ""0220"", ""XResolution"": 72, ""YResolution"": 72, ""ExposureMode"": ""Auto"", ""ExposureTime"": ""1/30"", ""WhiteBalance"": ""Manual"", ""ExifImageWidth"": 2048, ""ResolutionUnit"": ""inches"", ""TimeZoneOffset"": 0, ""ExifImageHeight"": 1440, ""FlashpixVersion"": ""0100"", ""DateTimeOriginal"": ""2020:08:02 07:00:16"", ""SceneCaptureType"": ""Standard"", ""YCbCrPositioning"": ""Co-sited"", ""ComponentsConfiguration"": ""Y, Cb, Cr, -""}, ""File"": {""FileName"": ""20200815213922-RCNX0165.JPG"", ""FileSize"": ""616 kB"", ""FileType"": ""JPEG"", ""MIMEType"": ""image/jpeg"", ""Directory"": ""/opt/app/uploads/deployment-images/20191001132016-untitled/29b7d356-4bb4-4ec4-b792-2af5cc32efa8"", ""ImageWidth"": 2048, ""ImageHeight"": 1440, ""BitsPerSample"": 8, ""ExifByteOrder"": ""Little-endian (Intel, II)"", ""FileAccessDate"": ""2020:08:15 21:39:22+00:00"", ""FileModifyDate"": ""2020:08:15 21:39:22+00:00"", ""ColorComponents"": 3, ""EncodingProcess"": ""Baseline DCT, Huffman coding"", ""FilePermissions"": ""rw-r--r--"", ""YCbCrSubSampling"": ""YCbCr4:2:2 (2 1)"", ""FileTypeExtension"": ""jpg"", ""FileInodeChangeDate"": ""2020:08:15 21:39:22+00:00""}, ""ExifTool"": {""Warning"": ""[minor] Unrecognized MakerNotes"", ""ExifToolVersion"": 10.61}, ""Composite"": {""ImageSize"": ""2048x1440"", ""Megapixels"": 2.9, ""ShutterSpeed"": ""1/30""}, ""SourceFile"": ""/opt/app/uploads/deployment-images/20191001132016-untitled/29b7d356-4bb4-4ec4-b792-2af5cc32efa8/20200815213922-RCNX0165.JPG""}",true,\n108f94c9,29b7d356,activityDetection,2020-08-02T07:00:17+02:00,file,true,20200815213923-RCNX0166.JPG,image/jpeg,,,\ncc50edaa,29b7d356,activityDetection,2020-08-02T07:00:18+02:00,file,true,20200815213924-RCNX0167.JPG,image/jpeg,"{""ISO"": 640, ""Make"": ""RECONYX"", ""Flash"": ""Auto, Did not fire"", ""Model"": ""HF2 SECURITY"", ""ColorSpace"": ""sRGB"", ""CreateDate"": ""2020:08:02 07:00:18"", ""ModifyDate"": ""2020:08:02 07:00:18"", ""ExifVersion"": ""0220"", ""XResolution"": 72, ""YResolution"": 72, ""ExposureMode"": ""Auto"", ""ExposureTime"": ""1/30"", ""WhiteBalance"": ""Manual"", ""ExifImageWidth"": 2048, ""ResolutionUnit"": ""inches"", ""TimeZoneOffset"": 0, ""ExifImageHeight"": 1440, ""FlashpixVersion"": ""0100"", ""DateTimeOriginal"": ""2020:08:02 07:00:18"", ""SceneCaptureType"": ""Standard"", ""YCbCrPositioning"": ""Co-sited"", ""ComponentsConfiguration"": ""Y, Cb, Cr, -""}, ""File"": {""FileName"": ""20200815213924-RCNX0167.JPG"", ""FileSize"": ""608 kB"", ""FileType"": ""JPEG"", ""MIMEType"": ""image/jpeg"", ""Directory"": ""/opt/app/uploads/deployment-images/20191001132016-untitled/29b7d356-4bb4-4ec4-b792-2af5cc32efa8"", ""ImageWidth"": 2048, ""ImageHeight"": 1440, ""BitsPerSample"": 8, ""ExifByteOrder"": ""Little-endian (Intel, II)"", ""FileAccessDate"": ""2020:08:15 21:39:24+00:00"", ""FileModifyDate"": ""2020:08:15 21:39:24+00:00"", ""ColorComponents"": 3, ""EncodingProcess"": ""Baseline DCT, Huffman coding"", ""FilePermissions"": ""rw-r--r--"", ""YCbCrSubSampling"": ""YCbCr4:2:2 (2 1)"", ""FileTypeExtension"": ""jpg"", ""FileInodeChangeDate"": ""2020:08:15 21:39:24+00:00""}, ""ExifTool"": {""Warning"": ""[minor] Unrecognized MakerNotes"", ""ExifToolVersion"": 10.61}, ""Composite"": {""ImageSize"": ""2048x1440"", ""Megapixels"": 2.9, ""ShutterSpeed"": ""1/30""}, ""SourceFile"": ""/opt/app/uploads/deployment-images/20191001132016-untitled/29b7d356-4bb4-4ec4-b792-2af5cc32efa8/20200815213924-RCNX0167.JPG""}",true,\ncb2cf96f,29b7d356,activityDetection,2020-08-02T07:00:18+02:00,file,true,20200815213925-RCNX0168.JPG,image/jpeg,,,\n0966e552,29b7d356,activityDetection,2020-08-02T07:00:19+02:00,file,true,20200815213925-RCNX0169.JPG,image/jpeg,"{""ISO"": 640, ""Make"": ""RECONYX"", ""Flash"": ""Auto, Did not fire"", ""Model"": ""HF2 SECURITY"", ""ColorSpace"": ""sRGB"", ""CreateDate"": ""2020:08:02 07:00:19"", ""ModifyDate"": ""2020:08:02 07:00:19"", ""ExifVersion"": ""0220"", ""XResolution"": 72, ""YResolution"": 72, ""ExposureMode"": ""Auto"", ""ExposureTime"": ""1/30"", ""WhiteBalance"": ""Manual"", ""ExifImageWidth"": 2048, ""ResolutionUnit"": ""inches"", ""TimeZoneOffset"": 0, ""ExifImageHeight"": 1440, ""FlashpixVersion"": ""0100"", ""DateTimeOriginal"": ""2020:08:02 07:00:19"", ""SceneCaptureType"": ""Standard"", ""YCbCrPositioning"": ""Co-sited"", ""ComponentsConfiguration"": ""Y, Cb, Cr, -""}, ""File"": {""FileName"": ""20200815213925-RCNX0169.JPG"", ""FileSize"": ""615 kB"", ""FileType"": ""JPEG"", ""MIMEType"": ""image/jpeg"", ""Directory"": ""/opt/app/uploads/deployment-images/20191001132016-untitled/29b7d356-4bb4-4ec4-b792-2af5cc32efa8"", ""ImageWidth"": 2048, ""ImageHeight"": 1440, ""BitsPerSample"": 8, ""ExifByteOrder"": ""Little-endian (Intel, II)"", ""FileAccessDate"": ""2020:08:15 21:39:25+00:00"", ""FileModifyDate"": ""2020:08:15 21:39:25+00:00"", ""ColorComponents"": 3, ""EncodingProcess"": ""Baseline DCT, Huffman coding"", ""FilePermissions"": ""rw-r--r--"", ""YCbCrSubSampling"": ""YCbCr4:2:2 (2 1)"", ""FileTypeExtension"": ""jpg"", ""FileInodeChangeDate"": ""2020:08:15 21:39:25+00:00""}, ""ExifTool"": {""Warning"": ""[minor] Unrecognized MakerNotes"", ""ExifToolVersion"": 10.61}, ""Composite"": {""ImageSize"": ""2048x1440"", ""Megapixels"": 2.9, ""ShutterSpeed"": ""1/30""}, ""SourceFile"": ""/opt/app/uploads/deployment-images/20191001132016-untitled/29b7d356-4bb4-4ec4-b792-2af5cc32efa8/20200815213925-RCNX0169.JPG""}",true,\nb6ff482b,29b7d356,activityDetection,2020-08-02T07:00:19+02:00,file,true,20200815213925-RCNX0170.JPG,image/jpeg,,,\n89e33664,29b7d356,activityDetection,2020-08-02T07:00:30+02:00,file,true,20200815213926-RCNX0171.JPG,image/jpeg,,,\nbba70d2c,29b7d356,activityDetection,2020-08-02T07:00:30+02:00,file,true,20200815213927-RCNX0172.JPG,image/jpeg,,,\n3cd5626b,29b7d356,activityDetection,2020-08-02T07:00:31+02:00,file,true,20200815213927-RCNX0173.JPG,image/jpeg,,,\nb3c59481,29b7d356,activityDetection,2020-08-02T07:00:31+02:00,file,true,20200815213928-RCNX0174.JPG,image/jpeg,,,\nf47cdfd8,29b7d356,activityDetection,2020-08-02T07:00:32+02:00,file,true,20200815213928-RCNX0175.JPG,image/jpeg,,,\n559ec9a8,29b7d356,activityDetection,2020-08-02T07:00:33+02:00,file,true,20200815213929-RCNX0176.JPG,image/jpeg,,,\n48a94186,29b7d356,activityDetection,2020-08-02T07:00:33+02:00,file,true,20200815213930-RCNX0177.JPG,image/jpeg,,,\n47e7bc9f,29b7d356,activityDetection,2020-08-02T07:00:34+02:00,file,true,20200815213930-RCNX0178.JPG,image/jpeg,,,\n2adb0dde,29b7d356,activityDetection,2020-08-02T07:00:34+02:00,file,true,20200815213931-RCNX0179.JPG,image/jpeg,,,\n80ba0e0b,29b7d356,activityDetection,2020-08-02T07:00:35+02:00,file,true,20200815213931-RCNX0180.JPG,image/jpeg,,,\n27c6cb3d,29b7d356,activityDetection,2020-08-02T07:01:00+02:00,file,true,20200815213932-RCNX0181.JPG,image/jpeg,,,\nd32c67ed,29b7d356,activityDetection,2020-08-02T07:01:01+02:00,file,true,20200815213933-RCNX0182.JPG,image/jpeg,,,\nbe5d44fd,29b7d356,activityDetection,2020-08-02T07:01:01+02:00,file,true,20200815213933-RCNX0183.JPG,image/jpeg,,,\n08b56231,29b7d356,activityDetection,2020-08-02T07:01:02+02:00,file,true,20200815213934-RCNX0184.JPG,image/jpeg,,,\nccb03b7e,29b7d356,activityDetection,2020-08-02T07:01:02+02:00,file,true,20200815213934-RCNX0185.JPG,image/jpeg,,,\nfbf8292b,29b7d356,activityDetection,2020-08-02T07:01:03+02:00,file,true,20200815213934-RCNX0186.JPG,image/jpeg,,,\n5b71377d,29b7d356,activityDetection,2020-08-02T07:01:04+02:00,file,true,20200815213936-RCNX0187.JPG,image/jpeg,,,\n6c4db631,29b7d356,activityDetection,2020-08-02T07:01:04+02:00,file,true,20200815213936-RCNX0188.JPG,image/jpeg,,,\na6a07d02,29b7d356,activityDetection,2020-08-02T07:01:05+02:00,file,true,20200815213937-RCNX0189.JPG,image/jpeg,,,\n73efdfb6,29b7d356,activityDetection,2020-08-02T07:01:05+02:00,file,true,20200815213937-RCNX0190.JPG,image/jpeg,,,\ndbe27f82,29b7d356,activityDetection,2020-08-03T07:09:12+02:00,file,true,20200815213937-RCNX0411.JPG,image/jpeg,,,\n9a14a118,29b7d356,activityDetection,2020-08-03T07:09:13+02:00,file,true,20200815213938-RCNX0412.JPG,image/jpeg,,,\n4b414100,29b7d356,activityDetection,2020-08-03T07:09:14+02:00,file,true,20200815213939-RCNX0413.JPG,image/jpeg,,,\nfa90a9a6,29b7d356,activityDetection,2020-08-03T07:09:14+02:00,file,true,20200815213939-RCNX0414.JPG,image/jpeg,,,\n1564e7e4,29b7d356,activityDetection,2020-08-03T07:09:15+02:00,file,true,20200815213940-RCNX0415.JPG,image/jpeg,,,\n6578077a,29b7d356,activityDetection,2020-08-03T07:09:16+02:00,file,true,20200815213940-RCNX0416.JPG,image/jpeg,,,\neb0801ce,29b7d356,activityDetection,2020-08-03T07:09:16+02:00,file,true,20200815213941-RCNX0417.JPG,image/jpeg,,,\nef8b850b,29b7d356,activityDetection,2020-08-03T07:09:17+02:00,file,true,20200815213941-RCNX0418.JPG,image/jpeg,,,\nda457b46,29b7d356,activityDetection,2020-08-03T07:09:18+02:00,file,true,20200815213942-RCNX0419.JPG,image/jpeg,,,\n5eaf82c8,29b7d356,activityDetection,2020-08-03T07:09:18+02:00,file,true,20200815213942-RCNX0420.JPG,image/jpeg,,,\na961b9e3,29b7d356,activityDetection,2020-08-04T07:04:09+02:00,file,true,20200815213943-RCNX0421.JPG,image/jpeg,,,\n1175ff4d,29b7d356,activityDetection,2020-08-04T07:04:10+02:00,file,true,20200815213944-RCNX0422.JPG,image/jpeg,,,\n87867967,29b7d356,activityDetection,2020-08-04T07:04:10+02:00,file,true,20200815213944-RCNX0423.JPG,image/jpeg,,,\na413d1d3,29b7d356,activityDetection,2020-08-04T07:04:11+02:00,file,true,20200815213945-RCNX0424.JPG,image/jpeg,,,\ned688d21,29b7d356,activityDetection,2020-08-04T07:04:11+02:00,file,true,20200815213945-RCNX0425.JPG,image/jpeg,,,\ncc337594,29b7d356,activityDetection,2020-08-04T07:04:12+02:00,file,true,20200815213946-RCNX0426.JPG,image/jpeg,,,\n3bf07ad2,29b7d356,activityDetection,2020-08-04T07:04:13+02:00,file,true,20200815213947-RCNX0427.JPG,image/jpeg,,,\nbdf0a9e8,29b7d356,activityDetection,2020-08-04T07:04:13+02:00,file,true,20200815213947-RCNX0428.JPG,image/jpeg,,,\n7c5e4e07,29b7d356,activityDetection,2020-08-04T07:04:14+02:00,file,true,20200815213948-RCNX0429.JPG,image/jpeg,,,\n745a7960,29b7d356,activityDetection,2020-08-04T07:04:14+02:00,file,true,20200815213948-RCNX0430.JPG,image/jpeg,,,\nd6c62df3,29b7d356,activityDetection,2020-08-05T07:02:01+02:00,file,true,20200815213949-RCNX0481.JPG,image/jpeg,,,\n64e03524,29b7d356,activityDetection,2020-08-05T07:02:02+02:00,file,true,20200815213950-RCNX0482.JPG,image/jpeg,,,\nb6de2aaf,29b7d356,activityDetection,2020-08-05T07:02:03+02:00,file,true,20200815213951-RCNX0483.JPG,image/jpeg,,,\n6180f232,29b7d356,activityDetection,2020-08-05T07:02:03+02:00,file,true,20200815213951-RCNX0484.JPG,image/jpeg,,,\n6dc44acb,29b7d356,activityDetection,2020-08-05T07:02:04+02:00,file,true,20200815213951-RCNX0485.JPG,image/jpeg,,,\ne87af601,29b7d356,activityDetection,2020-08-05T07:02:05+02:00,file,true,20200815213953-RCNX0486.JPG,image/jpeg,,,\n4776e031,29b7d356,activityDetection,2020-08-05T07:02:05+02:00,file,true,20200815213954-RCNX0487.JPG,image/jpeg,,,\nb140bd0c,29b7d356,activityDetection,2020-08-05T07:02:06+02:00,file,true,20200815213954-RCNX0488.JPG,image/jpeg,,,\n9d0e655e,29b7d356,activityDetection,2020-08-05T07:02:06+02:00,file,true,20200815213954-RCNX0489.JPG,image/jpeg,,,\n7c304fdb,29b7d356,activityDetection,2020-08-05T07:02:07+02:00,file,true,20200815213955-RCNX0490.JPG,image/jpeg,,,\ne9ccfa09,29b7d356,activityDetection,2020-08-08T06:20:35+02:00,file,true,20200815213953-RCNX0601.JPG,image/jpeg,,,\nb5781dba,29b7d356,activityDetection,2020-08-08T06:20:35+02:00,file,true,20200815213954-RCNX0602.JPG,image/jpeg,,,\n459dddf7,29b7d356,activityDetection,2020-08-08T06:20:36+02:00,file,true,20200815213954-RCNX0603.JPG,image/jpeg,,,\necf09d2b,29b7d356,activityDetection,2020-08-08T06:20:37+02:00,file,true,20200815213955-RCNX0604.JPG,image/jpeg,,,\n36c14ad3,29b7d356,activityDetection,2020-08-08T06:20:37+02:00,file,true,20200815213955-RCNX0605.JPG,image/jpeg,,,\ne61ffa75,29b7d356,activityDetection,2020-08-08T06:20:38+02:00,file,true,20200815213955-RCNX0606.JPG,image/jpeg,,,\n76490dff,29b7d356,activityDetection,2020-08-08T06:20:38+02:00,file,true,20200815213955-RCNX0607.JPG,image/jpeg,,,\nf28ece39,29b7d356,activityDetection,2020-08-08T06:20:39+02:00,file,true,20200815213955-RCNX0608.JPG,image/jpeg,,,\n832a486a,29b7d356,activityDetection,2020-08-08T06:20:40+02:00,file,true,20200815213955-RCNX0609.JPG,image/jpeg,,,\naaf4fd97,29b7d356,activityDetection,2020-08-08T06:20:40+02:00,file,true,20200815213955-RCNX0610.JPG,image/jpeg,,,\nb42ddc97,577b543a,timeLapse,2020-06-19T23:00:00+02:00,file,true,20200811211203-RCNX0001.JPG,image/jpeg,,,\n72a7147a,577b543a,timeLapse,2020-06-20T00:00:00+02:00,file,true,20200811211203-RCNX0002.JPG,image/jpeg,,,\n44201e9e,577b543a,activityDetection,2020-06-20T00:05:55+02:00,file,true,20200811211203-RCNX0003.JPG,image/jpeg,,,\n4c8086c7,577b543a,activityDetection,2020-06-20T00:05:55+02:00,file,true,20200811211203-RCNX0004.JPG,image/jpeg,,,\naea55534,577b543a,activityDetection,2020-06-20T00:05:56+02:00,file,true,20200811211203-RCNX0005.JPG,image/jpeg,,,\n7329cccb,577b543a,activityDetection,2020-06-20T00:05:57+02:00,file,true,20200811211204-RCNX0006.JPG,image/jpeg,,,\n46fb91af,577b543a,activityDetection,2020-06-20T00:05:57+02:00,file,true,20200811211204-RCNX0007.JPG,image/jpeg,,,\n8608b7ef,577b543a,activityDetection,2020-06-20T00:05:58+02:00,file,true,20200811211204-RCNX0008.JPG,image/jpeg,,,\n6709f244,577b543a,activityDetection,2020-06-20T00:05:58+02:00,file,true,20200811211204-RCNX0009.JPG,image/jpeg,,,\nd1f2810a,577b543a,activityDetection,2020-06-20T00:05:59+02:00,file,true,20200811211204-RCNX0010.JPG,image/jpeg,,,\nfe0b0683,577b543a,activityDetection,2020-06-20T00:06:00+02:00,file,true,20200811211205-RCNX0011.JPG,image/jpeg,,,\na4a2edd4,577b543a,activityDetection,2020-06-20T00:06:00+02:00,file,true,20200811211205-RCNX0012.JPG,image/jpeg,,,\na8848796,577b543a,activityDetection,2020-06-20T00:31:51+02:00,file,true,20200811211205-RCNX0013.JPG,image/jpeg,,,\ne470918a,577b543a,activityDetection,2020-06-20T00:31:51+02:00,file,true,20200811211205-RCNX0014.JPG,image/jpeg,,,\n5ff74dc7,577b543a,activityDetection,2020-06-20T00:31:52+02:00,file,true,20200811211205-RCNX0015.JPG,image/jpeg,,,\n27e8fb0c,577b543a,activityDetection,2020-06-20T00:31:53+02:00,file,true,20200811211206-RCNX0016.JPG,image/jpeg,,,\n9721100f,577b543a,activityDetection,2020-06-20T00:31:53+02:00,file,true,20200811211206-RCNX0017.JPG,image/jpeg,,,\n356cae2f,577b543a,activityDetection,2020-06-20T00:31:54+02:00,file,true,20200811211206-RCNX0018.JPG,image/jpeg,,,\n0ec13e8a,577b543a,activityDetection,2020-06-20T00:31:54+02:00,file,true,20200811211206-RCNX0019.JPG,image/jpeg,,,\nfde2387d,577b543a,activityDetection,2020-06-20T00:31:55+02:00,file,true,20200811211206-RCNX0020.JPG,image/jpeg,,,\ne41c5c84,577b543a,activityDetection,2020-06-20T00:31:56+02:00,file,true,20200811211207-RCNX0021.JPG,image/jpeg,,,\n1d268bc4,577b543a,activityDetection,2020-06-20T00:31:56+02:00,file,true,20200811211207-RCNX0022.JPG,image/jpeg,,,\n91de8c9e,577b543a,activityDetection,2020-06-24T01:33:53+02:00,file,true,20200811211207-RCNX0056.JPG,image/jpeg,,,\n7f0758ac,577b543a,activityDetection,2020-06-24T01:33:54+02:00,file,true,20200811211207-RCNX0057.JPG,image/jpeg,,,\n7fc6cb24,577b543a,activityDetection,2020-06-24T01:33:54+02:00,file,true,20200811211207-RCNX0058.JPG,image/jpeg,,,\na7471c68,577b543a,activityDetection,2020-06-24T01:33:55+02:00,file,true,20200811211208-RCNX0059.JPG,image/jpeg,,,\nbb7db1c9,577b543a,activityDetection,2020-06-24T01:33:55+02:00,file,true,20200811211208-RCNX0060.JPG,image/jpeg,,,\n5b0ccf8a,577b543a,activityDetection,2020-06-24T01:33:56+02:00,file,true,20200811211208-RCNX0061.JPG,image/jpeg,,,\nb2d9a8fd,577b543a,activityDetection,2020-06-24T01:33:57+02:00,file,true,20200811211208-RCNX0062.JPG,image/jpeg,,,\n85d6e8af,577b543a,activityDetection,2020-06-24T01:33:57+02:00,file,true,20200811211208-RCNX0063.JPG,image/jpeg,,,\n44ea67af,577b543a,activityDetection,2020-06-24T01:33:58+02:00,file,true,20200811211208-RCNX0064.JPG,image/jpeg,,,\n8e22f5a4,577b543a,activityDetection,2020-06-24T01:33:58+02:00,file,true,20200811211209-RCNX0065.JPG,image/jpeg,,,\nf011d0e6,577b543a,activityDetection,2020-06-26T04:09:25+02:00,file,true,20200811211209-RCNX0084.JPG,image/jpeg,,,\nb3374ef1,577b543a,activityDetection,2020-06-26T04:09:25+02:00,file,true,20200811211209-RCNX0085.JPG,image/jpeg,,,\n1c601054,577b543a,activityDetection,2020-06-26T04:09:26+02:00,file,true,20200811211209-RCNX0086.JPG,image/jpeg,,,\nb43f1608,577b543a,activityDetection,2020-06-26T04:09:27+02:00,file,true,20200811211209-RCNX0087.JPG,image/jpeg,,,\n81523d1f,577b543a,activityDetection,2020-06-26T04:09:27+02:00,file,true,20200811211210-RCNX0088.JPG,image/jpeg,,,\nf4a5ec0f,577b543a,activityDetection,2020-06-26T04:09:28+02:00,file,true,20200811211210-RCNX0089.JPG,image/jpeg,,,\n5e8f4538,577b543a,activityDetection,2020-06-26T04:09:28+02:00,file,true,20200811211210-RCNX0090.JPG,image/jpeg,,,\nee7f52c4,577b543a,activityDetection,2020-06-26T04:09:29+02:00,file,true,20200811211210-RCNX0091.JPG,image/jpeg,,,\n825e9af1,577b543a,activityDetection,2020-06-26T04:09:30+02:00,file,true,20200811211210-RCNX0092.JPG,image/jpeg,,,\n2e611f13,577b543a,activityDetection,2020-06-26T04:09:30+02:00,file,true,20200811211211-RCNX0093.JPG,image/jpeg,,,\ne9c1a382,577b543a,activityDetection,2020-06-29T00:01:12+02:00,file,true,20200811211211-RCNX0114.JPG,image/jpeg,,,\n3e0b2565,577b543a,activityDetection,2020-06-29T00:01:13+02:00,file,true,20200811211211-RCNX0115.JPG,image/jpeg,,,\n58501b0d,577b543a,activityDetection,2020-06-29T00:01:13+02:00,file,true,20200811211211-RCNX0116.JPG,image/jpeg,,,\n9bbdcb82,577b543a,activityDetection,2020-06-29T00:01:14+02:00,file,true,20200811211211-RCNX0117.JPG,image/jpeg,,,\n9a4c6e25,577b543a,activityDetection,2020-06-29T00:01:15+02:00,file,true,20200811211212-RCNX0118.JPG,image/jpeg,,,\neb72150b,577b543a,activityDetection,2020-06-29T00:01:15+02:00,file,true,20200811211212-RCNX0119.JPG,image/jpeg,,,\n9d18218f,577b543a,activityDetection,2020-06-29T00:01:16+02:00,file,true,20200811211212-RCNX0120.JPG,image/jpeg,,,\n22d2744a,577b543a,activityDetection,2020-06-29T00:01:16+02:00,file,true,20200811211212-RCNX0121.JPG,image/jpeg,,,\nb1035c2c,577b543a,activityDetection,2020-06-29T00:01:17+02:00,file,true,20200811211212-RCNX0122.JPG,image/jpeg,,,\n5549cb29,577b543a,activityDetection,2020-06-29T00:01:18+02:00,file,true,20200811211213-RCNX0123.JPG,image/jpeg,,,\nb1d97da9,577b543a,timeLapse,2020-06-29T01:00:00+02:00,file,true,20200811211213-RCNX0124.JPG,image/jpeg,,,\n66b353fe,577b543a,activityDetection,2020-06-29T01:33:16+02:00,file,true,20200811211213-RCNX0125.JPG,image/jpeg,,,\n70e796b3,577b543a,activityDetection,2020-06-29T01:33:17+02:00,file,true,20200811211213-RCNX0126.JPG,image/jpeg,,,\n920395a6,577b543a,activityDetection,2020-06-29T01:33:17+02:00,file,true,20200811211214-RCNX0127.JPG,image/jpeg,,,\n00459931,577b543a,activityDetection,2020-06-29T01:33:18+02:00,file,true,20200811211214-RCNX0128.JPG,image/jpeg,,,\n19e4aad1,577b543a,activityDetection,2020-06-29T01:33:19+02:00,file,true,20200811211214-RCNX0129.JPG,image/jpeg,,,\n98e3c269,577b543a,activityDetection,2020-06-29T01:33:19+02:00,file,true,20200811211214-RCNX0130.JPG,image/jpeg,,,\n0369fc25,577b543a,activityDetection,2020-06-29T01:33:20+02:00,file,true,20200811211214-RCNX0131.JPG,image/jpeg,,,\n887f68b4,577b543a,activityDetection,2020-06-29T01:33:20+02:00,file,true,20200811211215-RCNX0132.JPG,image/jpeg,,,\nfd0b77ba,577b543a,activityDetection,2020-06-29T01:33:21+02:00,file,true,20200811211215-RCNX0133.JPG,image/jpeg,,,\n5ca80c6b,577b543a,activityDetection,2020-06-29T01:33:22+02:00,file,true,20200811211215-RCNX0134.JPG,image/jpeg,,,\nfb58a2b9,62c200a9,activityDetection,2021-03-27T21:38:18+01:00,file,true,20210531082531-RCNX0001.JPG,image/jpeg,,,\n0bb2566e,62c200a9,activityDetection,2021-03-27T21:38:18+01:00,file,true,20210531082531-RCNX0002.JPG,image/jpeg,,,\na6a7a04c,62c200a9,activityDetection,2021-03-27T21:38:19+01:00,file,true,20210531082531-RCNX0003.JPG,image/jpeg,,,\nf47b05e6,62c200a9,activityDetection,2021-03-27T21:38:20+01:00,file,true,20210531082531-RCNX0004.JPG,image/jpeg,,,\n8c541e7b,62c200a9,activityDetection,2021-03-27T21:38:20+01:00,file,true,20210531082531-RCNX0005.JPG,image/jpeg,,,\ne6c2cb72,62c200a9,activityDetection,2021-03-27T21:38:21+01:00,file,true,20210531082531-RCNX0006.JPG,image/jpeg,,,\n3945bb1f,62c200a9,activityDetection,2021-03-27T21:38:21+01:00,file,true,20210531082532-RCNX0007.JPG,image/jpeg,,,\nad62d7b9,62c200a9,activityDetection,2021-03-27T21:38:22+01:00,file,true,20210531082532-RCNX0008.JPG,image/jpeg,,,\n7b95c483,62c200a9,activityDetection,2021-03-27T21:38:23+01:00,file,true,20210531082532-RCNX0009.JPG,image/jpeg,,,\nf24826a2,62c200a9,activityDetection,2021-03-27T21:38:23+01:00,file,true,20210531082532-RCNX0010.JPG,image/jpeg,,,\n6adcb0d3,62c200a9,activityDetection,2021-03-31T23:59:15+01:00,file,true,20210531082532-RCNX0011.JPG,image/jpeg,,,\n6cfb86c2,62c200a9,activityDetection,2021-03-31T23:59:16+01:00,file,true,20210531082533-RCNX0012.JPG,image/jpeg,,,\n8bfed477,62c200a9,activityDetection,2021-03-31T23:59:16+01:00,file,true,20210531082533-RCNX0013.JPG,image/jpeg,,,\nea08135b,62c200a9,activityDetection,2021-03-31T23:59:17+01:00,file,true,20210531082533-RCNX0014.JPG,image/jpeg,,,\n32e60a80,62c200a9,activityDetection,2021-03-31T23:59:18+01:00,file,true,20210531082534-RCNX0015.JPG,image/jpeg,,,\nc06b89ab,62c200a9,activityDetection,2021-03-31T23:59:18+01:00,file,true,20210531082534-RCNX0016.JPG,image/jpeg,,,\ndbcdbe76,62c200a9,activityDetection,2021-03-31T23:59:19+01:00,file,true,20210531082534-RCNX0017.JPG,image/jpeg,,,\n4505f794,62c200a9,activityDetection,2021-03-31T23:59:19+01:00,file,true,20210531082534-RCNX0018.JPG,image/jpeg,,,\n77168866,62c200a9,activityDetection,2021-03-31T23:59:20+01:00,file,true,20210531082535-RCNX0019.JPG,image/jpeg,,,\n8076df58,62c200a9,activityDetection,2021-03-31T23:59:21+01:00,file,true,20210531082535-RCNX0020.JPG,image/jpeg,,,\n0e98b93e,62c200a9,activityDetection,2021-04-05T20:08:33+01:00,file,true,20210531082535-RCNX0021.JPG,image/jpeg,,,\nbe8fe0df,62c200a9,activityDetection,2021-04-05T20:08:34+01:00,file,true,20210531082535-RCNX0022.JPG,image/jpeg,,,\n13b58ff5,62c200a9,activityDetection,2021-04-05T20:08:34+01:00,file,true,20210531082535-RCNX0023.JPG,image/jpeg,,,\nd8427514,62c200a9,activityDetection,2021-04-05T20:08:35+01:00,file,true,20210531082536-RCNX0024.JPG,image/jpeg,,,\n2e2ae3f0,62c200a9,activityDetection,2021-04-05T20:08:35+01:00,file,true,20210531082536-RCNX0025.JPG,image/jpeg,,,\na552145d,62c200a9,activityDetection,2021-04-05T20:08:36+01:00,file,true,20210531082536-RCNX0026.JPG,image/jpeg,,,\n1bd866b3,62c200a9,activityDetection,2021-04-05T20:08:37+01:00,file,true,20210531082537-RCNX0027.JPG,image/jpeg,,,\nbf610120,62c200a9,activityDetection,2021-04-05T20:08:37+01:00,file,true,20210531082537-RCNX0028.JPG,image/jpeg,,,\nabcc45d4,62c200a9,activityDetection,2021-04-05T20:08:38+01:00,file,true,20210531082537-RCNX0029.JPG,image/jpeg,,,\n1065da4b,62c200a9,activityDetection,2021-04-05T20:08:38+01:00,file,true,20210531082538-RCNX0030.JPG,image/jpeg,,,\n7ab33b3a,62c200a9,activityDetection,2021-04-11T20:43:09+01:00,20210531082538-RCNX0031.JPG,true,20210531082538-RCNX0031.JPG,image/jpeg,,,\nd9ef08ec,62c200a9,activityDetection,2021-04-11T20:43:10+01:00,20210531082538-RCNX0032.JPG,true,20210531082538-RCNX0032.JPG,image/jpeg,,,\naebe5b85,62c200a9,activityDetection,2021-04-11T20:43:10+01:00,20210531082539-RCNX0033.JPG,true,20210531082539-RCNX0033.JPG,image/jpeg,,,\ne638613e,62c200a9,activityDetection,2021-04-11T20:43:11+01:00,20210531082539-RCNX0034.JPG,true,20210531082539-RCNX0034.JPG,image/jpeg,,,\nc40a4854,62c200a9,activityDetection,2021-04-11T20:43:12+01:00,20210531082539-RCNX0035.JPG,true,20210531082539-RCNX0035.JPG,image/jpeg,,,\nfd2f32cc,62c200a9,activityDetection,2021-04-11T20:43:12+01:00,20210531082540-RCNX0036.JPG,true,20210531082540-RCNX0036.JPG,image/jpeg,,,\nb6a04f58,62c200a9,activityDetection,2021-04-11T20:43:13+01:00,20210531082540-RCNX0037.JPG,true,20210531082540-RCNX0037.JPG,image/jpeg,,,\n9c58aea8,62c200a9,activityDetection,2021-04-11T20:43:13+01:00,20210531082540-RCNX0038.JPG,true,20210531082540-RCNX0038.JPG,image/jpeg,,,\nad03acb4,62c200a9,activityDetection,2021-04-11T20:43:14+01:00,20210531082540-RCNX0039.JPG,true,20210531082540-RCNX0039.JPG,image/jpeg,,,\n3b185b03,62c200a9,activityDetection,2021-04-11T20:43:15+01:00,20210531082541-RCNX0040.JPG,true,20210531082541-RCNX0040.JPG,image/jpeg,,,\n', "observations.csv": "observationID,deploymentID,mediaID,eventID,eventStart,eventEnd,observationLevel,observationType,cameraSetupType,scientificName,count,lifeStage,sex,behavior,individualID,individualPositionRadius,individualPositionAngle,individualSpeed,bboxX,bboxY,bboxWidth,bboxHeight,classificationMethod,classifiedBy,classificationTimestamp,classificationProbability,observationTags,observationComments\n705e6036,00a2c20d,,4bb69c45,2020-05-30T02:57:37Z,2020-05-30T02:57:44Z,event,animal,,Anas platyrhynchos,1,adult,female,foraging,,,,,,,,,human,observer 1,2020-07-09T09:39:52Z,,,\n07840dcc_1,00a2c20d,07840dcc,4bb69c45,2020-05-30T02:57:37Z,2020-05-30T02:57:37Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n401386c7_1,00a2c20d,401386c7,4bb69c45,2020-05-30T02:57:40Z,2020-05-30T02:57:40Z,media,animal,,Anas platyrhynchos,1,adult,female,foraging,,,,,,,,,human,observer 1,,,,\nca3ff293_1,00a2c20d,ca3ff293,4bb69c45,2020-05-30T02:57:40Z,2020-05-30T02:57:40Z,media,animal,,Anas platyrhynchos,1,adult,female,foraging,,,,,,,,,human,observer 1,,,,\ne8b8e44c_1,00a2c20d,e8b8e44c,4bb69c45,2020-05-30T02:57:41Z,2020-05-30T02:57:41Z,media,animal,,Anas platyrhynchos,1,adult,female,foraging,,,,,,,,,human,observer 1,,,,\nb8690a15_1,00a2c20d,b8690a15,4bb69c45,2020-05-30T02:57:41Z,2020-05-30T02:57:41Z,media,animal,,Anas platyrhynchos,1,adult,female,foraging,,,,,,,,,human,observer 1,,,,\n64734615_1,00a2c20d,64734615,4bb69c45,2020-05-30T02:57:42Z,2020-05-30T02:57:42Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n12ce5004_1,00a2c20d,12ce5004,4bb69c45,2020-05-30T02:57:43Z,2020-05-30T02:57:43Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nf372acaf_1,00a2c20d,f372acaf,4bb69c45,2020-05-30T02:57:43Z,2020-05-30T02:57:43Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n97140835_1,00a2c20d,97140835,4bb69c45,2020-05-30T02:57:44Z,2020-05-30T02:57:44Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nd1326349_1,00a2c20d,d1326349,4bb69c45,2020-05-30T02:57:44Z,2020-05-30T02:57:44Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n1fcdba64,00a2c20d,,f99bfff4,2020-05-31T04:05:10Z,2020-05-31T04:05:16Z,event,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,2020-07-09T09:40:44Z,,,\n017e3d07_1,00a2c20d,017e3d07,f99bfff4,2020-05-31T04:05:10Z,2020-05-31T04:05:10Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\ne82ea167_1,00a2c20d,e82ea167,f99bfff4,2020-05-31T04:05:11Z,2020-05-31T04:05:11Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n8aab9351_1,00a2c20d,8aab9351,f99bfff4,2020-05-31T04:05:11Z,2020-05-31T04:05:11Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\ndd543fc8_1,00a2c20d,dd543fc8,f99bfff4,2020-05-31T04:05:12Z,2020-05-31T04:05:12Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n6affb228_1,00a2c20d,6affb228,f99bfff4,2020-05-31T04:05:13Z,2020-05-31T04:05:13Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nef3afb3b_1,00a2c20d,ef3afb3b,f99bfff4,2020-05-31T04:05:13Z,2020-05-31T04:05:13Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n29aef5c3_1,00a2c20d,29aef5c3,f99bfff4,2020-05-31T04:05:14Z,2020-05-31T04:05:14Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n200e99c0_1,00a2c20d,200e99c0,f99bfff4,2020-05-31T04:05:14Z,2020-05-31T04:05:14Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n97b70ded_1,00a2c20d,97b70ded,f99bfff4,2020-05-31T04:05:15Z,2020-05-31T04:05:15Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nbbd0d520_1,00a2c20d,bbd0d520,f99bfff4,2020-05-31T04:05:16Z,2020-05-31T04:05:16Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n4729dc5c,00a2c20d,,45abeadc,2020-05-31T20:06:43Z,2020-05-31T20:07:36Z,event,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,2020-07-09T09:41:22Z,,swimDirection:across,\n75e6d1df_1,00a2c20d,75e6d1df,45abeadc,2020-05-31T20:06:43Z,2020-05-31T20:06:43Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,swimDirection:across,\n948c2184_1,00a2c20d,948c2184,45abeadc,2020-05-31T20:06:44Z,2020-05-31T20:06:44Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,swimDirection:across,\n8f0c5a8c_1,00a2c20d,8f0c5a8c,45abeadc,2020-05-31T20:06:44Z,2020-05-31T20:06:44Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,swimDirection:across,\n50d30a87_1,00a2c20d,50d30a87,45abeadc,2020-05-31T20:06:45Z,2020-05-31T20:06:45Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,swimDirection:across,\nbdd7481f_1,00a2c20d,bdd7481f,45abeadc,2020-05-31T20:06:46Z,2020-05-31T20:06:46Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,swimDirection:across,\nc459b1f0_1,00a2c20d,c459b1f0,45abeadc,2020-05-31T20:06:46Z,2020-05-31T20:06:46Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,swimDirection:across,\ndbf41369_1,00a2c20d,dbf41369,45abeadc,2020-05-31T20:06:47Z,2020-05-31T20:06:47Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,swimDirection:across,\nbdfc4e2d_1,00a2c20d,bdfc4e2d,45abeadc,2020-05-31T20:06:47Z,2020-05-31T20:06:47Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,swimDirection:across,\n7a1ac372_1,00a2c20d,7a1ac372,45abeadc,2020-05-31T20:06:48Z,2020-05-31T20:06:48Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,swimDirection:across,\n6528fd34_1,00a2c20d,6528fd34,45abeadc,2020-05-31T20:06:49Z,2020-05-31T20:06:49Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\ndafafac8_1,00a2c20d,dafafac8,45abeadc,2020-05-31T20:06:51Z,2020-05-31T20:06:51Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n45ddded1_1,00a2c20d,45ddded1,45abeadc,2020-05-31T20:06:52Z,2020-05-31T20:06:52Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n998bdc6a_1,00a2c20d,998bdc6a,45abeadc,2020-05-31T20:06:52Z,2020-05-31T20:06:52Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n3348ffed_1,00a2c20d,3348ffed,45abeadc,2020-05-31T20:06:53Z,2020-05-31T20:06:53Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n4d6cd9b6_1,00a2c20d,4d6cd9b6,45abeadc,2020-05-31T20:06:54Z,2020-05-31T20:06:54Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nde1a05d2_1,00a2c20d,de1a05d2,45abeadc,2020-05-31T20:06:54Z,2020-05-31T20:06:54Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nd7841986_1,00a2c20d,d7841986,45abeadc,2020-05-31T20:06:55Z,2020-05-31T20:06:55Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n9447bae7_1,00a2c20d,9447bae7,45abeadc,2020-05-31T20:06:55Z,2020-05-31T20:06:55Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n33b63cf8_1,00a2c20d,33b63cf8,45abeadc,2020-05-31T20:06:56Z,2020-05-31T20:06:56Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nc07290d8_1,00a2c20d,c07290d8,45abeadc,2020-05-31T20:06:57Z,2020-05-31T20:06:57Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n8e7f37f4_1,00a2c20d,8e7f37f4,45abeadc,2020-05-31T20:07:30Z,2020-05-31T20:07:30Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n1f1217b7_1,00a2c20d,1f1217b7,45abeadc,2020-05-31T20:07:31Z,2020-05-31T20:07:31Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n1640ad29_1,00a2c20d,1640ad29,45abeadc,2020-05-31T20:07:31Z,2020-05-31T20:07:31Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\nf633bdc2_1,00a2c20d,f633bdc2,45abeadc,2020-05-31T20:07:32Z,2020-05-31T20:07:32Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n209dc64d_1,00a2c20d,209dc64d,45abeadc,2020-05-31T20:07:33Z,2020-05-31T20:07:33Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n87cb0fcb_1,00a2c20d,87cb0fcb,45abeadc,2020-05-31T20:07:33Z,2020-05-31T20:07:33Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n3868adcc_1,00a2c20d,3868adcc,45abeadc,2020-05-31T20:07:34Z,2020-05-31T20:07:34Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n690535a6_1,00a2c20d,690535a6,45abeadc,2020-05-31T20:07:34Z,2020-05-31T20:07:34Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\nb6fa4933_1,00a2c20d,b6fa4933,45abeadc,2020-05-31T20:07:35Z,2020-05-31T20:07:35Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\nf418bc6c_1,00a2c20d,f418bc6c,45abeadc,2020-05-31T20:07:36Z,2020-05-31T20:07:36Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\na3cf89e5,00a2c20d,,ea72c74f,2020-06-05T02:49:20Z,2020-06-05T02:49:32Z,event,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n6f8b7649_1,00a2c20d,6f8b7649,ea72c74f,2020-06-05T02:49:20Z,2020-06-05T02:49:20Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nb14ddd01_1,00a2c20d,b14ddd01,ea72c74f,2020-06-05T02:49:21Z,2020-06-05T02:49:21Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nd9ece6b1_1,00a2c20d,d9ece6b1,ea72c74f,2020-06-05T02:49:21Z,2020-06-05T02:49:21Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n82d92d53_1,00a2c20d,82d92d53,ea72c74f,2020-06-05T02:49:22Z,2020-06-05T02:49:22Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nc809222e_1,00a2c20d,c809222e,ea72c74f,2020-06-05T02:49:23Z,2020-06-05T02:49:23Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nd764dd29_1,00a2c20d,d764dd29,ea72c74f,2020-06-05T02:49:23Z,2020-06-05T02:49:23Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n930275a5_1,00a2c20d,930275a5,ea72c74f,2020-06-05T02:49:24Z,2020-06-05T02:49:24Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nb090ecb5_1,00a2c20d,b090ecb5,ea72c74f,2020-06-05T02:49:24Z,2020-06-05T02:49:24Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n44122af3_1,00a2c20d,44122af3,ea72c74f,2020-06-05T02:49:25Z,2020-06-05T02:49:25Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n35c804f5_1,00a2c20d,35c804f5,ea72c74f,2020-06-05T02:49:26Z,2020-06-05T02:49:26Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\ne43ed570_1,00a2c20d,e43ed570,ea72c74f,2020-06-05T02:49:27Z,2020-06-05T02:49:27Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n89bb0355_1,00a2c20d,89bb0355,ea72c74f,2020-06-05T02:49:27Z,2020-06-05T02:49:27Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n6aa925c4_1,00a2c20d,6aa925c4,ea72c74f,2020-06-05T02:49:28Z,2020-06-05T02:49:28Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n131f5288_1,00a2c20d,131f5288,ea72c74f,2020-06-05T02:49:29Z,2020-06-05T02:49:29Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\na4c9b59d_1,00a2c20d,a4c9b59d,ea72c74f,2020-06-05T02:49:29Z,2020-06-05T02:49:29Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nd3494c50_1,00a2c20d,d3494c50,ea72c74f,2020-06-05T02:49:30Z,2020-06-05T02:49:30Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n0b0dc7b2_1,00a2c20d,0b0dc7b2,ea72c74f,2020-06-05T02:49:30Z,2020-06-05T02:49:30Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n90e03429_1,00a2c20d,90e03429,ea72c74f,2020-06-05T02:49:31Z,2020-06-05T02:49:31Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\na0a65a78_1,00a2c20d,a0a65a78,ea72c74f,2020-06-05T02:49:32Z,2020-06-05T02:49:32Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n9c1a5f4a_1,00a2c20d,9c1a5f4a,ea72c74f,2020-06-05T02:49:32Z,2020-06-05T02:49:32Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n254635b0,00a2c20d,,52107a58,2020-06-06T04:11:07Z,2020-06-06T04:11:13Z,event,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,2020-07-09T09:43:19Z,,,\n22a452e1,00a2c20d,,52107a58,2020-06-06T04:11:07Z,2020-06-06T04:11:13Z,event,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,2020-07-09T09:43:06Z,,,\na33837bf_1,00a2c20d,a33837bf,52107a58,2020-06-06T04:11:07Z,2020-06-06T04:11:07Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\na33837bf_2,00a2c20d,a33837bf,52107a58,2020-06-06T04:11:07Z,2020-06-06T04:11:07Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\na4c90844_1,00a2c20d,a4c90844,52107a58,2020-06-06T04:11:08Z,2020-06-06T04:11:08Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\na4c90844_2,00a2c20d,a4c90844,52107a58,2020-06-06T04:11:08Z,2020-06-06T04:11:08Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\nb8d6c1ec_1,00a2c20d,b8d6c1ec,52107a58,2020-06-06T04:11:09Z,2020-06-06T04:11:09Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nb8d6c1ec_2,00a2c20d,b8d6c1ec,52107a58,2020-06-06T04:11:09Z,2020-06-06T04:11:09Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\n9c4b83d9_1,00a2c20d,9c4b83d9,52107a58,2020-06-06T04:11:09Z,2020-06-06T04:11:09Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n9c4b83d9_2,00a2c20d,9c4b83d9,52107a58,2020-06-06T04:11:09Z,2020-06-06T04:11:09Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\n7e4de13b_1,00a2c20d,7e4de13b,52107a58,2020-06-06T04:11:10Z,2020-06-06T04:11:10Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n7e4de13b_2,00a2c20d,7e4de13b,52107a58,2020-06-06T04:11:10Z,2020-06-06T04:11:10Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\n72366a31_1,00a2c20d,72366a31,52107a58,2020-06-06T04:11:11Z,2020-06-06T04:11:11Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n72366a31_2,00a2c20d,72366a31,52107a58,2020-06-06T04:11:11Z,2020-06-06T04:11:11Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\na55b821f_1,00a2c20d,a55b821f,52107a58,2020-06-06T04:11:11Z,2020-06-06T04:11:11Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\na55b821f_2,00a2c20d,a55b821f,52107a58,2020-06-06T04:11:11Z,2020-06-06T04:11:11Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\n28290b2c_1,00a2c20d,28290b2c,52107a58,2020-06-06T04:11:12Z,2020-06-06T04:11:12Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n28290b2c_2,00a2c20d,28290b2c,52107a58,2020-06-06T04:11:12Z,2020-06-06T04:11:12Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\n53446511_1,00a2c20d,53446511,52107a58,2020-06-06T04:11:12Z,2020-06-06T04:11:12Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n53446511_2,00a2c20d,53446511,52107a58,2020-06-06T04:11:12Z,2020-06-06T04:11:12Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\n7d3e106e_1,00a2c20d,7d3e106e,52107a58,2020-06-06T04:11:13Z,2020-06-06T04:11:13Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n7d3e106e_2,00a2c20d,7d3e106e,52107a58,2020-06-06T04:11:13Z,2020-06-06T04:11:13Z,media,animal,,Anas platyrhynchos,9,juvenile,,,,,,,,,,,human,observer 1,,,,\n277b2a9f,00a2c20d,,7363b68a,2020-06-09T03:16:11Z,2020-06-09T03:16:17Z,event,animal,,Anas platyrhynchos,4,adult,male,foraging,,,,,,,,,human,observer 1,2023-02-02T13:56:25Z,,,\nb1e03fbb_1,00a2c20d,b1e03fbb,7363b68a,2020-06-09T03:16:11Z,2020-06-09T03:16:11Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\nf69cf443_1,00a2c20d,f69cf443,7363b68a,2020-06-09T03:16:12Z,2020-06-09T03:16:12Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\n235078cc_1,00a2c20d,235078cc,7363b68a,2020-06-09T03:16:13Z,2020-06-09T03:16:13Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\n8b8ba813_1,00a2c20d,8b8ba813,7363b68a,2020-06-09T03:16:13Z,2020-06-09T03:16:13Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\nb5e07538_1,00a2c20d,b5e07538,7363b68a,2020-06-09T03:16:14Z,2020-06-09T03:16:14Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\nf38e18d4_1,00a2c20d,f38e18d4,7363b68a,2020-06-09T03:16:14Z,2020-06-09T03:16:14Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\n67aecf0d_1,00a2c20d,67aecf0d,7363b68a,2020-06-09T03:16:15Z,2020-06-09T03:16:15Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\nfc05b93d_1,00a2c20d,fc05b93d,7363b68a,2020-06-09T03:16:16Z,2020-06-09T03:16:16Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\n46ee4572_1,00a2c20d,46ee4572,7363b68a,2020-06-09T03:16:16Z,2020-06-09T03:16:16Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\n2840949c_1,00a2c20d,2840949c,7363b68a,2020-06-09T03:16:17Z,2020-06-09T03:16:17Z,media,animal,,Anas platyrhynchos,4,adult,male,,,,,,,,,,human,observer 1,,,,\n05230014,00a2c20d,,79204343,2020-06-12T04:04:29Z,2020-06-12T04:04:55Z,event,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,2023-02-02T13:57:58Z,,,\n5ead5692,00a2c20d,,79204343,2020-06-12T04:04:29Z,2020-06-12T04:04:55Z,event,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,2020-07-09T09:44:39Z,,,\n29939500,00a2c20d,,79204343,2020-06-12T04:04:29Z,2020-06-12T04:04:55Z,event,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,2020-07-09T09:44:50Z,,,\ne68deaed_1,00a2c20d,e68deaed,79204343,2020-06-12T04:04:29Z,2020-06-12T04:04:29Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\ne68deaed_2,00a2c20d,e68deaed,79204343,2020-06-12T04:04:29Z,2020-06-12T04:04:29Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\ne68deaed_3,00a2c20d,e68deaed,79204343,2020-06-12T04:04:29Z,2020-06-12T04:04:29Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nc5efbcb3_1,00a2c20d,c5efbcb3,79204343,2020-06-12T04:04:30Z,2020-06-12T04:04:30Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\nc5efbcb3_2,00a2c20d,c5efbcb3,79204343,2020-06-12T04:04:30Z,2020-06-12T04:04:30Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nc5efbcb3_3,00a2c20d,c5efbcb3,79204343,2020-06-12T04:04:30Z,2020-06-12T04:04:30Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n07eee194_1,00a2c20d,07eee194,79204343,2020-06-12T04:04:31Z,2020-06-12T04:04:31Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n07eee194_2,00a2c20d,07eee194,79204343,2020-06-12T04:04:31Z,2020-06-12T04:04:31Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n07eee194_3,00a2c20d,07eee194,79204343,2020-06-12T04:04:31Z,2020-06-12T04:04:31Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n479a93c4_1,00a2c20d,479a93c4,79204343,2020-06-12T04:04:31Z,2020-06-12T04:04:31Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n479a93c4_2,00a2c20d,479a93c4,79204343,2020-06-12T04:04:31Z,2020-06-12T04:04:31Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n479a93c4_3,00a2c20d,479a93c4,79204343,2020-06-12T04:04:31Z,2020-06-12T04:04:31Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n6d65f3e4_1,00a2c20d,6d65f3e4,79204343,2020-06-12T04:04:32Z,2020-06-12T04:04:32Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n6d65f3e4_2,00a2c20d,6d65f3e4,79204343,2020-06-12T04:04:32Z,2020-06-12T04:04:32Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n6d65f3e4_3,00a2c20d,6d65f3e4,79204343,2020-06-12T04:04:32Z,2020-06-12T04:04:32Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n5ba57018_1,00a2c20d,5ba57018,79204343,2020-06-12T04:04:32Z,2020-06-12T04:04:32Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n5ba57018_2,00a2c20d,5ba57018,79204343,2020-06-12T04:04:32Z,2020-06-12T04:04:32Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n5ba57018_3,00a2c20d,5ba57018,79204343,2020-06-12T04:04:32Z,2020-06-12T04:04:32Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nc39a0749_1,00a2c20d,c39a0749,79204343,2020-06-12T04:04:33Z,2020-06-12T04:04:33Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\nc39a0749_2,00a2c20d,c39a0749,79204343,2020-06-12T04:04:33Z,2020-06-12T04:04:33Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nc39a0749_3,00a2c20d,c39a0749,79204343,2020-06-12T04:04:33Z,2020-06-12T04:04:33Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nd2ed4389_1,00a2c20d,d2ed4389,79204343,2020-06-12T04:04:34Z,2020-06-12T04:04:34Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\nd2ed4389_2,00a2c20d,d2ed4389,79204343,2020-06-12T04:04:34Z,2020-06-12T04:04:34Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nd2ed4389_3,00a2c20d,d2ed4389,79204343,2020-06-12T04:04:34Z,2020-06-12T04:04:34Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n51549c25_1,00a2c20d,51549c25,79204343,2020-06-12T04:04:35Z,2020-06-12T04:04:35Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n51549c25_2,00a2c20d,51549c25,79204343,2020-06-12T04:04:35Z,2020-06-12T04:04:35Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n51549c25_3,00a2c20d,51549c25,79204343,2020-06-12T04:04:35Z,2020-06-12T04:04:35Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nb78bb29f_1,00a2c20d,b78bb29f,79204343,2020-06-12T04:04:35Z,2020-06-12T04:04:35Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\nb78bb29f_2,00a2c20d,b78bb29f,79204343,2020-06-12T04:04:35Z,2020-06-12T04:04:35Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nb78bb29f_3,00a2c20d,b78bb29f,79204343,2020-06-12T04:04:35Z,2020-06-12T04:04:35Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nd6785b65_1,00a2c20d,d6785b65,79204343,2020-06-12T04:04:41Z,2020-06-12T04:04:41Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\nd6785b65_2,00a2c20d,d6785b65,79204343,2020-06-12T04:04:41Z,2020-06-12T04:04:41Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nd6785b65_3,00a2c20d,d6785b65,79204343,2020-06-12T04:04:41Z,2020-06-12T04:04:41Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n2b860458_1,00a2c20d,2b860458,79204343,2020-06-12T04:04:42Z,2020-06-12T04:04:42Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n2b860458_2,00a2c20d,2b860458,79204343,2020-06-12T04:04:42Z,2020-06-12T04:04:42Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n2b860458_3,00a2c20d,2b860458,79204343,2020-06-12T04:04:42Z,2020-06-12T04:04:42Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nd45648b9_1,00a2c20d,d45648b9,79204343,2020-06-12T04:04:43Z,2020-06-12T04:04:43Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\nd45648b9_2,00a2c20d,d45648b9,79204343,2020-06-12T04:04:43Z,2020-06-12T04:04:43Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nd45648b9_3,00a2c20d,d45648b9,79204343,2020-06-12T04:04:43Z,2020-06-12T04:04:43Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\neecd8ce1_1,00a2c20d,eecd8ce1,79204343,2020-06-12T04:04:43Z,2020-06-12T04:04:43Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\neecd8ce1_2,00a2c20d,eecd8ce1,79204343,2020-06-12T04:04:43Z,2020-06-12T04:04:43Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\neecd8ce1_3,00a2c20d,eecd8ce1,79204343,2020-06-12T04:04:43Z,2020-06-12T04:04:43Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n48d26ebc_1,00a2c20d,48d26ebc,79204343,2020-06-12T04:04:44Z,2020-06-12T04:04:44Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n48d26ebc_2,00a2c20d,48d26ebc,79204343,2020-06-12T04:04:44Z,2020-06-12T04:04:44Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n48d26ebc_3,00a2c20d,48d26ebc,79204343,2020-06-12T04:04:44Z,2020-06-12T04:04:44Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n4afd0344_1,00a2c20d,4afd0344,79204343,2020-06-12T04:04:44Z,2020-06-12T04:04:44Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n4afd0344_2,00a2c20d,4afd0344,79204343,2020-06-12T04:04:44Z,2020-06-12T04:04:44Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n4afd0344_3,00a2c20d,4afd0344,79204343,2020-06-12T04:04:44Z,2020-06-12T04:04:44Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n916964ac_1,00a2c20d,916964ac,79204343,2020-06-12T04:04:45Z,2020-06-12T04:04:45Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n916964ac_2,00a2c20d,916964ac,79204343,2020-06-12T04:04:45Z,2020-06-12T04:04:45Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n916964ac_3,00a2c20d,916964ac,79204343,2020-06-12T04:04:45Z,2020-06-12T04:04:45Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n3e8e355a_1,00a2c20d,3e8e355a,79204343,2020-06-12T04:04:46Z,2020-06-12T04:04:46Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n3e8e355a_2,00a2c20d,3e8e355a,79204343,2020-06-12T04:04:46Z,2020-06-12T04:04:46Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n3e8e355a_3,00a2c20d,3e8e355a,79204343,2020-06-12T04:04:46Z,2020-06-12T04:04:46Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nb7792672_1,00a2c20d,b7792672,79204343,2020-06-12T04:04:46Z,2020-06-12T04:04:46Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\nb7792672_2,00a2c20d,b7792672,79204343,2020-06-12T04:04:46Z,2020-06-12T04:04:46Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nb7792672_3,00a2c20d,b7792672,79204343,2020-06-12T04:04:46Z,2020-06-12T04:04:46Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n1683dd3b_1,00a2c20d,1683dd3b,79204343,2020-06-12T04:04:47Z,2020-06-12T04:04:47Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n1683dd3b_2,00a2c20d,1683dd3b,79204343,2020-06-12T04:04:47Z,2020-06-12T04:04:47Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n1683dd3b_3,00a2c20d,1683dd3b,79204343,2020-06-12T04:04:47Z,2020-06-12T04:04:47Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\ne6c63f88_1,00a2c20d,e6c63f88,79204343,2020-06-12T04:04:49Z,2020-06-12T04:04:49Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\ne6c63f88_2,00a2c20d,e6c63f88,79204343,2020-06-12T04:04:49Z,2020-06-12T04:04:49Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\ne6c63f88_3,00a2c20d,e6c63f88,79204343,2020-06-12T04:04:49Z,2020-06-12T04:04:49Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n91a1ba54_1,00a2c20d,91a1ba54,79204343,2020-06-12T04:04:50Z,2020-06-12T04:04:50Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n91a1ba54_2,00a2c20d,91a1ba54,79204343,2020-06-12T04:04:50Z,2020-06-12T04:04:50Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n91a1ba54_3,00a2c20d,91a1ba54,79204343,2020-06-12T04:04:50Z,2020-06-12T04:04:50Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n233a2f40_1,00a2c20d,233a2f40,79204343,2020-06-12T04:04:51Z,2020-06-12T04:04:51Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n233a2f40_2,00a2c20d,233a2f40,79204343,2020-06-12T04:04:51Z,2020-06-12T04:04:51Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n233a2f40_3,00a2c20d,233a2f40,79204343,2020-06-12T04:04:51Z,2020-06-12T04:04:51Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n5e01e638_1,00a2c20d,5e01e638,79204343,2020-06-12T04:04:51Z,2020-06-12T04:04:51Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n5e01e638_2,00a2c20d,5e01e638,79204343,2020-06-12T04:04:51Z,2020-06-12T04:04:51Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n5e01e638_3,00a2c20d,5e01e638,79204343,2020-06-12T04:04:51Z,2020-06-12T04:04:51Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\ndadf1718_1,00a2c20d,dadf1718,79204343,2020-06-12T04:04:52Z,2020-06-12T04:04:52Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\ndadf1718_2,00a2c20d,dadf1718,79204343,2020-06-12T04:04:52Z,2020-06-12T04:04:52Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\ndadf1718_3,00a2c20d,dadf1718,79204343,2020-06-12T04:04:52Z,2020-06-12T04:04:52Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n643d63a4_1,00a2c20d,643d63a4,79204343,2020-06-12T04:04:52Z,2020-06-12T04:04:52Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n643d63a4_2,00a2c20d,643d63a4,79204343,2020-06-12T04:04:52Z,2020-06-12T04:04:52Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n643d63a4_3,00a2c20d,643d63a4,79204343,2020-06-12T04:04:52Z,2020-06-12T04:04:52Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n19744c44_1,00a2c20d,19744c44,79204343,2020-06-12T04:04:53Z,2020-06-12T04:04:53Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n19744c44_2,00a2c20d,19744c44,79204343,2020-06-12T04:04:53Z,2020-06-12T04:04:53Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n19744c44_3,00a2c20d,19744c44,79204343,2020-06-12T04:04:53Z,2020-06-12T04:04:53Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nedc345bc_1,00a2c20d,edc345bc,79204343,2020-06-12T04:04:54Z,2020-06-12T04:04:54Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\nedc345bc_2,00a2c20d,edc345bc,79204343,2020-06-12T04:04:54Z,2020-06-12T04:04:54Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nedc345bc_3,00a2c20d,edc345bc,79204343,2020-06-12T04:04:54Z,2020-06-12T04:04:54Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nb6e435f8_1,00a2c20d,b6e435f8,79204343,2020-06-12T04:04:54Z,2020-06-12T04:04:54Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\nb6e435f8_2,00a2c20d,b6e435f8,79204343,2020-06-12T04:04:54Z,2020-06-12T04:04:54Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nb6e435f8_3,00a2c20d,b6e435f8,79204343,2020-06-12T04:04:54Z,2020-06-12T04:04:54Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n54c5d869_1,00a2c20d,54c5d869,79204343,2020-06-12T04:04:55Z,2020-06-12T04:04:55Z,media,animal,,Ardea cinerea,1,adult,,,,,,,,,,,human,observer 1,,,,\n54c5d869_2,00a2c20d,54c5d869,79204343,2020-06-12T04:04:55Z,2020-06-12T04:04:55Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n54c5d869_3,00a2c20d,54c5d869,79204343,2020-06-12T04:04:55Z,2020-06-12T04:04:55Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\na9fa9969,00a2c20d,,14059fd2,2020-06-22T02:11:14Z,2020-06-22T02:11:20Z,event,animal,,Anas platyrhynchos,3,,,,,,,,,,,,human,observer 1,2023-02-02T14:00:39Z,,,\n4e417be8,00a2c20d,,14059fd2,2020-06-22T02:11:14Z,2020-06-22T02:11:20Z,event,animal,,Anas platyrhynchos,1,adult,male,foraging,,,,,,,,,human,observer 1,2023-02-02T14:00:46Z,,,\n9997f96e_1,00a2c20d,9997f96e,14059fd2,2020-06-22T02:11:14Z,2020-06-22T02:11:14Z,media,animal,,Anas platyrhynchos,3,,,,,,,,,,,,human,observer 1,,,,\n9997f96e_2,00a2c20d,9997f96e,14059fd2,2020-06-22T02:11:14Z,2020-06-22T02:11:14Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\ne4765ced_1,00a2c20d,e4765ced,14059fd2,2020-06-22T02:11:15Z,2020-06-22T02:11:15Z,media,animal,,Anas platyrhynchos,3,,,,,,,,,,,,human,observer 1,,,,\ne4765ced_2,00a2c20d,e4765ced,14059fd2,2020-06-22T02:11:15Z,2020-06-22T02:11:15Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\ne0d3e72e_1,00a2c20d,e0d3e72e,14059fd2,2020-06-22T02:11:15Z,2020-06-22T02:11:15Z,media,animal,,Anas platyrhynchos,2,,,,,,,,,,,,human,observer 1,,,,\ne0d3e72e_2,00a2c20d,e0d3e72e,14059fd2,2020-06-22T02:11:15Z,2020-06-22T02:11:15Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n6bd083fd_1,00a2c20d,6bd083fd,14059fd2,2020-06-22T02:11:16Z,2020-06-22T02:11:16Z,media,animal,,Anas platyrhynchos,2,,,,,,,,,,,,human,observer 1,,,,\n6bd083fd_2,00a2c20d,6bd083fd,14059fd2,2020-06-22T02:11:16Z,2020-06-22T02:11:16Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\nf1b07d90_1,00a2c20d,f1b07d90,14059fd2,2020-06-22T02:11:17Z,2020-06-22T02:11:17Z,media,animal,,Anas platyrhynchos,1,,,,,,,,,,,,human,observer 1,,,,\nf1b07d90_2,00a2c20d,f1b07d90,14059fd2,2020-06-22T02:11:17Z,2020-06-22T02:11:17Z,media,animal,,Anas platyrhynchos,1,adult,male,,,,,,,,,,human,observer 1,,,,\n32da352b_1,00a2c20d,32da352b,14059fd2,2020-06-22T02:11:17Z,2020-06-22T02:11:17Z,media,animal,,Anas platyrhynchos,1,,,,,,,,,,,,human,observer 1,,,,\n32da352b_2,00a2c20d,32da352b,14059fd2,2020-06-22T02:11:17Z,2020-06-22T02:11:17Z,media,animal,,Anas platyrhynchos,1,adult,male,foraging,,,,,,,,,human,observer 1,,,,\nb0bb7a64_1,00a2c20d,b0bb7a64,14059fd2,2020-06-22T02:11:18Z,2020-06-22T02:11:18Z,media,animal,,Anas platyrhynchos,1,,,,,,,,,,,,human,observer 1,,,,\nb0bb7a64_2,00a2c20d,b0bb7a64,14059fd2,2020-06-22T02:11:18Z,2020-06-22T02:11:18Z,media,animal,,Anas platyrhynchos,1,adult,male,foraging,,,,,,,,,human,observer 1,,,,\nad2d234c_1,00a2c20d,ad2d234c,14059fd2,2020-06-22T02:11:18Z,2020-06-22T02:11:18Z,media,animal,,Anas platyrhynchos,1,,,,,,,,,,,,human,observer 1,,,,\nad2d234c_2,00a2c20d,ad2d234c,14059fd2,2020-06-22T02:11:18Z,2020-06-22T02:11:18Z,media,animal,,Anas platyrhynchos,1,adult,male,foraging,,,,,,,,,human,observer 1,,,,\n5ceaf351_1,00a2c20d,5ceaf351,14059fd2,2020-06-22T02:11:19Z,2020-06-22T02:11:19Z,media,animal,,Anas platyrhynchos,1,,,,,,,,,,,,human,observer 1,,,,\n5ceaf351_2,00a2c20d,5ceaf351,14059fd2,2020-06-22T02:11:19Z,2020-06-22T02:11:19Z,media,animal,,Anas platyrhynchos,1,adult,male,foraging,,,,,,,,,human,observer 1,,,,\n1fb9601b_1,00a2c20d,1fb9601b,14059fd2,2020-06-22T02:11:20Z,2020-06-22T02:11:20Z,media,animal,,Anas platyrhynchos,1,,,,,,,,,,,,human,observer 1,,,,\n1fb9601b_2,00a2c20d,1fb9601b,14059fd2,2020-06-22T02:11:20Z,2020-06-22T02:11:20Z,media,animal,,Anas platyrhynchos,1,adult,male,foraging,,,,,,,,,human,observer 1,,,,\nebed479a,00a2c20d,,780c49bd,2020-06-27T01:19:06Z,2020-06-27T01:19:11Z,event,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,2020-07-09T09:46:08Z,,,\ne8b62b7e_1,00a2c20d,e8b62b7e,780c49bd,2020-06-27T01:19:06Z,2020-06-27T01:19:06Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\neb0f5a36_1,00a2c20d,eb0f5a36,780c49bd,2020-06-27T01:19:06Z,2020-06-27T01:19:06Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n51372859_1,00a2c20d,51372859,780c49bd,2020-06-27T01:19:07Z,2020-06-27T01:19:07Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\nfb4f22df_1,00a2c20d,fb4f22df,780c49bd,2020-06-27T01:19:08Z,2020-06-27T01:19:08Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n4c2e721f_1,00a2c20d,4c2e721f,780c49bd,2020-06-27T01:19:08Z,2020-06-27T01:19:08Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n4f95d6c1_1,00a2c20d,4f95d6c1,780c49bd,2020-06-27T01:19:09Z,2020-06-27T01:19:09Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n9719433c_1,00a2c20d,9719433c,780c49bd,2020-06-27T01:19:09Z,2020-06-27T01:19:09Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n87d9bbb7_1,00a2c20d,87d9bbb7,780c49bd,2020-06-27T01:19:10Z,2020-06-27T01:19:10Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\nd82e840f_1,00a2c20d,d82e840f,780c49bd,2020-06-27T01:19:11Z,2020-06-27T01:19:11Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\n37bdf4b3_1,00a2c20d,37bdf4b3,780c49bd,2020-06-27T01:19:11Z,2020-06-27T01:19:11Z,media,animal,,Rattus norvegicus,1,,,,,,,,,,,,human,observer 1,,,,\nd3cb3c74,00a2c20d,,99880973,2020-07-01T09:40:42Z,2020-07-01T09:41:41Z,event,unclassified,setup,,,,,,,,,,,,,,human,observer 1,2020-07-09T09:47:01Z,,,\n534a79c0_1,00a2c20d,534a79c0,99880973,2020-07-01T09:40:45Z,2020-07-01T09:40:45Z,media,blank,setup,,,,,,,,,,,,,,human,observer 1,,,,\nc66bcfd1_1,00a2c20d,c66bcfd1,99880973,2020-07-01T09:40:46Z,2020-07-01T09:40:46Z,media,blank,setup,,,,,,,,,,,,,,human,observer 1,,,,\n11e92a6f_1,00a2c20d,11e92a6f,99880973,2020-07-01T09:40:46Z,2020-07-01T09:40:46Z,media,blank,setup,,,,,,,,,,,,,,human,observer 1,,,,\n15b7b50e_1,00a2c20d,15b7b50e,99880973,2020-07-01T09:40:47Z,2020-07-01T09:40:47Z,media,blank,setup,,,,,,,,,,,,,,human,observer 1,,,,\n9a886c5b_1,00a2c20d,9a886c5b,99880973,2020-07-01T09:40:48Z,2020-07-01T09:40:48Z,media,blank,setup,,,,,,,,,,,,,,human,observer 1,,,,\na98fde19_1,00a2c20d,a98fde19,99880973,2020-07-01T09:40:48Z,2020-07-01T09:40:48Z,media,blank,setup,,,,,,,,,,,,,,human,observer 1,,,,\n6b57b8cd_1,00a2c20d,6b57b8cd,99880973,2020-07-01T09:40:49Z,2020-07-01T09:40:49Z,media,blank,setup,,,,,,,,,,,,,,human,observer 1,,,,\nef2f7140,29b7d356,,8f5ffbf2,2020-07-29T05:29:41Z,2020-07-29T05:29:47Z,event,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n3e65dfaa_1,29b7d356,3e65dfaa,8f5ffbf2,2020-07-29T05:29:41Z,2020-07-29T05:29:41Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\ndbfba6c1_1,29b7d356,dbfba6c1,8f5ffbf2,2020-07-29T05:29:42Z,2020-07-29T05:29:42Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n006d72c5_1,29b7d356,006d72c5,8f5ffbf2,2020-07-29T05:29:43Z,2020-07-29T05:29:43Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\nd7fde0a6_1,29b7d356,d7fde0a6,8f5ffbf2,2020-07-29T05:29:43Z,2020-07-29T05:29:43Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n0b2b5fb0_1,29b7d356,0b2b5fb0,8f5ffbf2,2020-07-29T05:29:44Z,2020-07-29T05:29:44Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n402bd5dd_1,29b7d356,402bd5dd,8f5ffbf2,2020-07-29T05:29:44Z,2020-07-29T05:29:44Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n6f506725_1,29b7d356,6f506725,8f5ffbf2,2020-07-29T05:29:45Z,2020-07-29T05:29:45Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n1f76ae45_1,29b7d356,1f76ae45,8f5ffbf2,2020-07-29T05:29:46Z,2020-07-29T05:29:46Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n6fb5e4ca_1,29b7d356,6fb5e4ca,8f5ffbf2,2020-07-29T05:29:46Z,2020-07-29T05:29:46Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n2fd956b5_1,29b7d356,2fd956b5,8f5ffbf2,2020-07-29T05:29:47Z,2020-07-29T05:29:47Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n68686a75,29b7d356,,1d98da96,2020-07-29T05:38:55Z,2020-07-29T05:39:00Z,event,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n0ca1bfc7_1,29b7d356,0ca1bfc7,1d98da96,2020-07-29T05:38:55Z,2020-07-29T05:38:55Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nfa6d8b73_1,29b7d356,fa6d8b73,1d98da96,2020-07-29T05:38:55Z,2020-07-29T05:38:55Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n3798e2c5_1,29b7d356,3798e2c5,1d98da96,2020-07-29T05:38:56Z,2020-07-29T05:38:56Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nbe890542_1,29b7d356,be890542,1d98da96,2020-07-29T05:38:56Z,2020-07-29T05:38:56Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n57214693_1,29b7d356,57214693,1d98da96,2020-07-29T05:38:57Z,2020-07-29T05:38:57Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nd32e790c_1,29b7d356,d32e790c,1d98da96,2020-07-29T05:38:58Z,2020-07-29T05:38:58Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n1df7ff8a_1,29b7d356,1df7ff8a,1d98da96,2020-07-29T05:38:58Z,2020-07-29T05:38:58Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nccab7c7d_1,29b7d356,ccab7c7d,1d98da96,2020-07-29T05:38:59Z,2020-07-29T05:38:59Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nfb19a8b7_1,29b7d356,fb19a8b7,1d98da96,2020-07-29T05:38:59Z,2020-07-29T05:38:59Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n3b11a509_1,29b7d356,3b11a509,1d98da96,2020-07-29T05:39:00Z,2020-07-29T05:39:00Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n3d065f23,29b7d356,,89b807ca,2020-07-29T05:46:48Z,2020-07-29T05:46:54Z,event,animal,,Anas strepera,3,subadult,,,,,,,,,,,human,observer 1,2023-02-06T11:18:49Z,,,\n66922f89,29b7d356,,89b807ca,2020-07-29T05:46:48Z,2020-07-29T05:46:54Z,event,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,2023-02-06T11:20:07Z,,,\n8263e85b_1,29b7d356,8263e85b,89b807ca,2020-07-29T05:46:48Z,2020-07-29T05:46:48Z,media,animal,,Anas strepera,2,subadult,,,,,,,,,,,human,observer 1,,,,\n8263e85b_2,29b7d356,8263e85b,89b807ca,2020-07-29T05:46:48Z,2020-07-29T05:46:48Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\ncf97e186_1,29b7d356,cf97e186,89b807ca,2020-07-29T05:46:49Z,2020-07-29T05:46:49Z,media,animal,,Anas strepera,2,subadult,,,,,,,,,,,human,observer 1,,,,\ncf97e186_2,29b7d356,cf97e186,89b807ca,2020-07-29T05:46:49Z,2020-07-29T05:46:49Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n969ee7eb_1,29b7d356,969ee7eb,89b807ca,2020-07-29T05:46:49Z,2020-07-29T05:46:49Z,media,animal,,Anas strepera,3,subadult,,,,,,,,,,,human,observer 1,,,,\n969ee7eb_2,29b7d356,969ee7eb,89b807ca,2020-07-29T05:46:49Z,2020-07-29T05:46:49Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n2f80c542_1,29b7d356,2f80c542,89b807ca,2020-07-29T05:46:50Z,2020-07-29T05:46:50Z,media,animal,,Anas strepera,3,subadult,,,,,,,,,,,human,observer 1,,,,\n2f80c542_2,29b7d356,2f80c542,89b807ca,2020-07-29T05:46:50Z,2020-07-29T05:46:50Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\na67541cf_1,29b7d356,a67541cf,89b807ca,2020-07-29T05:46:51Z,2020-07-29T05:46:51Z,media,animal,,Anas strepera,3,subadult,,,,,,,,,,,human,observer 1,,,,\na67541cf_2,29b7d356,a67541cf,89b807ca,2020-07-29T05:46:51Z,2020-07-29T05:46:51Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n00c300dc_1,29b7d356,00c300dc,89b807ca,2020-07-29T05:46:51Z,2020-07-29T05:46:51Z,media,animal,,Anas strepera,3,subadult,,,,,,,,,,,human,observer 1,,,,\n00c300dc_2,29b7d356,00c300dc,89b807ca,2020-07-29T05:46:51Z,2020-07-29T05:46:51Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\ne5a7fafa_1,29b7d356,e5a7fafa,89b807ca,2020-07-29T05:46:52Z,2020-07-29T05:46:52Z,media,animal,,Anas strepera,3,subadult,,,,,,,,,,,human,observer 1,,,,\ne5a7fafa_2,29b7d356,e5a7fafa,89b807ca,2020-07-29T05:46:52Z,2020-07-29T05:46:52Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n465e0790_1,29b7d356,465e0790,89b807ca,2020-07-29T05:46:52Z,2020-07-29T05:46:52Z,media,animal,,Anas strepera,3,subadult,,,,,,,,,,,human,observer 1,,,,\n465e0790_2,29b7d356,465e0790,89b807ca,2020-07-29T05:46:52Z,2020-07-29T05:46:52Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\na3d8e093_1,29b7d356,a3d8e093,89b807ca,2020-07-29T05:46:53Z,2020-07-29T05:46:53Z,media,animal,,Anas strepera,3,subadult,,,,,,,,,,,human,observer 1,,,,\na3d8e093_2,29b7d356,a3d8e093,89b807ca,2020-07-29T05:46:53Z,2020-07-29T05:46:53Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n9aa6b614_1,29b7d356,9aa6b614,89b807ca,2020-07-29T05:46:54Z,2020-07-29T05:46:54Z,media,animal,,Anas strepera,3,subadult,,,,,,,,,,,human,observer 1,,,,\n9aa6b614_2,29b7d356,9aa6b614,89b807ca,2020-07-29T05:46:54Z,2020-07-29T05:46:54Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n1fa8b00a,29b7d356,,710eac2a,2020-07-30T04:29:31Z,2020-07-30T04:29:37Z,event,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,2023-02-02T14:16:52Z,,,\n6ef7e463_1,29b7d356,6ef7e463,710eac2a,2020-07-30T04:29:31Z,2020-07-30T04:29:31Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n9daa27f6_1,29b7d356,9daa27f6,710eac2a,2020-07-30T04:29:32Z,2020-07-30T04:29:32Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\nd6de3d71_1,29b7d356,d6de3d71,710eac2a,2020-07-30T04:29:33Z,2020-07-30T04:29:33Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n1e381a4f_1,29b7d356,1e381a4f,710eac2a,2020-07-30T04:29:33Z,2020-07-30T04:29:33Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\nd1d5db8f_1,29b7d356,d1d5db8f,710eac2a,2020-07-30T04:29:34Z,2020-07-30T04:29:34Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n7206f7aa_1,29b7d356,7206f7aa,710eac2a,2020-07-30T04:29:34Z,2020-07-30T04:29:34Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n4c6b5b3b_1,29b7d356,4c6b5b3b,710eac2a,2020-07-30T04:29:35Z,2020-07-30T04:29:35Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\nc953bbdb_1,29b7d356,c953bbdb,710eac2a,2020-07-30T04:29:36Z,2020-07-30T04:29:36Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n9fb67f43_1,29b7d356,9fb67f43,710eac2a,2020-07-30T04:29:36Z,2020-07-30T04:29:36Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\nd432ab6f_1,29b7d356,d432ab6f,710eac2a,2020-07-30T04:29:37Z,2020-07-30T04:29:37Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\ne57d97b3,29b7d356,,149f42ec,2020-07-31T04:43:33Z,2020-07-31T04:43:38Z,event,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,2023-02-02T14:19:09Z,,,\n58a41680_1,29b7d356,58a41680,149f42ec,2020-07-31T04:43:33Z,2020-07-31T04:43:33Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\nb84bcd80_1,29b7d356,b84bcd80,149f42ec,2020-07-31T04:43:34Z,2020-07-31T04:43:34Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n81d1219e_1,29b7d356,81d1219e,149f42ec,2020-07-31T04:43:34Z,2020-07-31T04:43:34Z,media,animal,,Anas platyrhynchos,1,adult,female,,,,,,,,,,human,observer 1,,,,\n85e5cd57_1,29b7d356,85e5cd57,149f42ec,2020-07-31T04:43:35Z,2020-07-31T04:43:35Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n020dbfe0_1,29b7d356,020dbfe0,149f42ec,2020-07-31T04:43:35Z,2020-07-31T04:43:35Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\nfb144e45_1,29b7d356,fb144e45,149f42ec,2020-07-31T04:43:36Z,2020-07-31T04:43:36Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\nfb6eb723_1,29b7d356,fb6eb723,149f42ec,2020-07-31T04:43:37Z,2020-07-31T04:43:37Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n7aaee7d3_1,29b7d356,7aaee7d3,149f42ec,2020-07-31T04:43:37Z,2020-07-31T04:43:37Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n987e1ab4_1,29b7d356,987e1ab4,149f42ec,2020-07-31T04:43:38Z,2020-07-31T04:43:38Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\n778315fe_1,29b7d356,778315fe,149f42ec,2020-07-31T04:43:38Z,2020-07-31T04:43:38Z,media,animal,,Anas platyrhynchos,2,adult,female,,,,,,,,,,human,observer 1,,,,\nf5707f70,29b7d356,,45ee3031,2020-08-02T05:00:14Z,2020-08-02T05:01:05Z,event,animal,,Anas platyrhynchos,5,subadult,,,,,,,,,,,human,observer 1,2020-08-18T21:09:30Z,,,\nb9da91c2_1,29b7d356,b9da91c2,45ee3031,2020-08-02T05:00:14Z,2020-08-02T05:00:14Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n1b2d3e73_1,29b7d356,1b2d3e73,45ee3031,2020-08-02T05:00:15Z,2020-08-02T05:00:15Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\nda6db024_1,29b7d356,da6db024,45ee3031,2020-08-02T05:00:15Z,2020-08-02T05:00:15Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n4a4c3a2e_1,29b7d356,4a4c3a2e,45ee3031,2020-08-02T05:00:16Z,2020-08-02T05:00:16Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n59b38bc6_1,29b7d356,59b38bc6,45ee3031,2020-08-02T05:00:16Z,2020-08-02T05:00:16Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n108f94c9_1,29b7d356,108f94c9,45ee3031,2020-08-02T05:00:17Z,2020-08-02T05:00:17Z,media,animal,,Anas platyrhynchos,4,subadult,,,,,,,,,,,human,observer 1,,,,\ncc50edaa_1,29b7d356,cc50edaa,45ee3031,2020-08-02T05:00:18Z,2020-08-02T05:00:18Z,media,animal,,Anas platyrhynchos,4,subadult,,,,,,,,,,,human,observer 1,,,,\ncb2cf96f_1,29b7d356,cb2cf96f,45ee3031,2020-08-02T05:00:18Z,2020-08-02T05:00:18Z,media,animal,,Anas platyrhynchos,4,subadult,,,,,,,,,,,human,observer 1,,,,\n0966e552_1,29b7d356,0966e552,45ee3031,2020-08-02T05:00:19Z,2020-08-02T05:00:19Z,media,animal,,Anas platyrhynchos,4,subadult,,,,,,,,,,,human,observer 1,,,,\nb6ff482b_1,29b7d356,b6ff482b,45ee3031,2020-08-02T05:00:19Z,2020-08-02T05:00:19Z,media,animal,,Anas platyrhynchos,4,subadult,,,,,,,,,,,human,observer 1,,,,\n89e33664_1,29b7d356,89e33664,45ee3031,2020-08-02T05:00:30Z,2020-08-02T05:00:30Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\nbba70d2c_1,29b7d356,bba70d2c,45ee3031,2020-08-02T05:00:30Z,2020-08-02T05:00:30Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\n3cd5626b_1,29b7d356,3cd5626b,45ee3031,2020-08-02T05:00:31Z,2020-08-02T05:00:31Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\nb3c59481_1,29b7d356,b3c59481,45ee3031,2020-08-02T05:00:31Z,2020-08-02T05:00:31Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\nf47cdfd8_1,29b7d356,f47cdfd8,45ee3031,2020-08-02T05:00:32Z,2020-08-02T05:00:32Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\n559ec9a8_1,29b7d356,559ec9a8,45ee3031,2020-08-02T05:00:33Z,2020-08-02T05:00:33Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n48a94186_1,29b7d356,48a94186,45ee3031,2020-08-02T05:00:33Z,2020-08-02T05:00:33Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n47e7bc9f_1,29b7d356,47e7bc9f,45ee3031,2020-08-02T05:00:34Z,2020-08-02T05:00:34Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n2adb0dde_1,29b7d356,2adb0dde,45ee3031,2020-08-02T05:00:34Z,2020-08-02T05:00:34Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n80ba0e0b_1,29b7d356,80ba0e0b,45ee3031,2020-08-02T05:00:35Z,2020-08-02T05:00:35Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n27c6cb3d_1,29b7d356,27c6cb3d,45ee3031,2020-08-02T05:01:00Z,2020-08-02T05:01:00Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\nd32c67ed_1,29b7d356,d32c67ed,45ee3031,2020-08-02T05:01:01Z,2020-08-02T05:01:01Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\nbe5d44fd_1,29b7d356,be5d44fd,45ee3031,2020-08-02T05:01:01Z,2020-08-02T05:01:01Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n08b56231_1,29b7d356,08b56231,45ee3031,2020-08-02T05:01:02Z,2020-08-02T05:01:02Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\nccb03b7e_1,29b7d356,ccb03b7e,45ee3031,2020-08-02T05:01:02Z,2020-08-02T05:01:02Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\nfbf8292b_1,29b7d356,fbf8292b,45ee3031,2020-08-02T05:01:03Z,2020-08-02T05:01:03Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n5b71377d_1,29b7d356,5b71377d,45ee3031,2020-08-02T05:01:04Z,2020-08-02T05:01:04Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\n6c4db631_1,29b7d356,6c4db631,45ee3031,2020-08-02T05:01:04Z,2020-08-02T05:01:04Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\na6a07d02_1,29b7d356,a6a07d02,45ee3031,2020-08-02T05:01:05Z,2020-08-02T05:01:05Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\n73efdfb6_1,29b7d356,73efdfb6,45ee3031,2020-08-02T05:01:05Z,2020-08-02T05:01:05Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\nccfa9680,29b7d356,,02ae9f43,2020-08-03T05:09:12Z,2020-08-03T05:09:18Z,event,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,2020-08-18T21:10:06Z,,,\ndbe27f82_1,29b7d356,dbe27f82,02ae9f43,2020-08-03T05:09:12Z,2020-08-03T05:09:12Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n9a14a118_1,29b7d356,9a14a118,02ae9f43,2020-08-03T05:09:13Z,2020-08-03T05:09:13Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n4b414100_1,29b7d356,4b414100,02ae9f43,2020-08-03T05:09:14Z,2020-08-03T05:09:14Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\nfa90a9a6_1,29b7d356,fa90a9a6,02ae9f43,2020-08-03T05:09:14Z,2020-08-03T05:09:14Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n1564e7e4_1,29b7d356,1564e7e4,02ae9f43,2020-08-03T05:09:15Z,2020-08-03T05:09:15Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n6578077a_1,29b7d356,6578077a,02ae9f43,2020-08-03T05:09:16Z,2020-08-03T05:09:16Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\neb0801ce_1,29b7d356,eb0801ce,02ae9f43,2020-08-03T05:09:16Z,2020-08-03T05:09:16Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\nef8b850b_1,29b7d356,ef8b850b,02ae9f43,2020-08-03T05:09:17Z,2020-08-03T05:09:17Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\nda457b46_1,29b7d356,da457b46,02ae9f43,2020-08-03T05:09:18Z,2020-08-03T05:09:18Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\n5eaf82c8_1,29b7d356,5eaf82c8,02ae9f43,2020-08-03T05:09:18Z,2020-08-03T05:09:18Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\n1a32d481,29b7d356,,8865647b,2020-08-04T05:04:09Z,2020-08-04T05:04:14Z,event,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,2020-08-18T21:10:40Z,,,\na961b9e3_1,29b7d356,a961b9e3,8865647b,2020-08-04T05:04:09Z,2020-08-04T05:04:09Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n1175ff4d_1,29b7d356,1175ff4d,8865647b,2020-08-04T05:04:10Z,2020-08-04T05:04:10Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n87867967_1,29b7d356,87867967,8865647b,2020-08-04T05:04:10Z,2020-08-04T05:04:10Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\na413d1d3_1,29b7d356,a413d1d3,8865647b,2020-08-04T05:04:11Z,2020-08-04T05:04:11Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\ned688d21_1,29b7d356,ed688d21,8865647b,2020-08-04T05:04:11Z,2020-08-04T05:04:11Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\ncc337594_1,29b7d356,cc337594,8865647b,2020-08-04T05:04:12Z,2020-08-04T05:04:12Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n3bf07ad2_1,29b7d356,3bf07ad2,8865647b,2020-08-04T05:04:13Z,2020-08-04T05:04:13Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\nbdf0a9e8_1,29b7d356,bdf0a9e8,8865647b,2020-08-04T05:04:13Z,2020-08-04T05:04:13Z,media,animal,,Anas platyrhynchos,3,subadult,,,,,,,,,,,human,observer 1,,,,\n7c5e4e07_1,29b7d356,7c5e4e07,8865647b,2020-08-04T05:04:14Z,2020-08-04T05:04:14Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\n745a7960_1,29b7d356,745a7960,8865647b,2020-08-04T05:04:14Z,2020-08-04T05:04:14Z,media,animal,,Anas platyrhynchos,2,subadult,,,,,,,,,,,human,observer 1,,,,\nc60eb90d,29b7d356,,4c03e12a,2020-08-05T05:02:01Z,2020-08-05T05:02:07Z,event,animal,,Anas strepera,1,subadult,,,,,,,,,,,human,observer 1,2020-08-18T21:11:23Z,,,\nd6c62df3_1,29b7d356,d6c62df3,4c03e12a,2020-08-05T05:02:01Z,2020-08-05T05:02:01Z,media,animal,,Anas strepera,1,subadult,,,,,,,,,,,human,observer 1,,,,\n64e03524_1,29b7d356,64e03524,4c03e12a,2020-08-05T05:02:02Z,2020-08-05T05:02:02Z,media,animal,,Anas strepera,1,subadult,,,,,,,,,,,human,observer 1,,,,\nb6de2aaf_1,29b7d356,b6de2aaf,4c03e12a,2020-08-05T05:02:03Z,2020-08-05T05:02:03Z,media,animal,,Anas strepera,1,subadult,,,,,,,,,,,human,observer 1,,,,\n6180f232_1,29b7d356,6180f232,4c03e12a,2020-08-05T05:02:03Z,2020-08-05T05:02:03Z,media,animal,,Anas strepera,1,subadult,,,,,,,,,,,human,observer 1,,,,\n6dc44acb_1,29b7d356,6dc44acb,4c03e12a,2020-08-05T05:02:04Z,2020-08-05T05:02:04Z,media,animal,,Anas strepera,1,subadult,,,,,,,,,,,human,observer 1,,,,\ne87af601_1,29b7d356,e87af601,4c03e12a,2020-08-05T05:02:05Z,2020-08-05T05:02:05Z,media,animal,,Anas strepera,1,subadult,,,,,,,,,,,human,observer 1,,,,\n4776e031_1,29b7d356,4776e031,4c03e12a,2020-08-05T05:02:05Z,2020-08-05T05:02:05Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nb140bd0c_1,29b7d356,b140bd0c,4c03e12a,2020-08-05T05:02:06Z,2020-08-05T05:02:06Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n9d0e655e_1,29b7d356,9d0e655e,4c03e12a,2020-08-05T05:02:06Z,2020-08-05T05:02:06Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n7c304fdb_1,29b7d356,7c304fdb,4c03e12a,2020-08-05T05:02:07Z,2020-08-05T05:02:07Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nc883a5c6,29b7d356,,38c4c1c6,2020-08-08T04:20:35Z,2020-08-08T04:20:40Z,event,animal,,Aves,1,,,,,,,,,,,,human,observer 1,2023-02-06T11:22:19Z,,,\ne9ccfa09_1,29b7d356,e9ccfa09,38c4c1c6,2020-08-08T04:20:35Z,2020-08-08T04:20:35Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\nb5781dba_1,29b7d356,b5781dba,38c4c1c6,2020-08-08T04:20:35Z,2020-08-08T04:20:35Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\n459dddf7_1,29b7d356,459dddf7,38c4c1c6,2020-08-08T04:20:36Z,2020-08-08T04:20:36Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\necf09d2b_1,29b7d356,ecf09d2b,38c4c1c6,2020-08-08T04:20:37Z,2020-08-08T04:20:37Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\n36c14ad3_1,29b7d356,36c14ad3,38c4c1c6,2020-08-08T04:20:37Z,2020-08-08T04:20:37Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\ne61ffa75_1,29b7d356,e61ffa75,38c4c1c6,2020-08-08T04:20:38Z,2020-08-08T04:20:38Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\n76490dff_1,29b7d356,76490dff,38c4c1c6,2020-08-08T04:20:38Z,2020-08-08T04:20:38Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\nf28ece39_1,29b7d356,f28ece39,38c4c1c6,2020-08-08T04:20:39Z,2020-08-08T04:20:39Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\n832a486a_1,29b7d356,832a486a,38c4c1c6,2020-08-08T04:20:40Z,2020-08-08T04:20:40Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\naaf4fd97_1,29b7d356,aaf4fd97,38c4c1c6,2020-08-08T04:20:40Z,2020-08-08T04:20:40Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\nb42ddc97_1,577b543a,b42ddc97,8f779513,2020-06-19T21:00:00Z,2020-06-19T21:00:00Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n72a7147a_1,577b543a,72a7147a,a80896b5,2020-06-19T22:00:00Z,2020-06-19T22:00:00Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nd350d2bc,577b543a,,5fbf69a4,2020-06-19T22:05:55Z,2020-06-19T22:06:00Z,event,unknown,,,,,,,,,,,,,,,human,observer 1,2023-02-03T11:53:02Z,,,\n44201e9e_1,577b543a,44201e9e,5fbf69a4,2020-06-19T22:05:55Z,2020-06-19T22:05:55Z,media,unknown,,,,,,,,,,,,,,,human,observer 1,,,,\n4c8086c7_1,577b543a,4c8086c7,5fbf69a4,2020-06-19T22:05:55Z,2020-06-19T22:05:55Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\naea55534_1,577b543a,aea55534,5fbf69a4,2020-06-19T22:05:56Z,2020-06-19T22:05:56Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n7329cccb_1,577b543a,7329cccb,5fbf69a4,2020-06-19T22:05:57Z,2020-06-19T22:05:57Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n46fb91af_1,577b543a,46fb91af,5fbf69a4,2020-06-19T22:05:57Z,2020-06-19T22:05:57Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n8608b7ef_1,577b543a,8608b7ef,5fbf69a4,2020-06-19T22:05:58Z,2020-06-19T22:05:58Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n6709f244_1,577b543a,6709f244,5fbf69a4,2020-06-19T22:05:58Z,2020-06-19T22:05:58Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nd1f2810a_1,577b543a,d1f2810a,5fbf69a4,2020-06-19T22:05:59Z,2020-06-19T22:05:59Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nfe0b0683_1,577b543a,fe0b0683,5fbf69a4,2020-06-19T22:06:00Z,2020-06-19T22:06:00Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\na4a2edd4_1,577b543a,a4a2edd4,5fbf69a4,2020-06-19T22:06:00Z,2020-06-19T22:06:00Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\ne622b65c,577b543a,,976129e2,2020-06-19T22:31:51Z,2020-06-19T22:31:56Z,event,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,2020-08-11T21:18:45Z,,,\na8848796_1,577b543a,a8848796,976129e2,2020-06-19T22:31:51Z,2020-06-19T22:31:51Z,media,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,,,,\ne470918a_1,577b543a,e470918a,976129e2,2020-06-19T22:31:51Z,2020-06-19T22:31:51Z,media,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,,,,\n5ff74dc7_1,577b543a,5ff74dc7,976129e2,2020-06-19T22:31:52Z,2020-06-19T22:31:52Z,media,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,,,,\n27e8fb0c_1,577b543a,27e8fb0c,976129e2,2020-06-19T22:31:53Z,2020-06-19T22:31:53Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n9721100f_1,577b543a,9721100f,976129e2,2020-06-19T22:31:53Z,2020-06-19T22:31:53Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n356cae2f_1,577b543a,356cae2f,976129e2,2020-06-19T22:31:54Z,2020-06-19T22:31:54Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n0ec13e8a_1,577b543a,0ec13e8a,976129e2,2020-06-19T22:31:54Z,2020-06-19T22:31:54Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nfde2387d_1,577b543a,fde2387d,976129e2,2020-06-19T22:31:55Z,2020-06-19T22:31:55Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\ne41c5c84_1,577b543a,e41c5c84,976129e2,2020-06-19T22:31:56Z,2020-06-19T22:31:56Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n1d268bc4_1,577b543a,1d268bc4,976129e2,2020-06-19T22:31:56Z,2020-06-19T22:31:56Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nfb662fab,577b543a,,b4b39b00,2020-06-23T23:33:53Z,2020-06-23T23:33:58Z,event,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,2020-08-11T21:19:13Z,,,\n91de8c9e_1,577b543a,91de8c9e,b4b39b00,2020-06-23T23:33:53Z,2020-06-23T23:33:53Z,media,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,,,,\n7f0758ac_1,577b543a,7f0758ac,b4b39b00,2020-06-23T23:33:54Z,2020-06-23T23:33:54Z,media,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,,,,\n7fc6cb24_1,577b543a,7fc6cb24,b4b39b00,2020-06-23T23:33:54Z,2020-06-23T23:33:54Z,media,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,,,,\na7471c68_1,577b543a,a7471c68,b4b39b00,2020-06-23T23:33:55Z,2020-06-23T23:33:55Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nbb7db1c9_1,577b543a,bb7db1c9,b4b39b00,2020-06-23T23:33:55Z,2020-06-23T23:33:55Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n5b0ccf8a_1,577b543a,5b0ccf8a,b4b39b00,2020-06-23T23:33:56Z,2020-06-23T23:33:56Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nb2d9a8fd_1,577b543a,b2d9a8fd,b4b39b00,2020-06-23T23:33:57Z,2020-06-23T23:33:57Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n85d6e8af_1,577b543a,85d6e8af,b4b39b00,2020-06-23T23:33:57Z,2020-06-23T23:33:57Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n44ea67af_1,577b543a,44ea67af,b4b39b00,2020-06-23T23:33:58Z,2020-06-23T23:33:58Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n8e22f5a4_1,577b543a,8e22f5a4,b4b39b00,2020-06-23T23:33:58Z,2020-06-23T23:33:58Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n477b2f9d,577b543a,,75948520,2020-06-26T02:09:25Z,2020-06-26T02:09:30Z,event,animal,,Vulpes vulpes,1,adult,,,,,,,,,,,human,observer 1,2020-08-11T21:19:36Z,,,\nf011d0e6_1,577b543a,f011d0e6,75948520,2020-06-26T02:09:25Z,2020-06-26T02:09:25Z,media,animal,,Vulpes vulpes,1,adult,,,,,,,,,,,human,observer 1,,,,\nb3374ef1_1,577b543a,b3374ef1,75948520,2020-06-26T02:09:25Z,2020-06-26T02:09:25Z,media,animal,,Vulpes vulpes,1,adult,,,,,,,,,,,human,observer 1,,,,\n1c601054_1,577b543a,1c601054,75948520,2020-06-26T02:09:26Z,2020-06-26T02:09:26Z,media,animal,,Vulpes vulpes,1,adult,,,,,,,,,,,human,observer 1,,,,\nb43f1608_1,577b543a,b43f1608,75948520,2020-06-26T02:09:27Z,2020-06-26T02:09:27Z,media,animal,,Vulpes vulpes,1,adult,,,,,,,,,,,human,observer 1,,,,\n81523d1f_1,577b543a,81523d1f,75948520,2020-06-26T02:09:27Z,2020-06-26T02:09:27Z,media,animal,,Vulpes vulpes,1,adult,,,,,,,,,,,human,observer 1,,,,\nf4a5ec0f_1,577b543a,f4a5ec0f,75948520,2020-06-26T02:09:28Z,2020-06-26T02:09:28Z,media,animal,,Vulpes vulpes,1,adult,,,,,,,,,,,human,observer 1,,,,\n5e8f4538_1,577b543a,5e8f4538,75948520,2020-06-26T02:09:28Z,2020-06-26T02:09:28Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nee7f52c4_1,577b543a,ee7f52c4,75948520,2020-06-26T02:09:29Z,2020-06-26T02:09:29Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n825e9af1_1,577b543a,825e9af1,75948520,2020-06-26T02:09:30Z,2020-06-26T02:09:30Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n2e611f13_1,577b543a,2e611f13,75948520,2020-06-26T02:09:30Z,2020-06-26T02:09:30Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\ndfdc4c48,577b543a,,5be4f4ed,2020-06-28T22:01:12Z,2020-06-28T22:01:18Z,event,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,2020-08-11T21:20:06Z,,,\ne9c1a382_1,577b543a,e9c1a382,5be4f4ed,2020-06-28T22:01:12Z,2020-06-28T22:01:12Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\n3e0b2565_1,577b543a,3e0b2565,5be4f4ed,2020-06-28T22:01:13Z,2020-06-28T22:01:13Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\n58501b0d_1,577b543a,58501b0d,5be4f4ed,2020-06-28T22:01:13Z,2020-06-28T22:01:13Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\n9bbdcb82_1,577b543a,9bbdcb82,5be4f4ed,2020-06-28T22:01:14Z,2020-06-28T22:01:14Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\n9a4c6e25_1,577b543a,9a4c6e25,5be4f4ed,2020-06-28T22:01:15Z,2020-06-28T22:01:15Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\neb72150b_1,577b543a,eb72150b,5be4f4ed,2020-06-28T22:01:15Z,2020-06-28T22:01:15Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\n9d18218f_1,577b543a,9d18218f,5be4f4ed,2020-06-28T22:01:16Z,2020-06-28T22:01:16Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\n22d2744a_1,577b543a,22d2744a,5be4f4ed,2020-06-28T22:01:16Z,2020-06-28T22:01:16Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\nb1035c2c_1,577b543a,b1035c2c,5be4f4ed,2020-06-28T22:01:17Z,2020-06-28T22:01:17Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\n5549cb29_1,577b543a,5549cb29,5be4f4ed,2020-06-28T22:01:18Z,2020-06-28T22:01:18Z,media,animal,,Martes foina,1,adult,,,,,,,,,,,human,observer 1,,,,\nb1d97da9_1,577b543a,b1d97da9,fcc98f5f,2020-06-28T23:00:00Z,2020-06-28T23:00:00Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n9e191d10,577b543a,,a60816f2,2020-06-28T23:33:16Z,2020-06-28T23:33:22Z,event,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,2020-08-11T21:20:40Z,,,\n66b353fe_1,577b543a,66b353fe,a60816f2,2020-06-28T23:33:16Z,2020-06-28T23:33:16Z,media,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,,,,\n70e796b3_1,577b543a,70e796b3,a60816f2,2020-06-28T23:33:17Z,2020-06-28T23:33:17Z,media,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,,,,\n920395a6_1,577b543a,920395a6,a60816f2,2020-06-28T23:33:17Z,2020-06-28T23:33:17Z,media,animal,,Mustela putorius,1,adult,,,,,,,,,,,human,observer 1,,,,\n00459931_1,577b543a,00459931,a60816f2,2020-06-28T23:33:18Z,2020-06-28T23:33:18Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n19e4aad1_1,577b543a,19e4aad1,a60816f2,2020-06-28T23:33:19Z,2020-06-28T23:33:19Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n98e3c269_1,577b543a,98e3c269,a60816f2,2020-06-28T23:33:19Z,2020-06-28T23:33:19Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n0369fc25_1,577b543a,0369fc25,a60816f2,2020-06-28T23:33:20Z,2020-06-28T23:33:20Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n887f68b4_1,577b543a,887f68b4,a60816f2,2020-06-28T23:33:20Z,2020-06-28T23:33:20Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nfd0b77ba_1,577b543a,fd0b77ba,a60816f2,2020-06-28T23:33:21Z,2020-06-28T23:33:21Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n5ca80c6b_1,577b543a,5ca80c6b,a60816f2,2020-06-28T23:33:22Z,2020-06-28T23:33:22Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\na0431321,62c200a9,,16537357,2021-03-27T20:38:18Z,2021-03-27T20:38:23Z,event,animal,,Aves,1,,,,,,,,,,,,human,observer 1,2023-02-02T14:51:18Z,,,\nfb58a2b9_1,62c200a9,fb58a2b9,16537357,2021-03-27T20:38:18Z,2021-03-27T20:38:18Z,media,animal,,Aves,1,,,,,,,,,,,,human,observer 1,,,,\n0bb2566e_1,62c200a9,0bb2566e,16537357,2021-03-27T20:38:18Z,2021-03-27T20:38:18Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\na6a7a04c_1,62c200a9,a6a7a04c,16537357,2021-03-27T20:38:19Z,2021-03-27T20:38:19Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nf47b05e6_1,62c200a9,f47b05e6,16537357,2021-03-27T20:38:20Z,2021-03-27T20:38:20Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n8c541e7b_1,62c200a9,8c541e7b,16537357,2021-03-27T20:38:20Z,2021-03-27T20:38:20Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\ne6c2cb72_1,62c200a9,e6c2cb72,16537357,2021-03-27T20:38:21Z,2021-03-27T20:38:21Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n3945bb1f_1,62c200a9,3945bb1f,16537357,2021-03-27T20:38:21Z,2021-03-27T20:38:21Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nad62d7b9_1,62c200a9,ad62d7b9,16537357,2021-03-27T20:38:22Z,2021-03-27T20:38:22Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n7b95c483_1,62c200a9,7b95c483,16537357,2021-03-27T20:38:23Z,2021-03-27T20:38:23Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nf24826a2_1,62c200a9,f24826a2,16537357,2021-03-27T20:38:23Z,2021-03-27T20:38:23Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\ndd92ac77,62c200a9,,e5690234,2021-03-31T22:59:15Z,2021-03-31T22:59:21Z,event,blank,,,,,,,,,,,,,,,human,observer 1,2021-10-10T06:33:19Z,,,\n6adcb0d3_1,62c200a9,6adcb0d3,e5690234,2021-03-31T22:59:15Z,2021-03-31T22:59:15Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n6cfb86c2_1,62c200a9,6cfb86c2,e5690234,2021-03-31T22:59:16Z,2021-03-31T22:59:16Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n8bfed477_1,62c200a9,8bfed477,e5690234,2021-03-31T22:59:16Z,2021-03-31T22:59:16Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nea08135b_1,62c200a9,ea08135b,e5690234,2021-03-31T22:59:17Z,2021-03-31T22:59:17Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n32e60a80_1,62c200a9,32e60a80,e5690234,2021-03-31T22:59:18Z,2021-03-31T22:59:18Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\nc06b89ab_1,62c200a9,c06b89ab,e5690234,2021-03-31T22:59:18Z,2021-03-31T22:59:18Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\ndbcdbe76_1,62c200a9,dbcdbe76,e5690234,2021-03-31T22:59:19Z,2021-03-31T22:59:19Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n4505f794_1,62c200a9,4505f794,e5690234,2021-03-31T22:59:19Z,2021-03-31T22:59:19Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n77168866_1,62c200a9,77168866,e5690234,2021-03-31T22:59:20Z,2021-03-31T22:59:20Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\n8076df58_1,62c200a9,8076df58,e5690234,2021-03-31T22:59:21Z,2021-03-31T22:59:21Z,media,blank,,,,,,,,,,,,,,,human,observer 1,,,,\ncb30a896,62c200a9,,4dcacd8f,2021-04-05T19:08:33Z,2021-04-05T19:08:38Z,event,animal,,Ardea,1,,,,,,,,,,,,machine,observer 1,2021-07-05T11:43:57Z,0.9,,\n0e98b93e_1,62c200a9,0e98b93e,4dcacd8f,2021-04-05T19:08:33Z,2021-04-05T19:08:33Z,media,animal,,Ardea,1,,,,,,,,0.32325,0.46962,0.2744,0.25189,machine,observer 1,2021-07-05T11:43:57Z,0.9,,\nbe8fe0df_1,62c200a9,be8fe0df,4dcacd8f,2021-04-05T19:08:34Z,2021-04-05T19:08:34Z,media,animal,,Ardea,1,,,,,,,,0.39899,0.4774,0.08314,0.27078,machine,observer 1,2021-07-05T11:43:57Z,0.85,,\n13b58ff5_1,62c200a9,13b58ff5,4dcacd8f,2021-04-05T19:08:34Z,2021-04-05T19:08:34Z,media,animal,,Ardea,1,,,,,,,,0.41081,0.47909,0.06936,0.29999,machine,observer 1,2021-07-05T11:43:57Z,0.86,,\nd8427514_1,62c200a9,d8427514,4dcacd8f,2021-04-05T19:08:35Z,2021-04-05T19:08:35Z,media,animal,,Ardea,1,,,,,,,,0.41001,0.48082,0.07038,0.26966,machine,observer 1,2021-07-05T11:43:57Z,0.83,,\n2e2ae3f0_1,62c200a9,2e2ae3f0,4dcacd8f,2021-04-05T19:08:35Z,2021-04-05T19:08:35Z,media,animal,,Ardea,1,,,,,,,,0.39749,0.50274,0.14176,0.25342,machine,observer 1,2021-07-05T11:43:57Z,0.88,,\na552145d_1,62c200a9,a552145d,4dcacd8f,2021-04-05T19:08:36Z,2021-04-05T19:08:36Z,media,animal,,Ardea,1,,,,,,,,0.41727,0.54291,0.21773,0.20751,machine,observer 1,2021-07-05T11:43:57Z,0.87,,\n1bd866b3_1,62c200a9,1bd866b3,4dcacd8f,2021-04-05T19:08:37Z,2021-04-05T19:08:37Z,media,animal,,Ardea,1,,,,,,,,0.46906,0.56957,0.20244,0.19133,machine,observer 1,2021-07-05T11:43:57Z,0.9,,\nbf610120_1,62c200a9,bf610120,4dcacd8f,2021-04-05T19:08:37Z,2021-04-05T19:08:37Z,media,animal,,Ardea,1,,,,,,,,0.54293,0.61291,0.24381,0.13853,machine,observer 1,2021-07-05T11:43:57Z,0.8,,\nabcc45d4_1,62c200a9,abcc45d4,4dcacd8f,2021-04-05T19:08:38Z,2021-04-05T19:08:38Z,media,animal,,Ardea,1,,,,,,,,0.57471,0.63425,0.2443,0.14707,machine,observer 1,2021-07-05T11:43:57Z,0.84,,\n1065da4b_1,62c200a9,1065da4b,4dcacd8f,2021-04-05T19:08:38Z,2021-04-05T19:08:38Z,media,animal,,Ardea,1,,,,,,,,0.68073,0.64592,0.20084,0.12753,machine,observer 1,2021-07-05T11:43:57Z,0.71,,\nbb027d7e,62c200a9,,7245a2aa,2021-04-11T19:43:09Z,2021-04-11T19:43:15Z,event,animal,,Ardea,1,,,,,,,,,,,,machine,observer 1,2021-07-05T11:44:15Z,0.89,,\n7ab33b3a_1,62c200a9,7ab33b3a,7245a2aa,2021-04-11T19:43:09Z,2021-04-11T19:43:09Z,media,animal,,Ardea,1,,,,,,,,0.35947,0.61382,0.32951,0.31225,machine,observer 1,2021-07-05T11:44:15Z,0.89,,\nd9ef08ec_1,62c200a9,d9ef08ec,7245a2aa,2021-04-11T19:43:10Z,2021-04-11T19:43:10Z,media,animal,,Ardea,1,,,,,,,,0.4807,0.61219,0.14778,0.31352,machine,observer 1,2021-07-05T11:44:15Z,0.88,,\naebe5b85_1,62c200a9,aebe5b85,7245a2aa,2021-04-11T19:43:10Z,2021-04-11T19:43:10Z,media,animal,,Ardea,1,,,,,,,,0.48834,0.61189,0.14074,0.32381,machine,observer 1,2021-07-05T11:44:15Z,0.88,,\ne638613e_1,62c200a9,e638613e,7245a2aa,2021-04-11T19:43:11Z,2021-04-11T19:43:11Z,media,animal,,Ardea,1,,,,,,,,0.48937,0.61387,0.13894,0.31161,machine,observer 1,2021-07-05T11:44:15Z,0.88,,\nc40a4854_1,62c200a9,c40a4854,7245a2aa,2021-04-11T19:43:12Z,2021-04-11T19:43:12Z,media,animal,,Ardea,1,,,,,,,,0.49029,0.61357,0.13778,0.31308,machine,observer 1,2021-07-05T11:44:15Z,0.88,,\nfd2f32cc_1,62c200a9,fd2f32cc,7245a2aa,2021-04-11T19:43:12Z,2021-04-11T19:43:12Z,media,animal,,Ardea,1,,,,,,,,0.49533,0.61048,0.1331,0.30791,machine,observer 1,2021-07-05T11:44:15Z,0.88,,\nb6a04f58_1,62c200a9,b6a04f58,7245a2aa,2021-04-11T19:43:13Z,2021-04-11T19:43:13Z,media,animal,,Ardea,1,,,,,,,,0.50624,0.61561,0.123,0.29794,machine,observer 1,2021-07-05T11:44:15Z,0.88,,\n9c58aea8_1,62c200a9,9c58aea8,7245a2aa,2021-04-11T19:43:13Z,2021-04-11T19:43:13Z,media,animal,,Ardea,1,,,,,,,,0.51323,0.61431,0.11515,0.31032,machine,observer 1,2021-07-05T11:44:15Z,0.88,,\nad03acb4_1,62c200a9,ad03acb4,7245a2aa,2021-04-11T19:43:14Z,2021-04-11T19:43:14Z,media,animal,,Ardea,1,,,,,,,,0.51503,0.61537,0.11325,0.30797,machine,observer 1,2021-07-05T11:44:15Z,0.88,,\n3b185b03_1,62c200a9,3b185b03,7245a2aa,2021-04-11T19:43:15Z,2021-04-11T19:43:15Z,media,animal,,Ardea,1,,,,,,,,0.52053,0.66516,0.15059,0.29469,machine,observer 1,2021-07-05T11:44:15Z,0.85,,\n" };

// src/proof/data/photos.ts
var photos_default = { "dms-south-west.jpg": "/9j/4QDZRXhpZgAATU0AKgAAAAgAAodpAAQAAAABAAAAJoglAAQAAAABAAAAWwAAAAAAApADAAIAAAAUAAAAQJARAAIAAAAHAAAAVDIwMjY6MDM6MTQgMDQ6MTI6MDAALTA4OjAwAAAFAAEAAgAAAAJTAAAAAAIABQAAAAMAAACZAAMAAgAAAAJXAAAAAAQABQAAAAMAAACxAB8ABQAAAAEAAADJAAAADAAAAAEAAAAbAAAAAQAAB7wAAABkAAAAdgAAAAEAAAAmAAAAAQAADwAAAABkAAAAWgAAAAH/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAAMABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDBp0iGKVo2KkoSpKsGHHoRwR7im0UAf//Z", "gps-and-orientation.jpg": "/9j/4QCQRXhpZgAATU0AKgAAAAgAAgESAAMAAAABAAgAAIglAAQAAAABAAAAJgAAAAAABAABAAIAAAACUwAAAAACAAUAAAADAAAAWAADAAIAAAACVwAAAAAEAAUAAAADAAAAcAAAAAwAAAABAAAAGwAAAAEAAAe8AAAAZAAAAHYAAAABAAAAJgAAAAEAAA8AAAAAZP/bAEMACgcHCAcGCggICAsKCgsOGBAODQ0OHRUWERgjHyUkIh8iISYrNy8mKTQpISIwQTE0OTs+Pj4lLkRJQzxINz0+O//bAEMBCgsLDg0OHBAQHDsoIig7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O//AABEIAAwAEAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMGnSIYpWjYqShKkqwYcehHBHuKbRQB//9k=", "jpeg-expected.json": '{\n "dms-south-west.jpg": {\n  "lat": -12.4555,\n  "lon": -118.644,\n  "error": 90,\n  "time": "2026-03-14T04:12:00-08:00",\n  "orientation": null\n },\n "minutes-hundredths.jpg": {\n  "lat": 12.4555,\n  "lon": 118.644,\n  "error": null,\n  "time": null,\n  "orientation": null\n },\n "orientation-only.jpg": {\n  "lat": null,\n  "lon": null,\n  "error": null,\n  "time": null,\n  "orientation": 6\n },\n "gps-and-orientation.jpg": {\n  "lat": -12.4555,\n  "lon": -118.644,\n  "error": null,\n  "time": null,\n  "orientation": 8\n },\n "no-metadata.jpg": {\n  "lat": null,\n  "lon": null,\n  "error": null,\n  "time": null,\n  "orientation": null\n },\n "no-fix-zero-denominator.jpg": {\n  "lat": null,\n  "lon": null,\n  "error": null,\n  "time": null,\n  "orientation": null\n },\n "xmp-only.jpg": {\n  "lat": -12.4555,\n  "lon": -118.644,\n  "error": null,\n  "time": null,\n  "orientation": null\n },\n "truncated.jpg": {\n  "lat": null,\n  "lon": null,\n  "error": null,\n  "time": null,\n  "orientation": null,\n  "note": "cut inside the metadata: must report unreadable, not crash"\n },\n "trailer-with-position.jpg": {\n  "lat": -12.4555,\n  "lon": -118.644,\n  "error": 90,\n  "time": null,\n  "orientation": null,\n  "note": "position sits in a second JPEG after the first end marker"\n },\n "little-endian.jpg": {\n  "lat": -12.4555,\n  "lon": -118.644,\n  "error": null,\n  "time": null,\n  "orientation": null\n }\n}', "little-endian.jpg": "/9j/4QCIRXhpZgAASUkqAAgAAAABACWIBAABAAAAGgAAAAAAAAAEAAEAAgACAAAAUwAAAAIABQADAAAAUAAAAAMAAgACAAAAVwAAAAQABQADAAAAaAAAAAAAAAAMAAAAAQAAABsAAAABAAAAvAcAAGQAAAB2AAAAAQAAACYAAAABAAAAAA8AAGQAAAD/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAAMABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDBp0iGKVo2KkoSpKsGHHoRwR7im0UAf//Z", "minutes-hundredths.jpg": "/9j/4QCERXhpZgAATU0AKgAAAAgAAYglAAQAAAABAAAAGgAAAAAABAABAAIAAAACTgAAAAACAAUAAAADAAAATAADAAIAAAACRQAAAAAEAAUAAAADAAAAZAAAAAwAAAABAAAKrQAAAGQAAAAAAAAAAQAAAHYAAAABAAAPGAAAAGQAAAAAAAAAAf/bAEMACgcHCAcGCggICAsKCgsOGBAODQ0OHRUWERgjHyUkIh8iISYrNy8mKTQpISIwQTE0OTs+Pj4lLkRJQzxINz0+O//bAEMBCgsLDg0OHBAQHDsoIig7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O//AABEIAAwAEAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMGnSIYpWjYqShKkqwYcehHBHuKbRQB//9k=", "no-fix-zero-denominator.jpg": "/9j/4QCERXhpZgAATU0AKgAAAAgAAYglAAQAAAABAAAAGgAAAAAABAABAAIAAAACTgAAAAACAAUAAAADAAAATAADAAIAAAACRQAAAAAEAAUAAAADAAAAZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/bAEMACgcHCAcGCggICAsKCgsOGBAODQ0OHRUWERgjHyUkIh8iISYrNy8mKTQpISIwQTE0OTs+Pj4lLkRJQzxINz0+O//bAEMBCgsLDg0OHBAQHDsoIig7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O//AABEIAAwAEAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AMGnSIYpWjYqShKkqwYcehHBHuKbRQB//9k=", "no-metadata.jpg": "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAAMABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDBp0iGKVo2KkoSpKsGHHoRwR7im0UAf//Z", "orientation-only.jpg": "/9j/4QAiRXhpZgAATU0AKgAAAAgAAQESAAMAAAABAAYAAAAAAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAAMABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDBp0iGKVo2KkoSpKsGHHoRwR7im0UAf//Z", "trailer-with-position.jpg": "/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAAMABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDBp0iGKVo2KkoSpKsGHHoRwR7im0UAf//Z/9j/4QDZRXhpZgAATU0AKgAAAAgAAodpAAQAAAABAAAAJoglAAQAAAABAAAAWwAAAAAAApADAAIAAAAUAAAAQJARAAIAAAAHAAAAVDIwMjY6MDM6MTQgMDQ6MTI6MDAALTA4OjAwAAAFAAEAAgAAAAJTAAAAAAIABQAAAAMAAACZAAMAAgAAAAJXAAAAAAQABQAAAAMAAACxAB8ABQAAAAEAAADJAAAADAAAAAEAAAAbAAAAAQAAB7wAAABkAAAAdgAAAAEAAAAmAAAAAQAADwAAAABkAAAAWgAAAAH/2wBDAAoHBwgHBgoICAgLCgoLDhgQDg0NDh0VFhEYIx8lJCIfIiEmKzcvJik0KSEiMEExNDk7Pj4+JS5ESUM8SDc9Pjv/2wBDAQoLCw4NDhwQEBw7KCIoOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozv/wAARCAAMABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDBp0iGKVo2KkoSpKsGHHoRwR7im0UAf//Z", "truncated.jpg": "/9j/4QDZRXhpZgAATU0AKgAAAAgAAodpAAQAAAABAAAAJoglAAQAAAABAAAAWwAAAAAAApADAAIAAAAUAAAAQJARAAIAAAAHAAAAVDIwMjY6MDM6MTQgMDQ6", "xmp-only.jpg": "/9j/4QETaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLwA8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIj48cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPjxyZGY6RGVzY3JpcHRpb24geG1sbnM6ZXhpZj0iaHR0cDovL25zLmFkb2JlLmNvbS9leGlmLzEuMC8iIGV4aWY6R1BTTGF0aXR1ZGU9IjEyLDI3LjMzUyIgZXhpZjpHUFNMb25naXR1ZGU9IjExOCwzOC42NFciLz48L3JkZjpSREY+PC94OnhtcG1ldGE+/+AAEEpGSUYAAQEAAAEAAQAA/9sAQwAKBwcIBwYKCAgICwoKCw4YEA4NDQ4dFRYRGCMfJSQiHyIhJis3LyYpNCkhIjBBMTQ5Oz4+PiUuRElDPEg3PT47/9sAQwEKCwsODQ4cEBAcOygiKDs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7/8AAEQgADAAQAwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/aAAwDAQACEQMRAD8AwadIhilaNipKEqSrBhx6EcEe4ptFAH//2Q==" };

// src/proof/demo.ts
var sensitive = ["Lucernictis ficta"];
var first = demo_default["survey-first-copy.csv"];
var second = demo_default["survey-second-copy.csv"];
var photo = JSON.parse(demo_default["photo-position.json"]);
function demoSurvey(flags) {
  const lines = first.trimEnd().split("\n"), a = required(lines[29]).split(","), b = required(second.split("\n")[29]).split(",");
  for (const i2 of [1, 2, 3, 6, 7, 9])
    if (flags & ([6, 7].includes(i2) ? 1 : i2 === 3 ? 4 : i2 === 9 ? 8 : 2)) a[i2] = required(b[i2]);
  lines[29] = a.join(",");
  const s = openSurvey([fileOf("survey.csv", lines.join("\n"))]);
  if (flags & 8) state(s).pictures.set(photo.file, { point: [photo.lat, photo.lon], error: photo.error });
  const original = openOriginal([fileOf("private.csv", demo_default["survey-private-original.csv"])], s);
  const options = {
    sensitive,
    original,
    older: flags & 1 ? openSurvey([fileOf("older.csv", first)]) : void 0,
    salt: "invented"
  };
  return { s, options };
}

// src/proof/outputs.ts
var files = Object.entries(photos_default).filter(([n]) => n.endsWith(".jpg")).map(([name, b]) => ({ name, bytes: Uint8Array.from(atob(b), (c) => c.charCodeAt(0)) }));
function photo2(i2, n) {
  const p = jpeg(files.find((f) => f.name === n)?.bytes ?? new Uint8Array());
  if (i2 === 2) return required(p.error);
  if (i2 === 3 || i2 === 5) return !!p.point;
  if (i2 === 7) return !!p.unreadable;
  if (i2 === 8)
    return files.filter((f) => {
      const clean2 = jpeg(f.bytes).clean;
      return clean2 && jpeg(clean2).point;
    }).length;
  if (i2 === 9)
    return files.filter((f) => f.name !== "truncated.jpg").every((f) => {
      const a = jpeg(f.bytes), b = jpeg(required(a.clean));
      const image = (x2) => x2.slice(
        x2.findIndex((c, i3) => c === 255 && x2[i3 + 1] === 218),
        x2.findIndex((c, i3) => c === 255 && x2[i3 + 1] === 217)
      );
      const turn = f.name === "orientation-only.jpg" ? 6 : f.name === "gps-and-orientation.jpg" ? 8 : void 0;
      return b.orientation === turn && image(f.bytes).length > 0 && String(image(f.bytes)) === String(image(required(a.clean)));
    });
  return required(p.point).map((v) => v.toFixed(4)).join(", ");
}
function formats(i2) {
  const xml = '<archive><core><files><location>x.csv</location></files><id index="0"/><field term="scientificName" default="Invented"/></core></archive>';
  if (!i2) {
    const m = required(metadata(xml)[0]);
    return [m.sep, JSON.stringify(m.line).slice(1, -1), m.quote, m.enc, m.skip].join("|");
  }
  if (i2 === 1) return openSurvey([fileOf("meta.xml", xml), fileOf("x.csv", "a\nb")]).species[0]?.rows ?? 0;
  if (i2 === 2) {
    const terms = new Set(
      [
        "reason/speciesLocation",
        "reason/exposureViaSurveyInformation",
        "reason/exposureViaContextualAttribute",
        "treatment/coordinatesReplacedByGrid",
        "treatment/generaliseDateToMonth",
        "treatment/generaliseDateToYear",
        "treatment/withholdAttributes",
        "treatment/generaliseLocality",
        "treatment/withholdRecords"
      ].map((term) => `http://rs.gbif.org/vocabulary/dwc/rasd/${term}`)
    );
    const log = new Map(Object.keys(types).map((change) => [change, /* @__PURE__ */ new Set(["a"])]));
    const records = parse(new TextDecoder().decode(required(note(log, /* @__PURE__ */ new Map())[0]).bytes), ",").slice(1);
    const emitted = records.flatMap((row) => [row[4], row[8]]);
    const { survey } = planted(101, "all", 6);
    for (const f2 of checkSurvey(survey, { sensitive: ["hidden"], level: 0.1 }).findings)
      if (f2.leakType) emitted.push(f2.leakType.iri);
    return emitted.filter((k) => !k || !terms.has(k)).length;
  }
  if (i2 === 3) return new TextDecoder().decode(required(note(/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map())[0]).bytes).trim();
  if (i2 === 4) return hash("abc");
  const s = openSurvey(Object.entries(camtrap_default).map(([n, t]) => fileOf(n, t))), f = state(s), species = "Mustela putorius";
  if (i2 === 5) return s.rows;
  if (i2 === 6)
    return new Set(
      f.rows.filter((r) => r.species === species).map((r) => get(f.main, r.cells, "deploymentID"))
    ).size;
  const o2 = { sensitive: [species], level: 0.1, salt: "test" };
  if (i2 === 7) return checkSurvey(s, o2).findings.filter((x2) => x2.reason === "deployment").length;
  const output = applyPlan(s, "leave-out", o2);
  const next = openSurvey(output.files);
  return (next.species.find((x2) => x2.name === species)?.rows ?? 0) + " / " + new TextDecoder().decode(required(output.note[0]).bytes).match(/(\d+) records/)?.[1];
}
function fixed() {
  const r = rng(42);
  const s = openSurvey([
    fileOf(
      "fixed.csv",
      "species,locationID,lat,lon,accuracy\n" + Array.from(
        { length: 50 },
        () => ["hidden", "site", 10 + r() * 0.1, 30 + r() * 0.1, 12e3].join(",")
      ).join("\n")
    )
  ]);
  return checkSurvey(s, { sensitive: "all", level: 0.1 }).findings.filter((x2) => x2.detector === 3).length;
}
function own(i2) {
  const o2 = { sensitive: ["hidden"], salt: "sample", level: 0.1 };
  if (i2 < 4) {
    let count = 0;
    for (const seed of [101, 202]) {
      const { survey } = planted(seed, !i2 ? "none" : i2 === 1 ? "locationID" : "all", i2 >= 2 ? 6 : 40);
      if (i2 < 2) {
        const result = checkSurvey(survey, o2);
        count += i2 === 0 ? result.findings.filter((f) => f.detector === 2 && f.severity !== "look").length : result.sensitiveRows - result.rowsWithLeaks;
      } else {
        const a = applyPlan(survey, "links", o2);
        if (i2 === 2)
          count += a.recheck.findings.filter((f) => f.detector === 2 && f.severity !== "look").length;
        else if (String(required(a.files[0]).bytes) !== String(required(applyPlan(survey, "links", o2).files[0]).bytes))
          count++;
      }
    }
    return i2 === 1 ? count === 0 ? "all" : `${count} missed` : i2 === 3 ? count === 0 : count;
  }
  const { s, options } = demoSurvey(15);
  if (i2 === 4) {
    const r2 = checkSurvey(s, options);
    return `${required(r2.findings.find((f) => f.within === r2.closest)).row} / ${r2.closest}`;
  }
  if (i2 === 5) return applyPlan(s, "links", options).recheck.outcome;
  const r = checkSurvey(s, { ...options, original: void 0 });
  return [
    JSON.stringify(s),
    ...["text", "csv", "json"].map((format) => writeReport(r, { format, language: "en" }))
  ].flatMap(scan).length;
}

// src/proof/reference.ts
function geo(i2) {
  const args = [
    [0, 1],
    [60, 1],
    [30, 0.1],
    [85, 0.1],
    [0, 0.01],
    [60, 0.01],
    [30, 1e-3],
    [0, 1 / 60],
    [60, 0.1 / 60],
    [30, 1 / 3600],
    [10.27, 0.01],
    [10, 0.5]
  ];
  if (i2 < 12) return diagonal(...args[i2]) / (i2 >= 10 ? 1e3 : 1);
  if (i2 < 14) {
    const u2 = toUtm(40.5, -73.5, 18, true);
    return i2 === 12 ? u2.e - 5e5 : u2.n;
  }
  if (i2 < 16) {
    const u2 = toUtm(43 + 38 / 60 + 33.24 / 3600, -79 - 23 / 60 - 13.7 / 3600);
    return i2 === 14 ? u2.e : u2.n;
  }
  if (i2 < 18)
    return Math.max(
      ...crosscheck_default["utm_mgrs.csv"].trim().split("\n").slice(1).map((line) => {
        const [a, b, z, , e, n, g] = line.split(",");
        const m = required(/^(\d+)(\w)(\w\w)(\d+)$/.exec(g));
        const p = i2 === 16 ? [+a, +b] : required(fromMgrs(+z, required(m[2]), required(m[3]), required(m[4]))).p;
        const u2 = toUtm(...p, +z);
        return Math.hypot(u2.e - +e, u2.n - +n);
      })
    );
  if (i2 === 18)
    return Math.max(
      ...crosscheck_default["geodesic.csv"].trim().split("\n").slice(1).map((line) => {
        const [a, b, c, d, m] = line.split(",").map(Number);
        return Math.abs(dist(a, b, c, d) / m - 1);
      })
    );
  const u = toUtm(51.500721, -0.12443);
  return i2 === 19 ? u.e : u.zone + utmBand(51.500721);
}
function blur(i2) {
  if (!i2) return levels.join(", ");
  if (i2 === 1) {
    const s = openSurvey([
      fileOf(
        "ala.csv",
        "species,decimalLatitude,decimalLongitude\nhidden,-35.12345,146.67890\nopen,-35.0,146.0"
      )
    ]);
    const cleaned = openSurvey(
      applyPlan(s, "leave-out", { sensitive: ["hidden"], level: 0.1, salt: "ala" }).files
    );
    const row = state(cleaned).rows.find((r2) => r2.species === "hidden");
    return row ? [
      get(state(cleaned).main, row.cells, "decimalLatitude"),
      get(state(cleaned).main, row.cells, "decimalLongitude")
    ].join(", ") : ", ";
  }
  if (i2 === 5) {
    const s = openSurvey([
      fileOf(
        "ala.csv",
        "species,decimalLatitude,decimalLongitude\nhidden,-35.0,146.0\nopen,-35.29187,149.100137"
      )
    ]);
    const cleaned = openSurvey(
      applyPlan(s, "links", { sensitive: ["hidden"], level: 0.1, salt: "ala" }).files
    );
    const f = state(cleaned), row = required(f.rows.find((r2) => r2.species === "open"));
    return [get(f.main, row.cells, "decimalLatitude"), get(f.main, row.cells, "decimalLongitude")].join(", ");
  }
  if (i2 <= 6) {
    const [a, b, rule] = required(
      [
        [-35.12345, 146.6789, -1],
        [-37.046409, 146.239014, 1],
        [-18.406655, 146.2541, 2],
        [-42.067518, 145.278568, 3],
        [-35.29187, 149.100137, 0],
        [-35.276771, 149.112539, 1]
      ][i2 - 1]
    );
    const sq = toSquare(a, b, required(levels[rule]));
    return [sq.latitude, sq.longitude].join(", ");
  }
  if (i2 === 7) return dist(-0.1, 0, 0.1, 0) * dist(0, 0, 0, 0.2) / 1e6;
  const r = rng(20261224);
  let sum = 0;
  for (let n = 0; n < 2e4; n++) sum += dist(36 + r() * 0.2, r() * 0.2, 36 + r() * 0.2, r() * 0.2);
  return sum / 2e7;
}
function squareOffsets() {
  const r = rng(20261224);
  let sum = 0;
  for (let i2 = 0; i2 < 2e4; i2++) {
    let x2 = 0, y = 0;
    for (let k = 0; k < 50; k++) {
      x2 += r() * 2 - 1;
      y += r() * 2 - 1;
    }
    sum += Math.hypot(x2, y) * 0.69 / 0.7652 / 50;
  }
  return sum / 2e4;
}
var harmless = [
  "12.5 km NE of camp, 3.250 kg, 14.125 cm",
  "wing 12.345 tail 14.567",
  "2026-03-14 04:12:33",
  "ISBN 978-3-16-148410-0",
  "pH 7.125, temp 21.375",
  "catalogue 123456 7890123",
  "ratio 0.123/0.456",
  "collected 12 E of road, 5 N of bridge",
  "Quadrat 12 S 34 E",
  "32 1234567 7654321",
  "weight 12.345, 118.644 g",
  "1.234 5.678"
];
function written(i2, t) {
  if (i2 === 2) return axis(t).toFixed(4);
  if (i2 < 12) {
    const p2 = required(scan(t)[0]), n = [3, 4, 10].includes(i2) ? 3 : 4;
    return [p2.lat.toFixed(n), p2.lon.toFixed(i2 === 4 ? 2 : n)].join(", ");
  }
  if (i2 === 12) return harmless.flatMap(scan).length;
  if (i2 === 13) return ["N", "NE", "NNE"].map(heading).join(", ");
  if (i2 === 14) return 2 * 10 * Math.sin(heading("NE") * Math.PI / 360);
  if (i2 === 15) return required(offset("8 km E and 6 km N")).half / 1e3;
  if (i2 === 16)
    return [10.1, 10.25, 10.5, 10.6, 10.75, 10, 15, 30, 33, 100, 140, 200, 1e3, 2e3].filter(
      (n, k) => distanceError(n) === [0.05, 0.125, 0.25, 0.05, 0.125, 0.5, 0.5, 0.5, 0.5, 5, 5, 5, 50, 50][k]
    ).length;
  const p = required(offset(t));
  return `${p.d / 1e3} km, ${p.dir}`;
}

// src/proof/checks.ts
var sources = {
  GBP: {
    title: "Georeferencing Best Practices, GBIF",
    url: "https://docs.gbif.org/georeferencing-best-practices/1.0/en/"
  },
  CH: {
    title: "Best practices for sensitive species data, GBIF",
    url: "https://docs.gbif.org/sensitive-species-best-practices/master/en/"
  },
  CWM: {
    title: "Cassa and others 2008, re-identifying blurred addresses",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2526988/"
  },
  SNY: {
    title: "Snyder, Map Projections, USGS Professional Paper 1395",
    url: "https://pubs.usgs.gov/pp/1395/report.pdf"
  },
  DWC: { title: "Darwin Core terms, TDWG", url: "https://dwc.tdwg.org/terms/" },
  DWT: { title: "Darwin Core text guide, TDWG", url: "https://dwc.tdwg.org/text/" },
  SYM: {
    title: "Symbiota collection manager guide",
    url: "https://docs.symbiota.org/Collection_Manager_Guide/Data_Publishing/redacting_obscuring_data/"
  },
  ALA: {
    title: "Atlas of Living Australia, sensitive data tests",
    url: "https://raw.githubusercontent.com/AtlasOfLivingAustralia/sds/d3caedad9879268b716dc08473207daf98c91a43/src/test/java/au/org/ala/sds/util/GeneralisedLocationTest.java"
  },
  ALA2: {
    title: "Atlas of Living Australia, sensitive data tests",
    url: "https://raw.githubusercontent.com/AtlasOfLivingAustralia/sds/d3caedad9879268b716dc08473207daf98c91a43/src/test/java/au/org/ala/sds/GeneraliseTest.java"
  },
  INA: {
    title: "iNaturalist help",
    url: "https://help.inaturalist.org/en/support/solutions/articles/151000169938-what-is-geoprivacy-what-does-it-mean-for-an-observation-to-be-obscured-"
  },
  OBS: {
    title: "Distribution modelling study, PubMed Central",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12451486/"
  },
  RASD: {
    title: "Sensitive species treatment draft, TDWG",
    url: "https://github.com/tdwg/sensitive-species-extension"
  },
  CDP: {
    title: "Camtrap DP example package, TDWG",
    url: "https://github.com/tdwg/camtrap-dp/tree/main/example"
  },
  REPO: {
    title: "Data in this repository",
    url: "https://github.com/AnupKumarJha/stillhidden/tree/main/data"
  },
  CIPA: { title: "Exif standard, CIPA", url: "https://www.cipa.jp/e/std/std-sec.html" },
  BDQ: {
    title: "Biodiversity data quality test file, TDWG",
    url: "https://raw.githubusercontent.com/tdwg/bdq/master/tg2/_review/docs/guide/implementers/TG2_test_validation_data.csv"
  },
  RFC: { title: "RFC 5870, geo addresses", url: "https://www.rfc-editor.org/rfc/rfc5870#section-6.2" },
  OLC: {
    title: "Open Location Code test data, Google",
    url: "https://github.com/google/open-location-code/blob/main/test_data/decoding.csv"
  },
  NIST: {
    title: "SHA-256 examples, NIST FIPS 180-4",
    url: "https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines/example-values"
  },
  WUTM: {
    title: "Wikipedia, Universal Transverse Mercator",
    url: "https://en.wikipedia.org/wiki/Universal_Transverse_Mercator_coordinate_system"
  },
  PAIR: { title: "OEIS A091505, two points in a square", url: "https://oeis.org/A091505" },
  CENTRE: { title: "OEIS A103712, from a point to the centre of a square", url: "https://oeis.org/A103712" },
  ISO: { title: "Wikipedia, ISO 6709", url: "https://en.wikipedia.org/wiki/ISO_6709" },
  HASH: { title: "Wikipedia, Geohash", url: "https://en.wikipedia.org/wiki/Geohash" },
  WMGRS: {
    title: "Wikipedia, Military Grid Reference System",
    url: "https://en.wikipedia.org/wiki/Military_Grid_Reference_System"
  }
};
var groups = [];
function add(id, claim, key, where, expected, tolerance, toleranceReason, run, knownDifference) {
  required(groups.at(-1)).checks.push({
    id,
    claim,
    source: { ...sources[key], where },
    expected,
    tolerance,
    toleranceReason,
    run,
    knownDifference
  });
}
groups.push({ id: "geo", title: "Measuring on the globe", about: "Measuring on the globe", checks: [] });
add(
  "geo-01",
  "One degree of rounding at the equator hides a place by this much",
  "GBP",
  "Table 3",
  156904,
  1,
  "1 m: the table prints whole metres and mixes rounding up and to nearest",
  () => geo(0)
);
add("geo-02", "and at 60\xB0", "GBP", "Table 3", 124605, 1, "1 m, same", () => geo(1));
add("geo-03", "A tenth of a degree at 30\xB0", "GBP", "Table 3", 14697, 1, "1 m, same", () => geo(2));
add("geo-04", "and near the pole", "GBP", "Table 3", 11211, 1, "1 m, same", () => geo(3));
add("geo-05", "A hundredth at the equator", "GBP", "Table 3", 1570, 1, "1 m, same", () => geo(4));
add("geo-06", "A hundredth at 60\xB0", "GBP", "Table 3", 1246, 1, "1 m, same", () => geo(5));
add("geo-07", "A thousandth at 30\xB0", "GBP", "Table 3", 147, 1, "1 m, same", () => geo(6));
add("geo-08", "One minute at the equator", "GBP", "Table 3", 2615, 1, "1 m, same", () => geo(7));
add("geo-09", "A tenth of a minute at 60\xB0", "GBP", "Table 3", 208, 1, "1 m, same", () => geo(8));
add("geo-10", "One second at 30\xB0", "GBP", "Table 3", 41, 1, "1 m, same", () => geo(9));
add(
  "geo-11",
  "The guide's worked example",
  "GBP",
  "Example 4",
  1.5568,
  5e-5,
  "0.00005 km: printed to 4 decimals",
  () => geo(10)
);
add(
  "geo-12",
  "Half a degree near the tropics",
  "GBP",
  "Example 4",
  77.87,
  5e-3,
  "0.005 km: printed to 2 decimals",
  () => geo(11)
);
add(
  "geo-13",
  "Transverse Mercator, east",
  "SNY",
  "p. 269 to 270",
  127106.5,
  0.05,
  "0.05 m: printed to 0.1 m",
  () => geo(12)
);
add(
  "geo-14",
  "Transverse Mercator, north",
  "SNY",
  "p. 269 to 270",
  44841244e-1,
  0.05,
  "0.05 m, same",
  () => geo(13)
);
add(
  "geo-15",
  "A tower in Toronto, UTM east",
  "WUTM",
  "Locating a position",
  630084,
  1,
  "1 m: whole metres, input to 0.1\u2033",
  () => geo(14)
);
add("geo-16", "and north", "WUTM", "Locating a position", 4833438, 1, "1 m, same", () => geo(15));
add(
  "geo-17",
  "Largest difference from PROJ over 200 places",
  "REPO",
  "computed with PROJ 9.8.1",
  0,
  0.01,
  "0.01 m: the file has 3 decimals of easting and 7 of latitude",
  () => geo(16)
);
add(
  "geo-18",
  "Largest difference from GeoTrans grid references",
  "REPO",
  "computed with `mgrs`",
  0,
  0.75,
  "0.75 m: a 1 m square's centre is up to 0.71 m from its corner reading",
  () => geo(17)
);
add(
  "geo-19",
  "Largest relative error against GeographicLib, 200 pairs",
  "REPO",
  "crosscheck/geodesic.csv",
  0,
  2e-4,
  "0.0002: error of the mid-latitude formula at 100 km",
  () => geo(18)
);
add(
  "geo-20",
  "The guide's London example, east",
  "GBP",
  "UTM section",
  699582,
  1,
  "1 m.",
  () => geo(19),
  "The guide is about 2.8 m east of the PROJ and Kr\xFCger results."
);
add(
  "geo-21",
  "and its zone letter",
  "GBP",
  "UTM section",
  "30T",
  0,
  "exact.",
  () => geo(20),
  "Latitude 51.5\xB0 N falls in band U."
);
groups.push({ id: "blur", title: "Rules for blurring", about: "Rules for blurring", checks: [] });
add("blur-01", "The four levels", "CH", "Table 7", "1, 0.1, 0.01, 0.001", 0, "exact", () => blur(0));
add(
  "blur-02",
  "Withheld means empty",
  "ALA",
  "GeneralisedLocationTest.java",
  ", ",
  0,
  "exact",
  () => blur(1)
);
add(
  "blur-03",
  "10 km rule",
  "ALA",
  "GeneralisedLocationTest.java",
  "-37.0, 146.2",
  0,
  "exact text",
  () => blur(2)
);
add(
  "blur-04",
  "1 km rule",
  "ALA",
  "GeneralisedLocationTest.java",
  "-18.41, 146.25",
  0,
  "exact text",
  () => blur(3)
);
add(
  "blur-05",
  "100 m rule",
  "ALA",
  "GeneralisedLocationTest.java",
  "-42.068, 145.279",
  0,
  "exact text",
  () => blur(4)
);
add(
  "blur-06",
  "No rule leaves the place alone",
  "ALA",
  "GeneralisedLocationTest.java",
  "-35.29187, 149.100137",
  0,
  "exact text",
  () => blur(5)
);
add(
  "blur-07",
  "10 km rule, second test file",
  "ALA2",
  "GeneraliseTest.java",
  "-35.3, 149.1",
  0,
  "exact text",
  () => blur(6)
);
add(
  "blur-08",
  "iNaturalist's square covers about 500 km\xB2",
  "INA",
  "What is geoprivacy",
  500,
  10,
  '10 km\xB2: the page says "about". Ours is 492.4',
  () => blur(7)
);
add(
  "blur-09",
  "Its typical distance in Korea",
  "OBS",
  "n = 65, SD 5.0 km",
  10.3,
  1.24,
  "1.24 km: two standard errors of the published mean",
  () => blur(8)
);
add(
  "blur-10",
  "Second species",
  "OBS",
  "n = 75, SD 5.9 km",
  13,
  1.36,
  "1.36 km, same.",
  () => blur(9),
  "Uniform points in one square underestimate the published mean. The cause is unknown."
);
add(
  "blur-11",
  "Third species",
  "OBS",
  "n = 172, SD 5.3 km",
  12.5,
  0.81,
  "0.81 km, same.",
  () => blur(10),
  "The fixed-square simulation underestimates this species too. The cause is unknown."
);
add(
  "blur-12",
  "Corners of 100 squares that lie outside the uncertainty stated for the square",
  "REPO",
  "crosscheck/corners.csv, GeographicLib 2.1, 200 distances",
  0,
  0,
  "Exact comparison",
  corners
);
groups.push({
  id: "avg",
  title: "Blurring the same place again",
  about: "Blurring the same place again",
  checks: []
});
add(
  "avg-01",
  "Ten copies",
  "CWM",
  "Results",
  0.2,
  0.05,
  "0.05 km: one decimal",
  () => blurredAgain(10, 0.5505 * Math.sqrt(Math.PI / 2)).aroundThePlace
);
add(
  "avg-02",
  "Fifty copies",
  "CWM",
  "Results",
  0.1,
  0.05,
  "0.05 km: one decimal. Ours 0.0976",
  () => blurredAgain(50, 0.5505 * Math.sqrt(Math.PI / 2)).aroundThePlace
);
add(
  "avg-03",
  "A hundred copies are ten times closer",
  "CWM",
  "Discussion",
  10,
  0,
  "0",
  () => (blurredAgain(1, 1e3).aroundThePlace / blurredAgain(10, 1e3).aroundThePlace) ** 2
);
add(
  "avg-04",
  'Fifty copies, square offsets, "just under 0.1 km"',
  "CWM",
  "Results",
  true,
  0,
  "exact",
  () => (() => {
    const d = squareOffsets();
    return d > 0.09 && d < 0.1;
  })()
);
add(
  "avg-05",
  "Two random points in one square",
  "PAIR",
  "the constant, 0.5214",
  0.521405,
  1e-3,
  "0.001: 400,000 draws give a standard error of 0.0004",
  () => required(means[0])
);
add(
  "avg-06",
  "Where averaging stops in a fixed square",
  "CENTRE",
  "the constant, 0.3826",
  0.382598,
  1e-3,
  "0.001, same",
  () => limit
);
add(
  "avg-07",
  "Repeated points in one fixed square are not reported as shrinking",
  "REPO",
  "an invented place, blurred again and again",
  0,
  0,
  "exact",
  () => fixed()
);
groups.push({ id: "txt", title: "Places written as text", about: "Places written as text", checks: [] });
add(
  "txt-01",
  "Spaces instead of symbols",
  "DWC",
  "verbatimCoordinates",
  "-41.0983, -121.0928",
  0,
  "exact at 4 decimals",
  () => written(0, "41 05 54S 121 05 34W")
);
add(
  "txt-02",
  "UTM",
  "DWC",
  "position from PROJ",
  "43.6422, -79.3882",
  0,
  "exact at 4 decimals",
  () => written(1, "17T 630000 4833400")
);
add(
  "txt-03",
  "One axis with d and quotes",
  "DWC",
  "verbatimLongitude",
  "-121.1761",
  0,
  "exact at 4 decimals",
  () => written(2, `121d 10' 34" W`)
);
add(
  "txt-04",
  "In words",
  "BDQ",
  "dataID 95",
  "-23.712, 140.500",
  0,
  "exact at 3 decimals",
  () => written(3, "23 degrees 42.72 minutes south 140 degrees 30 minutes east")
);
add(
  "txt-05",
  "Southern UTM coordinates with spaces",
  "BDQ",
  "dataID 106, input only. Reference from PROJ 9.8.1, EPSG 32754",
  "-23.712, 139.92",
  0,
  "exact at the decimals printed",
  () => written(4, "54K 0390210 7377243")
);
add(
  "txt-06",
  "Web address for a place",
  "RFC",
  "section 6.2",
  "13.4125, 103.8667",
  0,
  "exact",
  () => written(5, "geo:13.4125,103.8667")
);
add(
  "txt-07",
  "ISO form",
  "ISO",
  "the Mount Everest example",
  "27.5916, 86.5640",
  0,
  "exact",
  () => written(6, "+27.5916+086.5640+8850CRSWGS_84/")
);
add(
  "txt-08",
  "Polygon, longitude first",
  "DWC",
  "footprintWKT",
  "20.5000, 10.5000",
  0,
  "exact",
  () => written(7, "POLYGON ((10 20, 11 20, 11 21, 10 21, 10 20))")
);
add(
  "txt-09",
  "Plus code",
  "OLC",
  "decoding.csv",
  "20.3701, 2.7822",
  0,
  "exact at 4 decimals",
  () => written(8, "7FG49QCJ+2V")
);
add(
  "txt-10",
  "Shorter Plus code",
  "OLC",
  "decoding.csv",
  "47.0001, 8.0001",
  0,
  "exact at 4 decimals",
  () => written(9, "8FVC2222+22")
);
add(
  "txt-11",
  "Geohash",
  "HASH",
  "the ezs42 example",
  "42.605, -5.603",
  0,
  "exact at 3 decimals",
  () => written(10, "geohash: ezs42")
);
add(
  "txt-12",
  "Military grid",
  "WMGRS",
  "the 4QFJ example",
  "21.4098, -157.9161",
  0,
  "exact at 4 decimals",
  () => written(11, "4QFJ 12345 67890")
);
add(
  "txt-13",
  "Twelve weights, times, codes and descriptions yield no coordinate pair",
  "REPO",
  "invented phrases, src/proof/reference.ts",
  0,
  0,
  "exact",
  () => written(12, "examples in reference.ts")
);
add(
  "txt-14",
  "Direction words",
  "GBP",
  "section 3.4.5",
  "45, 22.5, 11.25",
  0,
  "exact",
  () => written(13, "N, NE, NNE")
);
add(
  "txt-15",
  '"10 km NE"',
  "GBP",
  "Table 4 and section 3.4.5",
  3.9,
  5e-3,
  "0.005 km: two decimals",
  () => written(14, "10 km, NE")
);
add(
  "txt-16",
  '"8 km E and 6 km N"',
  "GBP",
  "orthogonal example",
  // biome-ignore lint/suspicious/noApproximativeNumericConstant: the source prints three decimals
  0.707,
  5e-4,
  "0.0005 km: three decimals",
  () => written(15, "both")
);
add(
  "txt-17",
  "How exact is a written distance",
  "GBP",
  "Table 5",
  14,
  0,
  "exact",
  () => written(16, "14 values from 10.1 km to 2000 m")
);
add(
  "txt-18",
  "A real locality from the standard",
  "DWC",
  "verbatimLocality",
  "25 km, NNE",
  0,
  "exact",
  () => written(17, "25 km NNE Bariloche por R. Nac. 237")
);
groups.push({ id: "pho", title: "Photographs", about: "Photographs", checks: [] });
add(
  "pho-01",
  "Degrees, minutes, seconds, south and west",
  "CIPA",
  "GPS attributes, dms-south-west.jpg",
  "-12.4555, -118.6440",
  0,
  "Exact comparison",
  () => photo2(0, "dms-south-west.jpg")
);
add(
  "pho-02",
  "The dd/1, mmmm/100, 0/1 form",
  "CIPA",
  "GPS attributes, minutes-hundredths.jpg",
  "12.4555, 118.6440",
  0,
  "Exact comparison",
  () => photo2(1, "minutes-hundredths.jpg")
);
add(
  "pho-03",
  "Tag 31, stated error",
  "CIPA",
  "GPS attributes, dms-south-west.jpg",
  90,
  0,
  "Exact comparison",
  () => photo2(2, "dms-south-west.jpg")
);
add(
  "pho-04",
  "Zero denominators mean no position",
  "CIPA",
  "GPS attributes, no-fix-zero-denominator.jpg",
  false,
  0,
  "Exact comparison",
  () => photo2(3, "no-fix-zero-denominator.jpg")
);
add(
  "pho-05",
  "Position only in XMP",
  "CIPA",
  "GPS attributes, xmp-only.jpg",
  "-12.4555, -118.6440",
  0,
  "Exact comparison",
  () => photo2(4, "xmp-only.jpg")
);
add(
  "pho-06",
  "Position after the end of the picture",
  "CIPA",
  "GPS attributes, trailer-with-position.jpg",
  true,
  0,
  "Exact comparison",
  () => photo2(5, "trailer-with-position.jpg")
);
add(
  "pho-07",
  "Little-endian",
  "CIPA",
  "GPS attributes, little-endian.jpg",
  "-12.4555, -118.6440",
  0,
  "Exact comparison",
  () => photo2(6, "little-endian.jpg")
);
add(
  "pho-08",
  "A cut-off file is reported, not fatal",
  "CIPA",
  "GPS attributes, truncated.jpg",
  true,
  0,
  "Exact comparison",
  () => photo2(7, "truncated.jpg")
);
add(
  "pho-09",
  "After cleaning, no file has a position",
  "CIPA",
  "GPS attributes, all ten",
  0,
  0,
  "Exact comparison",
  () => photo2(8, "all ten")
);
add(
  "pho-10",
  "Cleaning keeps the picture and its turn",
  "CIPA",
  "GPS attributes, all readable",
  true,
  0,
  "Exact comparison",
  () => photo2(9, "all readable")
);
groups.push({ id: "sym", title: "Sixteen planted fields", about: "Sixteen planted fields", checks: [] });
add(
  "sym-01",
  "Detect recordNumber",
  "SYM",
  "Redacting data, recordNumber",
  true,
  0,
  "Exact comparison",
  () => plant("recordNumber")
);
add(
  "sym-02",
  "Detect eventDate",
  "SYM",
  "Redacting data, eventDate",
  true,
  0,
  "Exact comparison",
  () => plant("eventDate")
);
add(
  "sym-03",
  "Detect verbatimEventDate",
  "SYM",
  "Redacting data, verbatimEventDate",
  true,
  0,
  "Exact comparison",
  () => plant("verbatimEventDate")
);
add(
  "sym-04",
  "Detect locality",
  "SYM",
  "Redacting data, locality",
  true,
  0,
  "Exact comparison",
  () => plant("locality")
);
add(
  "sym-05",
  "Detect locationID",
  "SYM",
  "Redacting data, locationID",
  true,
  0,
  "Exact comparison",
  () => plant("locationID")
);
add(
  "sym-06",
  "Detect decimalLatitude",
  "SYM",
  "Redacting data, decimalLatitude",
  true,
  0,
  "Exact comparison",
  () => plant("decimalLatitude")
);
add(
  "sym-07",
  "Detect decimalLongitude",
  "SYM",
  "Redacting data, decimalLongitude",
  true,
  0,
  "Exact comparison",
  () => plant("decimalLongitude")
);
add(
  "sym-08",
  "Detect verbatimCoordinates",
  "SYM",
  "Redacting data, verbatimCoordinates",
  true,
  0,
  "Exact comparison",
  () => plant("verbatimCoordinates")
);
add(
  "sym-09",
  "Detect locationRemarks",
  "SYM",
  "Redacting data, locationRemarks",
  true,
  0,
  "Exact comparison",
  () => plant("locationRemarks")
);
add(
  "sym-10",
  "Detect georeferenceRemarks",
  "SYM",
  "Redacting data, georeferenceRemarks",
  true,
  0,
  "Exact comparison",
  () => plant("georeferenceRemarks")
);
add(
  "sym-11",
  "Detect geodeticDatum",
  "SYM",
  "Redacting data, geodeticDatum",
  true,
  0,
  "Exact comparison",
  () => plant("geodeticDatum")
);
add(
  "sym-12",
  "Detect minimumElevationInMeters",
  "SYM",
  "Redacting data, minimumElevationInMeters",
  true,
  0,
  "Exact comparison",
  () => plant("minimumElevationInMeters")
);
add(
  "sym-13",
  "Detect maximumElevationInMeters",
  "SYM",
  "Redacting data, maximumElevationInMeters",
  true,
  0,
  "Exact comparison",
  () => plant("maximumElevationInMeters")
);
add(
  "sym-14",
  "Detect verbatimElevation",
  "SYM",
  "Redacting data, verbatimElevation",
  true,
  0,
  "Exact comparison",
  () => plant("verbatimElevation")
);
add(
  "sym-15",
  "Detect habitat",
  "SYM",
  "Redacting data, habitat",
  true,
  0,
  "Exact comparison",
  () => plant("habitat")
);
add(
  "sym-16",
  "Detect associatedTaxa",
  "SYM",
  "Redacting data, associatedTaxa",
  true,
  0,
  "Exact comparison",
  () => plant("associatedTaxa")
);
groups.push({ id: "fmt", title: "Formats and vocabulary", about: "Formats and vocabulary", checks: [] });
add(
  "fmt-01",
  "Defaults of a Darwin Core Archive",
  "DWT",
  "attribute table",
  ',|\\n|"|utf-8|0',
  0,
  "Exact comparison",
  () => formats(0)
);
add(
  "fmt-02",
  "A default species applies to both rows",
  "DWT",
  "field element",
  2,
  0,
  "Exact comparison",
  () => formats(1)
);
add(
  "fmt-03",
  "Every tested treatment and reason IRI matches the draft vocabulary",
  "RASD",
  "vocabulary v0.3",
  0,
  0,
  "Exact comparison",
  () => formats(2)
);
add(
  "fmt-04",
  "The note has the draft's 16 columns in order",
  "RASD",
  "schema draft v0.2",
  "treatmentID,treatmentField,verbatimTreatmentReason,treatmentReason,treatmentReasonIRI,treatmentReasonSource,treatmentType,verbatimTreatmentType,treatmentTypeIRI,treatmentTypeSource,treatmentDescription,treatmentStartDate,treatmentEndDate,treatmentOrganization,treatmentOrganizationID,treatmentInEffect",
  0,
  "Exact comparison",
  () => formats(3)
);
add(
  "fmt-05",
  "SHA-256",
  "NIST",
  "one-block message abc",
  "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
  0,
  "Exact comparison",
  () => formats(4)
);
add(
  "cam-01",
  "Observations in the trimmed example package",
  "CDP",
  "observations.csv",
  495,
  0,
  "Exact comparison",
  () => formats(5)
);
add(
  "cam-02",
  "All 12 polecat observations are tied to one deployment",
  "CDP",
  "observations.csv",
  1,
  0,
  "Exact comparison",
  () => formats(6)
);
add(
  "cam-03",
  "With the polecat blurred, the deployment gives it away in all 12",
  "CDP",
  "observations.csv, blurred for this test",
  12,
  0,
  "Exact comparison",
  () => formats(7)
);
add(
  "cam-04",
  "After plan 4 the package holds none, and the note counts 12",
  "CDP",
  "observations.csv, blurred for this test",
  "0 / 12",
  0,
  "Exact comparison",
  () => formats(8)
);
groups.push({
  id: "com",
  title: "Common species, places removed",
  about: "Common species, places removed",
  checks: []
});
add(
  "com-01",
  "middle of the square",
  "REPO",
  "holdout.py, n = 6,519",
  8217.7,
  0.05,
  "Reference rounded to the last printed digit",
  () => common(0, 6519)
);
add(
  "com-02",
  "nearest in time, same person, same day",
  "REPO",
  "holdout.py, n = 5,594",
  40.3,
  0.05,
  "Reference rounded to the last printed digit",
  () => common(1, 5594)
);
add(
  "com-03",
  "same person, same day",
  "REPO",
  "holdout.py, n = 5,594",
  199.6,
  0.05,
  "Reference rounded to the last printed digit",
  () => common(2, 5594)
);
add(
  "com-04",
  "same day, person withheld",
  "REPO",
  "holdout.py, n = 5,624",
  202.6,
  0.05,
  "Reference rounded to the last printed digit",
  () => common(3, 5624)
);
add(
  "com-05",
  "same person, same 30 days",
  "REPO",
  "holdout.py, n = 6,250",
  424.1,
  0.05,
  "Reference rounded to the last printed digit",
  () => common(4, 6250)
);
add(
  "com-06",
  "same 30 days, person withheld",
  "REPO",
  "holdout.py, n = 6,316",
  497.6,
  0.05,
  "Reference rounded to the last printed digit",
  () => common(5, 6316)
);
add(
  "com-07",
  "no link at all, middle of the open rows",
  "REPO",
  "holdout.py, n = 6,513",
  859.1,
  0.05,
  "Reference rounded to the last printed digit",
  () => common(6, 6513)
);
add(
  "com-08",
  "share of com-02 under 100 m",
  "REPO",
  "holdout.py, n = 5,594",
  0.6446,
  5e-5,
  "Reference rounded to the last printed digit",
  () => common(7, 5594)
);
groups.push({
  id: "day",
  title: "Small surveys and everyday spreadsheets",
  about: "A handful of open rows, and dates and positions as people type them",
  checks: []
});
add(
  "day-01",
  "Hidden rows sharing a site or event with one, two or three open rows, reported under that column",
  "REPO",
  "Invented surveys, src/proof/everyday.ts, 7 columns",
  shared.length * 3 * 2,
  0,
  "Exact comparison",
  () => sweep(false)
);
add(
  "day-02",
  "The same surveys with no link left after Cut the links",
  "REPO",
  "Invented surveys, src/proof/everyday.ts, 7 columns",
  shared.length * 3 * 2,
  0,
  "Exact comparison",
  () => sweep(true)
);
add(
  "day-03",
  "Ways of writing one date and time that lead to the same finding",
  "REPO",
  "Invented surveys, src/proof/everyday.ts, demo survey",
  spellings.length,
  0,
  "Exact comparison",
  dates2
);
add(
  "day-04",
  "Dates nobody could read are reported and stop the all-clear",
  "REPO",
  "Invented surveys, src/proof/everyday.ts, demo survey",
  "inconclusive, dates listed",
  0,
  "Exact comparison",
  undated
);
add(
  "day-05",
  "Exact positions under other headings, side by side and apart, found and removed",
  "REPO",
  "Invented surveys, src/proof/everyday.ts",
  headings2.length * 2,
  0,
  "Exact comparison",
  columns
);
add(
  "day-06",
  "Coordinates as people write them in a note",
  "REPO",
  "Invented surveys, src/proof/everyday.ts",
  phrases.length,
  0,
  "Exact comparison",
  text
);
add(
  "day-07",
  "Different places rounded once to one grid, mistaken for repeated blurs",
  "REPO",
  "Invented surveys, src/proof/everyday.ts",
  0,
  0,
  "Exact comparison",
  roundedOnce
);
add(
  "day-08",
  "Uncertainty written as NA, 30 m, 15.5 km, \xB120 and 1.234.567, in metres",
  "REPO",
  "Invented surveys, src/proof/everyday.ts",
  "0, 30, 15500, 20, 1234567",
  0,
  "Exact comparison",
  uncertainties
);
add(
  "day-09",
  "A repair names every row that the copy published earlier still gives away, whatever the plot column is called",
  "REPO",
  "Invented surveys, src/proof/everyday.ts, 17 headings, 4 repairs, 3 kinds of older copy",
  plots.length * every.length * 3,
  0,
  "Exact comparison",
  () => republished({}) + republished({ open: false }) + republished({ ids: "OLD" })
);
add(
  "day-10",
  "A copy that was repaired before it was published raises no false alarm",
  "REPO",
  "Invented surveys, src/proof/everyday.ts, 17 headings",
  plots.length,
  0,
  "Exact comparison",
  withheld
);
groups.push({ id: "own", title: "The tool against itself", about: "The tool against itself", checks: [] });
add(
  "own-01",
  "Files with nothing planted raise no link finding",
  "REPO",
  "Seeds 101 and 202 or demo",
  0,
  0,
  "Exact comparison",
  () => own(0)
);
add(
  "own-02",
  "A planted station number is found by some detector in every hidden row",
  "REPO",
  "Seeds 101 and 202",
  "all",
  0,
  "Exact comparison",
  () => own(1)
);
add(
  "own-03",
  "After plan 1 the tool finds no link in its own output",
  "REPO",
  "Seeds 101 and 202 or demo",
  0,
  0,
  "Exact comparison",
  () => own(2)
);
add(
  "own-04",
  "The same input and salt give the same bytes",
  "REPO",
  "Seeds 101 and 202",
  true,
  0,
  "Exact comparison",
  () => own(3)
);
add(
  "own-05",
  "The demo with everything on",
  "REPO",
  "Seeds 101 and 202 or demo",
  "30 / 90",
  0,
  "Exact comparison",
  () => own(4)
);
add(
  "own-06",
  "The demo after the repair",
  "REPO",
  "Seeds 101 and 202 or demo",
  "no-leak-found",
  0,
  "Exact comparison",
  () => own(5)
);
add(
  "own-07",
  "No coordinate pair detected in the demo summary or its reports without an original",
  "REPO",
  "Seeds 101 and 202 or demo",
  0,
  0,
  "Exact comparison",
  () => own(6)
);

// src/proof/exchange.ts
var asNumber = (v) => typeof v === "string" && /^-?(0|[1-9]\d*)(\.\d+)?$/.test(v) && String(Number(v)) === v ? Number(v) : v;
var groups2 = groups.map((g) => ({
  ...g,
  checks: g.checks.map((c) => ({
    ...c,
    expected: asNumber(c.expected),
    run: async () => asNumber(await c.run())
  }))
}));
export {
  groups2 as groups
};
