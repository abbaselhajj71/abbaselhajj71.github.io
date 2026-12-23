"use strict";

// Profil commun à toutes les pages. Une chaîne vide masque le lien correspondant.
const profile = {
  bio: "PhD candidate in applied mathematics at Université de Lille, IFPEN and Inria.",
  place: "IFPEN, Rueil-Malmaison, France",
  email: "abbaselhajj71@gmail.com",
  linkedin: "https://www.linkedin.com/in/abbas-el-hajj-5748741bb/",
  github: "https://github.com/abbaselhajj71",
  ifpen: "https://theses.ifpen.fr/en/phd-student/abbas-el-hajj",
  scholar: "",
  orcid: ""
};

(() => {
  const icons = {
    pin: '<path d="M12 0C7 0 3 4 3 9c0 3 3.2 7.5 9 15 5.8-7.5 9-12 9-15 0-5-4-9-9-9z"/>',
    email: '<path d="M2 3h20a2 2 0 0 1 2 2v1l-12 9L0 6V5a2 2 0 0 1 2-2zM0 8l12 9 12-9v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z"/>',
    linkedin: '<rect x="1.5" y="1.5" width="21" height="21" rx="1.7"/><g fill="white"><circle cx="6.4" cy="6.3" r="1.8"/><path d="M4.8 9.2H8V19H4.8zM10 9.2h3v1.4c1.4-2.6 6.7-2.7 6.7 2.3V19h-3.1v-5.3c0-3.2-3.5-2.9-3.5 0V19H10z"/></g>',
    github: '<path d="M12 .6A11.55 11.55 0 0 0 8.36 23.1c.57.1.78-.25.78-.55v-2.1c-3.23.7-3.9-1.42-3.9-1.42-.52-1.35-1.29-1.7-1.29-1.7-1.05-.73.08-.72.08-.72 1.16.08 1.76 1.18 1.76 1.18 1.03 1.77 2.7 1.26 3.37.96.1-.76.4-1.27.74-1.56-2.56-.3-5.25-1.29-5.25-5.72 0-1.26.46-2.3 1.18-3.1-.12-.29-.51-1.47.12-3.05 0 0 .98-.31 3.16 1.18a11 11 0 0 1 5.78 0c2.18-1.5 3.16-1.18 3.16-1.18.63 1.58.24 2.76.12 3.05.73.8 1.18 1.84 1.18 3.1 0 4.44-2.7 5.42-5.27 5.7.42.37.78 1.07.78 2.15v3.23c0 .31.2.65.78.55A11.55 11.55 0 0 0 12 .6z"/>',
    academic: '<path d="M0 8 12 3l12 5-12 5zM5 12l7 3 7-3v5c-3 3-11 3-14 0zM1 10h1.7v6H1zM.2 19l1.5-4.3L3.4 19z"/>'
  };

  function emblem(icon) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.classList.add(icon);
    svg.innerHTML = icons[icon];
    return svg;
  }

  function setupProfile() {
    document.getElementById("bio").textContent = profile.bio;
    const personal = document.querySelector("a.address[data-personal]");
    const email = personal ? personal.textContent.trim() : profile.email;
    document.querySelectorAll("a.address:not([data-personal])").forEach(a => {
      a.textContent = profile.email;
      a.href = "mailto:" + profile.email;
    });
    const list = document.getElementById("profiles");
    list.replaceChildren();
    function entry(icon, name, url) {
      if (!name || (icon !== "pin" && !url)) return;
      const item = document.createElement("li");
      const element = document.createElement(url ? "a" : "span");
      if (url) element.href = url;
      else element.className = "location";
      element.append(emblem(icon), name);
      item.append(element);
      list.append(item);
    }
    entry("pin", profile.place);
    entry("email", "Email", email && "mailto:" + email);
    entry("linkedin", "LinkedIn", profile.linkedin);
    if (profile.linkedin) document.querySelectorAll(".profile-linkedin").forEach(a => { a.href = profile.linkedin; });
    entry("github", "GitHub", profile.github);
    entry("academic", "IFPEN profile", profile.ifpen);
    entry("academic", "Google Scholar", profile.scholar);
    entry("academic", "ORCID", profile.orcid);
  }

  function setupMenus() {
    document.documentElement.classList.add("js");
    const toggles = [...document.querySelectorAll("button[aria-controls]")];
    function close() { toggles.forEach(t => t.setAttribute("aria-expanded", "false")); }
    toggles.forEach(button => {
      button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") === "true";
        close();
        if (!open) button.setAttribute("aria-expanded", "true");
      });
      button.nextElementSibling.addEventListener("click", close);
    });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      const active = toggles.find(t => t.getAttribute("aria-expanded") === "true");
      if (active) { close(); active.focus(); }
    });
    ["click","focusin"].forEach(name => document.addEventListener(name, e => {
      toggles.forEach(t => {
        if (!t.contains(e.target) && !t.nextElementSibling.contains(e.target))
          t.setAttribute("aria-expanded","false");
      });
    }));
    // This class is used only for the small-screen menu.
    const compact = window.matchMedia("(max-width: 44.999em)");
    function adapt() {
      document.getElementById("sections").classList.toggle("dropdown", compact.matches);
      close();
    }
    if (compact.addEventListener) compact.addEventListener("change", adapt);
    adapt();
    window.addEventListener("pageshow", close);
  }

  function setupFigures() {
    if (!window.HTMLDialogElement || !document.querySelector("a[data-zoom]")) return;
    const viewer = document.createElement("dialog");
    viewer.setAttribute("aria-labelledby","figure-heading");
    viewer.setAttribute("aria-describedby","figure-description");
    viewer.innerHTML = '<form method="dialog"><strong id="figure-heading"></strong>' +
      '<button type="submit" autofocus>Close</button></form><img alt=""><p id="figure-description"></p>';
    document.body.append(viewer);
    document.querySelectorAll("a[data-zoom]").forEach(a => {
      a.setAttribute("aria-haspopup","dialog");
      a.setAttribute("aria-label","Enlarge figure of " + a.dataset.zoom.toLowerCase());
      a.addEventListener("click", e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const image = viewer.querySelector("img");
        image.src = a.querySelector("img").src;
        image.alt = a.querySelector("img").alt;
        viewer.querySelector("strong").textContent = a.dataset.zoom;
        viewer.querySelector("p").textContent = a.dataset.description;
        viewer.showModal();
      });
    });
    viewer.addEventListener("click", e => {
      if (e.target === viewer) viewer.close();
    });
  }

  setupProfile();
  setupMenus();
  setupFigures();
  document.querySelector(".year").textContent = Math.max(2026, new Date().getFullYear());
})();

// For y' = -lambda * y, x = h * lambda. Each method multiplies y by R(-x).
(() => {
  const box = document.getElementById("demo");
  if (!box) return;
  const methods = {
    rk3: {label: "RK3", factor: x => 1 - x + x*x/2 - x*x*x/6},
    magnus: {label: "Magnus3", factor: x => Math.exp(-x)},
    ros: {label: "ROS3P", factor: x => {
      // Transformed three-stage ROS3P coefficients, with h = 1 and J = -x.
      const den = 1 / 0.7886751345948129 + x;
      const k1 = -x / den;
      const stage = -x * (1 + 1.267949192431123 * k1);
      const k2 = (stage - 1.607695154586736 * k1) / den;
      const k3 = (stage - 3.464101615137755 * k1 - 1.732050807568877 * k2) / den;
      return 1 + 2*k1 + 0.5773502691896258*k2 + 0.4226497308103742*k3;
    }},
    fe: {label: "Forward Euler", factor: x => 1 - x},
    be: {label: "Backward Euler", factor: x => 1 / (1 + x)},
    radau: {label: "Radau IIA", factor: x => (1 - x/3) / (1 + 2*x/3 + x*x/6)}
  };
  const chooser = document.getElementById("method");
  const slider = document.getElementById("step");
  const plot = document.getElementById("decay");
  const axes = document.getElementById("axes");
  const curves = document.getElementById("curves");
  const result = document.getElementById("result");
  const N = 8;
  function add(parent, tag, attributes, text) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attributes).forEach(([k, v]) => node.setAttribute(k, v));
    if (text !== undefined) node.textContent = text;
    parent.append(node);
    return node;
  }
  function roundLimit(maximum) {
    const unit = 10 ** Math.floor(Math.log10(maximum));
    return [1,1.5,2,2.5,3,4,5,6,8,10].find(v => unit*v >= maximum) * unit;
  }
  function format(v, digits) {
    return String(Number(v.toFixed(digits))).replace("-", "−");
  }
  function classify(r) {
    if (Math.abs(r) > 1) return "Unstable. The values alternate in sign and grow in magnitude.";
    if (r === -1) return "Bounded, with no decay. The values alternate between 1 and −1.";
    if (r < 0) return "Stable. The values alternate in sign while their magnitude decreases.";
    if (r === 0) return "Stable. The first step reaches zero and all later values stay there.";
    return "Stable. The values stay positive and decrease at every step.";
  }
  function render() {
    const width = plot.clientWidth;
    const height = plot.clientHeight;
    if (!width || !height) return;
    const x = Number(slider.value);
    const {factor, label} = methods[chooser.value];
    const r = factor(x);
    const values = Array.from({length: N + 1}, (_, n) => r ** n);
    const exact = n => Math.exp(-x*n);
    const upper = roundLimit(Math.max(1, ...values.map(Math.abs)));
    const lower = r < 0 ? -upper : 0;
    const left = 54, right = width - 18, top = 36, bottom = height - 46;
    const X = n => left + n * (right - left) / N;
    const Y = y => bottom - (y - lower) * (bottom - top) / (upper - lower);
    document.getElementById("scheme-label").textContent = label;
    document.getElementById("step-value").value = x.toFixed(2);
    plot.setAttribute("viewBox", [0,0,width,height].join(" "));
    axes.replaceChildren();
    curves.replaceChildren();
    for (let i=0; i<=4; i++) {
      const t = lower + (upper - lower) * i / 4;
      add(axes, "line", {x1:left, x2:right, y1:Y(t), y2:Y(t), class:t === 0 ? "zero" : ""});
      add(axes, "text", {x:left-9, y:Y(t)+4, "text-anchor":"end"}, format(t,3));
    }
    for (let n=0; n<=N; n++) {
      add(axes, "text", {x:X(n), y:bottom+22, "text-anchor":"middle"}, n);
    }
    add(axes, "text", {x:left, y:19}, "Concentration y");
    add(axes, "text", {x:(left+right)/2, y:height-3, "text-anchor":"middle"}, "Step number n");
    const curve = [];
    for (let i=0; i<=192; i++) {
      const n = i*N/192;
      curve.push([X(n), Y(exact(n))].join(" "));
    }
    add(curves, "path", {d:"M" + curve.join("L")});
    const line = values.map((y,n) => [X(n), Y(y)].join(" "));
    add(curves, "path", {d:"M" + line.join("L"), class:"steps"});
    values.forEach((v,n) => {
      const point = add(curves, "circle", {cx:X(n), cy:Y(v), r:4.7});
      add(point, "title", {}, "Step " + n + " · " + label + " " + v.toPrecision(4) +
        " · Exact " + exact(n).toPrecision(4));
    });
    const lead = document.createElement("strong");
    lead.textContent = "R(−hλ) " + (Math.abs(r - Number(r.toFixed(4))) < 1e-12 ? "= " : "≈ ") + format(r,4);
    result.replaceChildren(lead, " · " + classify(r));
    document.getElementById("graph-description").textContent =
      "The exact solution decreases from 1 to " + exact(N).toPrecision(3) +
      ". " + label + " ends at " + values[N].toPrecision(3) + ". " + classify(r);
  }
  box.hidden = false;
  chooser.addEventListener("change", render);
  slider.addEventListener("input", render);
  window.addEventListener("pageshow", render);
  window.addEventListener("resize", render);
  if ("ResizeObserver" in window) new ResizeObserver(render).observe(plot);
  render();
})();

// Hypothetical cumulative CPU time for a single local solve per cell.
(() => {
  const selector = document.getElementById("saving");
  if (!selector) return;
  const results = document.querySelectorAll("[data-cell-count]");
  const decimal = new Intl.NumberFormat("en-US", {maximumFractionDigits: 1});
  function refreshEstimate() {
    const dt = Number(selector.value);
    for (const result of results) {
      const t = dt * Number(result.dataset.cellCount);
      const duration = t < 60 ? decimal.format(t) + " CPU-seconds"
        : t < 3600 ? decimal.format(t / 60) + " CPU-minutes"
        : decimal.format(t / 3600) + " CPU-hours";
      result.textContent = t >= 86400 ? duration + " (" + decimal.format(t / 86400) + " days)" : duration;
    }
  }
  selector.addEventListener("change", refreshEstimate);
  selector.hidden = false;
  document.getElementById("saving-static").hidden = true;
  refreshEstimate();
})();
