(function () {
  "use strict";

  const EN = document.documentElement.lang === "en";
  const $ = (id) => document.getElementById(id);

  const SECTIONS = [
    { s: 16,   r20Cu: 1.150,  r20Al: 1.910,  kc: 1.00, iAdmCu: 120,  iAdmAl: 95 },
    { s: 25,   r20Cu: 0.727,  r20Al: 1.200,  kc: 1.00, iAdmCu: 155,  iAdmAl: 120 },
    { s: 35,   r20Cu: 0.524,  r20Al: 0.868,  kc: 1.00, iAdmCu: 185,  iAdmAl: 145 },
    { s: 50,   r20Cu: 0.387,  r20Al: 0.641,  kc: 1.00, iAdmCu: 220,  iAdmAl: 175 },
    { s: 70,   r20Cu: 0.268,  r20Al: 0.443,  kc: 1.00, iAdmCu: 270,  iAdmAl: 210 },
    { s: 95,   r20Cu: 0.193,  r20Al: 0.320,  kc: 1.01, iAdmCu: 320,  iAdmAl: 250 },
    { s: 120,  r20Cu: 0.153,  r20Al: 0.253,  kc: 1.01, iAdmCu: 365,  iAdmAl: 285 },
    { s: 150,  r20Cu: 0.124,  r20Al: 0.206,  kc: 1.01, iAdmCu: 410,  iAdmAl: 320 },
    { s: 185,  r20Cu: 0.0991, r20Al: 0.164,  kc: 1.02, iAdmCu: 455,  iAdmAl: 355 },
    { s: 240,  r20Cu: 0.0754, r20Al: 0.125,  kc: 1.02, iAdmCu: 515,  iAdmAl: 400 },
    { s: 300,  r20Cu: 0.0601, r20Al: 0.100,  kc: 1.02, iAdmCu: 575,  iAdmAl: 450 },
    { s: 400,  r20Cu: 0.0470, r20Al: 0.0778, kc: 1.02, iAdmCu: 660,  iAdmAl: 520 },
    { s: 500,  r20Cu: 0.0366, r20Al: 0.0605, kc: 1.03, iAdmCu: 740,  iAdmAl: 585 },
    { s: 630,  r20Cu: 0.0283, r20Al: 0.0469, kc: 1.03, iAdmCu: 825,  iAdmAl: 655 },
    { s: 800,  r20Cu: 0.0221, r20Al: 0.0367, kc: 1.05, iAdmCu: 910,  iAdmAl: 730 },
    { s: 1000, r20Cu: 0.0176, r20Al: 0.0291, kc: 1.05, iAdmCu: 995,  iAdmAl: 805 },
    { s: 1200, r20Cu: 0.0151, r20Al: 0.0247, kc: 1.07, iAdmCu: 1070, iAdmAl: 870 }
  ];

  const MAT = {
    Cobre: { rho20: 0.0178, alpha: 0.00393 },
    Aluminio: { rho20: 0.0286, alpha: 0.00403 }
  };

  const number = (id, fallback) => {
    const el = $(id);
    if (!el) return fallback;
    const v = parseFloat(String(el.value).replace(",", "."));
    return Number.isFinite(v) ? v : fallback;
  };

  const text = (id, fallback) => {
    const el = $(id);
    return el ? String(el.value) : fallback;
  };

  const fmt = (value, digits = 2) => {
    if (value === null || value === undefined || !Number.isFinite(value)) return "—";
    const locale = EN ? "en-US" : "es-ES";
    return new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(value);
  };

  const fmtPct = (value) => (Number.isFinite(value) ? fmt(value, 3) + " %" : "—");

  function LmaxFrom(S, R, I, U, cosPhi, X, sinPhi, b, dUmaxV) {
    if (S === null || R === null || !Number.isFinite(I) || I <= 0) return null;
    const z = R * cosPhi + X * sinPhi;
    if (z <= 0) return null;
    return dUmaxV / (b * I * z);
  }

  function calculate() {
    const system = text("system", "Trifásico");
    const material = text("material", "Aluminio");
    const ampacity = text("ampacity", "Sí");
    const mode = text("mode", "Automática");

    const U = number("voltage", 66);
    const P = number("power", 45);
    const cosPhi = number("cosphi", 0.95);
    const eta = number("eta", 0.98);
    const L = number("length", 14);
    const f = number("frequency", 50);
    const T = number("temp", 90);
    const kCA = number("kca", 1.03);
    const dUmaxPct = number("dmax", 3.0);
    const X = number("xref", 0.115);
    const kcorr = number("kcorr", 0.92);
    const manualS = number("manualS", 400);

    const outputs = {
      I: null, ksis: null, b: null, sin: null, dUmaxV: null, rho: null,
      Rmax: null, Scalc: null, Ssel: null, Rsel: null, dUV: null, dUp: null,
      Iadm: null, Lmax: null, marginU: null, marginI: null, ok: false,
      reason: "", manual: mode === "Manual"
    };

    const valid = [U, P, cosPhi, eta, L, f, T, kCA, dUmaxPct, X, kcorr].every(Number.isFinite) &&
      U > 0 && P > 0 && cosPhi > 0 && cosPhi <= 1 && eta > 0 && eta <= 1 &&
      L > 0 && dUmaxPct > 0 && kcorr > 0 && f >= 0;
    if (!valid) {
      outputs.reason = EN ? "Check the input values." : "Revisa los valores de entrada.";
      return outputs;
    }

    const ksis = system === "Trifásico" ? Math.sqrt(3) : 1;
    const b = system === "Trifásico" ? Math.sqrt(3) : 2;
    const sinPhi = f === 0 ? 0 : Math.sqrt(Math.max(0, 1 - cosPhi * cosPhi));
    const I = (P * 1000) / (ksis * U * cosPhi * eta);
    const dUmaxV = (dUmaxPct / 100) * U * 1000;
    const mat = MAT[material] || MAT.Aluminio;
    const rho = mat.rho20 * (1 + mat.alpha * (T - 20)) * kCA;
    const denom = b * I * L;
    const Rmax = denom > 0 ? (dUmaxV / denom - X * sinPhi) / cosPhi : null;
    const Scalc = Rmax !== null && Rmax > 0 ? (1000 * rho) / Rmax : null;

    let Ssel = null;
    let Rsel = null;
    let dUV = null;
    let dUp = null;
    let Iadm = null;

    if (outputs.manual) {
      Ssel = manualS;
    } else {
      for (const sec of SECTIONS) {
        const r20 = material === "Cobre" ? sec.r20Cu : sec.r20Al;
        const iAdmBase = material === "Cobre" ? sec.iAdmCu : sec.iAdmAl;
        const r = r20 * (1 + mat.alpha * (T - 20)) * sec.kc;
        const du = b * I * L * (r * cosPhi + X * sinPhi);
        const dup = du / (10 * U);
        const iadm = iAdmBase * kcorr;
        if (dup <= dUmaxPct && (ampacity !== "Sí" || iadm >= I)) {
          Ssel = sec.s;
          Rsel = r;
          dUV = du;
          dUp = dup;
          Iadm = iadm;
          break;
        }
      }
    }

    if (Ssel !== null) {
      const sec = SECTIONS.find((x) => x.s === Ssel);
      if (sec) {
        const r20 = material === "Cobre" ? sec.r20Cu : sec.r20Al;
        const iAdmBase = material === "Cobre" ? sec.iAdmCu : sec.iAdmAl;
        Rsel = r20 * (1 + mat.alpha * (T - 20)) * sec.kc;
        dUV = b * I * L * (Rsel * cosPhi + X * sinPhi);
        dUp = dUV / (10 * U);
        Iadm = iAdmBase * kcorr;
      }
    }

    const Lmax = Ssel !== null ? LmaxFrom(Ssel, Rsel, I, U, cosPhi, X, sinPhi, b, dUmaxV) : null;
    const marginU = dUp !== null ? dUmaxPct - dUp : null;
    const marginI = Iadm !== null ? Iadm - I : null;

    const dropOk = dUp !== null && dUp <= dUmaxPct;
    const ampOk = ampacity !== "Sí" || (Iadm !== null && Iadm >= I);
    const distOk = Lmax !== null && L <= Lmax;
    outputs.ok = dropOk && ampOk && distOk;

    if (Ssel === null) {
      outputs.reason = EN ? "No standard section meets both criteria." : "Ninguna sección estándar cumple ambos criterios.";
    } else if (!dropOk) {
      outputs.reason = EN ? "Voltage drop exceeds the limit." : "La caída de tensión supera el límite.";
    } else if (!ampOk) {
      outputs.reason = EN ? "Ampacity is below the nominal current." : "La intensidad admisible es inferior a la corriente nominal.";
    } else if (!distOk) {
      outputs.reason = EN ? "The route is longer than the maximum admissible distance." : "El recorrido es mayor que la distancia máxima admisible.";
    }

    outputs.I = I;
    outputs.ksis = ksis;
    outputs.b = b;
    outputs.sin = sinPhi;
    outputs.dUmaxV = dUmaxV;
    outputs.rho = rho;
    outputs.Rmax = Rmax;
    outputs.Scalc = Scalc;
    outputs.Ssel = Ssel;
    outputs.Rsel = Rsel;
    outputs.dUV = dUV;
    outputs.dUp = dUp;
    outputs.Iadm = Iadm;
    outputs.Lmax = Lmax;
    outputs.marginU = marginU;
    outputs.marginI = marginI;
    return outputs;
  }

  function render(o) {
    const set = (id, value) => { const el = $(id); if (el) el.textContent = value; };

    set("out-I", fmt(o.I, 2));
    set("out-ksis", fmt(o.ksis, 3));
    set("out-b", fmt(o.b, 3));
    set("out-sin", fmt(o.sin, 4));
    set("out-dumax", fmt(o.dUmaxV, 1));
    set("out-rho", fmt(o.rho, 6));
    set("out-rmax", fmt(o.Rmax, 6));
    set("out-scalc", fmt(o.Scalc, 2));
    set("out-sel", o.Ssel === null ? "—" : fmt(o.Ssel, 0) + " mm²");
    set("out-rsel", fmt(o.Rsel, 6));
    set("out-duv", fmt(o.dUV, 1));
    set("out-dup", fmtPct(o.dUp));
    set("out-iadm", fmt(o.Iadm, 1));
    set("out-lmax", fmt(o.Lmax, 2));
    set("out-margin-u", fmt(o.marginU, 3));
    set("out-margin-i", fmt(o.marginI, 2));

    const verdict = $("out-verdict");
    const verdictCard = $("verdict-card");
    if (verdict) {
      verdict.textContent = o.ok ? (EN ? "COMPLIES" : "CUMPLE") : (EN ? "DOES NOT COMPLY" : "NO CUMPLE");
    }
    if (verdictCard) {
      verdictCard.className = "result wide " + (o.ok ? "good" : "bad");
    }

    const comment = $("out-comment");
    if (comment) {
      comment.textContent = o.reason || (EN ? "The selected section meets drop, ampacity and distance." : "La sección seleccionada cumple caída, ampacidad y distancia.");
      comment.className = "v" + (o.ok ? "" : " bad-text");
    }

    const selCard = $("sel-card");
    if (selCard) selCard.classList.toggle("bad", o.Ssel === null);
  }

  function syncMode() {
    const mode = text("mode", "Automática");
    const manual = $("manualS");
    if (manual) manual.disabled = mode !== "Manual";
  }

  function init() {
    const form = $("calc-form");
    if (!form) return;
    form.addEventListener("input", () => render(calculate()));
    form.addEventListener("change", () => { syncMode(); render(calculate()); });
    const reset = $("reset-calc");
    if (reset) reset.addEventListener("click", () => {
      form.system.value = "Trifásico";
      form.voltage.value = "66";
      form.power.value = "45";
      form.cosphi.value = "0.95";
      form.eta.value = "0.98";
      form.length.value = "14";
      form.material.value = "Aluminio";
      form.frequency.value = "50";
      form.temp.value = "90";
      form.kca.value = "1.03";
      form.dmax.value = "3.0";
      form.xref.value = "0.115";
      form.ampacity.value = "Sí";
      form.kcorr.value = "0.92";
      form.mode.value = "Automática";
      form.manualS.value = "400";
      syncMode();
      render(calculate());
    });
    syncMode();
    render(calculate());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
