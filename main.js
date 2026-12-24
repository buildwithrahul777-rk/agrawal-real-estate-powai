/* ═══════════════════════════════════════════════════════════════════
   Agrawal Real Estate & Finance — 3D Scroll-Film Engine & Collection
   Smooth rAF lerp + 3D perspective camera rig + interactive 3D tilt cards
   ═══════════════════════════════════════════════════════════════════ */

(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const WA_NUM = "919321616527";

  /* ── Exact 10 Verified Listings (from Nikhil ji's poster) ───────── */
  const FLATS = [
    {
      name: "Runwal Forest",
      area: "Kanjurmarg",
      bhk: "2 BHK",
      furn: "Semi-Furnished",
      rent: "₹65K",
      val: 65,
      img: "assets/interior.jpg",
      hub: "Direct access to Kanjurmarg–Vikhroli Corridor & Powai",
      desc: "Bright, well-planned 2 BHK semi-furnished residence in Runwal Forest — ideal for corporate professionals commuting to Vikhroli, Powai, or LBS Marg."
    },
    {
      name: "Runwal Bliss",
      area: "Kanjurmarg",
      bhk: "2 BHK",
      furn: "Fully Furnished",
      rent: "₹85K",
      val: 85,
      img: "assets/bedroom.jpg",
      hub: "Near Kanjurmarg Station & Vikhroli Business Hub",
      desc: "Move-in ready fully furnished 2 BHK inside a gated landmark complex with resort-style amenities and serene skyline views."
    },
    {
      name: "Kalpataru Crest",
      area: "Bhandup",
      bhk: "3 BHK",
      furn: "Fully Furnished",
      rent: "₹85K",
      val: 85,
      img: "assets/kitchen.jpg",
      hub: "Quick link to LBS Marg, Powai & JVLR",
      desc: "Spacious fully furnished 3 BHK family & executive home in Kalpataru Crest — refined interiors, premium tower amenities, and effortless connectivity."
    },
    {
      name: "Powai Suncity",
      area: "Powai",
      bhk: "3 BHK",
      furn: "Semi-Furnished",
      rent: "₹90K",
      val: 90,
      img: "assets/hero.jpg",
      hub: "Minutes from Hiranandani Business Park",
      desc: "Generous 3 BHK semi-furnished layout in established Powai Suncity, well-suited for senior executives and growing families."
    },
    {
      name: "Powai – Near Shipping Corp.",
      area: "Powai",
      bhk: "Corporate Unit",
      furn: "Semi-Furnished",
      rent: "₹95K",
      val: 95,
      img: "assets/lobby.jpg",
      hub: "Opposite Shipping Corp. · Powai IT & Corporate Belt",
      desc: "Prime semi-furnished executive apartment positioned right near Mumbai's corporate epicenter, saving hours of daily commute."
    },
    {
      name: "Powai Hiranandani",
      area: "Powai",
      bhk: "2 BHK",
      furn: "Fully Furnished",
      rent: "₹1.30L",
      val: 130,
      img: "assets/pool.jpg",
      hub: "Walkable to Hiranandani Gardens & Business Park",
      desc: "Signature fully furnished 2 BHK inside Powai's most prestigious address — favored by expats, CXOs, and senior MNC leadership."
    },
    {
      name: "Powai Chandivali (3 BHK)",
      area: "Powai",
      bhk: "3 BHK",
      furn: "Fully Furnished",
      rent: "₹1.50L",
      val: 150,
      img: "assets/interior.jpg",
      hub: "Easy reach to Andheri East, SEEPZ & Airport",
      desc: "Flagship fully furnished 3 BHK executive residence in Powai Chandivali — expansive living salon, luxury finishes, and company-lease ready."
    },
    {
      name: "Powai Kanakia",
      area: "Powai",
      bhk: "2 BHK",
      furn: "Fully Furnished",
      rent: "₹1.10L",
      val: 110,
      img: "assets/kitchen.jpg",
      hub: "Powai Corporate & IT Hub · Lake District",
      desc: "Contemporary fully furnished 2 BHK in Kanakia's upscale gated development — turnkey corporate living with top-tier security and amenities."
    },
    {
      name: "Powai Chandivali (2 BHK)",
      area: "Powai",
      bhk: "2 BHK",
      furn: "Semi-Furnished",
      rent: "₹75K",
      val: 75,
      img: "assets/bedroom.jpg",
      hub: "Direct link to Saki Naka, SEEPZ & MIDC",
      desc: "Smart semi-furnished 2 BHK offering premium Powai-Chandivali convenience at an attractive executive monthly budget."
    },
    {
      name: "Shraddha Vardhaan",
      area: "Bhandup",
      bhk: "2 BHK",
      furn: "Semi-Furnished",
      rent: "₹45K",
      val: 45,
      img: "assets/lobby.jpg",
      hub: "Connected to Kanjurmarg, Nahur & Powai",
      desc: "Value-driven 2 BHK semi-furnished corporate home in Bhandup — clean residential tower with smooth connectivity across the eastern suburbs."
    }
  ];

  /* ── Preloader ──────────────────────────────────────────────────── */
  const loader = document.getElementById("loader");
  const loadbar = document.getElementById("loadbar");
  const layerImgs = [...document.querySelectorAll(".film-layer img")];
  let loaded = 0;
  const finishLoad = () => {
    if (loadbar) loadbar.style.width = "100%";
    loader?.classList.add("done");
  };
  layerImgs.forEach((img) => {
    const done = () => {
      loaded++;
      if (loadbar) loadbar.style.width = `${Math.round((loaded / layerImgs.length) * 100)}%`;
      if (loaded >= 2) setTimeout(finishLoad, 160);
    };
    if (img.complete) done();
    else {
      img.addEventListener("load", done, { once: true });
      img.addEventListener("error", done, { once: true });
    }
  });
  setTimeout(finishLoad, 1800);

  /* ── 3D Perspective Scroll Film Engine ──────────────────────────── */
  const track = document.getElementById("track");
  const layers = [...document.querySelectorAll(".film-layer")];
  const captions = [...document.querySelectorAll(".caption")];
  const nav = document.getElementById("brandnav");
  const cue = document.getElementById("scroll-cue");
  const exitFade = document.querySelector(".film-exit-fade");
  const rail = document.getElementById("filmRail");
  const railFill = document.getElementById("railFill");
  const railNum = document.getElementById("railNum");
  const railDots = [...document.querySelectorAll(".rail-dots li")];
  const mobileBar = document.getElementById("mobileBar");
  const mobileDock = document.getElementById("mobileDock");

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / Math.max(0.0001, e1 - e0));
    return t * t * (3 - 2 * t);
  };
  const filmProgress = () => {
    const max = (track?.offsetHeight || 0) - window.innerHeight;
    return max > 0 ? clamp(window.scrollY / max) : 1;
  };
  const capBase = (el) => {
    if (el.classList.contains("cap-center")) return "translate(-50%, -50%)";
    if (el.classList.contains("cap-bottom")) return "translateX(-50%)";
    return "translateY(-50%)";
  };

  function render(p) {
    // 3D depth camera per chapter
    layers.forEach((layer, idx) => {
      const s = +layer.dataset.start;
      const e = +layer.dataset.end;
      const fadeIn = idx === 0 ? 1 : smoothstep(s, s + 0.08, p);
      const fadeOut = idx === layers.length - 1 ? 1 : 1 - smoothstep(e - 0.08, e, p);
      const op = clamp(fadeIn * fadeOut);
      layer.style.opacity = op.toFixed(4);
      layer.style.zIndex = op > 0.01 ? String(idx + 1) : "0";

      const img = layer.querySelector("img");
      if (img && !reduced) {
        const local = clamp((p - s) / Math.max(0.01, e - s));
        const scale = idx % 2 === 0 ? 1.02 + local * 0.12 : 1.14 - local * 0.09;
        const rotY = (idx % 2 === 0 ? -1 : 1) * (local - 0.5) * 4.2;
        const rotX = (local - 0.5) * -2.2;
        const tx = (idx === 2 ? -1 : idx === 1 ? 1 : 0.4) * (local - 0.5) * 2.5;
        const ty = (local - 0.5) * -2.8;
        img.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${scale.toFixed(4)}) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
      }
    });

    // Captions with gentle Z-feel rise
    captions.forEach((el) => {
      const tIn = +el.dataset.in, tHold = +el.dataset.hold, tOut = +el.dataset.out;
      let op = 0;
      if (p >= tIn && p <= tOut) {
        const rise = smoothstep(tIn, tIn + Math.max((tHold - tIn) * 0.7, 0.025), p);
        const fall = 1 - smoothstep(tOut - Math.max((tOut - tHold) * 0.7, 0.025), tOut, p);
        op = clamp(rise * fall);
      }
      el.style.opacity = op.toFixed(3);
      el.style.visibility = op > 0.01 ? "visible" : "hidden";
      const drift = reduced ? 0 : (p - tHold) * -52;
      const sc = reduced ? 1 : 0.96 + op * 0.04;
      el.style.transform = `${capBase(el)} translateY(${drift.toFixed(1)}px) scale(${sc.toFixed(3)})`;
    });

    const maxFilm = (track?.offsetHeight || 0) - window.innerHeight;
    const pastFilm = window.scrollY > maxFilm * 0.94;
    nav?.classList.toggle("solid", window.scrollY > 40);
    cue && (cue.style.opacity = p < 0.04 ? "1" : "0");
    exitFade && (exitFade.style.opacity = smoothstep(0.91, 1.0, p).toFixed(3));
    mobileBar && (mobileBar.style.width = `${(p * 100).toFixed(1)}%`);
    mobileDock?.classList.toggle("show", window.scrollY > window.innerHeight * 0.55);

    if (rail && railFill && railNum) {
      rail.classList.toggle("hide", pastFilm);
      railFill.style.height = `${(p * 100).toFixed(1)}%`;
      const activeIdx = Math.min(5, Math.floor(p * 6));
      railNum.textContent = String(activeIdx + 1).padStart(2, "0");
      railDots.forEach((d, i) => d.classList.toggle("active", i === activeIdx));
    }
  }

  let targetP = filmProgress(), smoothP = targetP, lastT = performance.now();
  function loop(now) {
    const dt = Math.min((now - lastT) / 1000, 0.25) || 0.016;
    lastT = now;
    targetP = filmProgress();
    if (reduced) smoothP = targetP;
    else {
      smoothP += (targetP - smoothP) * (1 - Math.exp(-dt * 11));
      if (Math.abs(targetP - smoothP) < 0.0004) smoothP = targetP;
    }
    render(smoothP);
    requestAnimationFrame(loop);
  }
  render(smoothP);
  requestAnimationFrame(loop);

  railDots.forEach((d) => d.addEventListener("click", () => {
    const max = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: +d.dataset.goto * max, behavior: "smooth" });
  }));

  /* ── Subtle Golden Dust Particles ───────────────────────────────── */
  const dust = document.getElementById("dustCanvas");
  if (dust && !reduced) {
    const ctx = dust.getContext("2d");
    let pts = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dust.width = Math.round(dust.clientWidth * dpr);
      dust.height = Math.round(dust.clientHeight * dpr);
      pts = Array.from({ length: 28 }, () => ({
        x: Math.random() * dust.width,
        y: Math.random() * dust.height,
        r: (Math.random() * 1.8 + 0.6) * dpr,
        vy: -(Math.random() * 0.2 + 0.05) * dpr,
        vx: (Math.random() - 0.5) * 0.08 * dpr,
        a: Math.random() * 0.42 + 0.1
      }));
    };
    resize();
    window.addEventListener("resize", resize);
    const drawDust = () => {
      ctx.clearRect(0, 0, dust.width, dust.height);
      for (const q of pts) {
        q.x += q.vx; q.y += q.vy;
        if (q.y < -8) { q.y = dust.height + 8; q.x = Math.random() * dust.width; }
        ctx.beginPath();
        ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,212,150,${q.a.toFixed(3)})`;
        ctx.fill();
      }
      requestAnimationFrame(drawDust);
    };
    requestAnimationFrame(drawDust);
  }

  /* ── Render All 10 Residence Cards with 3D Tilt ─────────────────── */
  const resGrid = document.getElementById("resGrid");
  resGrid.innerHTML = FLATS.map((f, i) => {
    const msg = encodeURIComponent(`Namaste Nikhil ji, I am interested in ${f.name} (${f.bhk}, ${f.furn}, ${f.rent}/mo) in ${f.area}. Please share photos & site visit slot.`);
    return `
      <article class="res-card" data-idx="${i}" data-area="${f.area}" data-bhk="${f.bhk}" data-furn="${f.furn}" data-val="${f.val}" data-reveal>
        <div class="res-media">
          <img src="${f.img}" alt="${f.name} — ${f.area}" loading="lazy">
          <span class="res-area-pill">${f.area}</span>
          <span class="res-index">${String(i + 1).padStart(2, "0")}</span>
        </div>
        <div class="res-body">
          <div class="res-top">
            <h3>${f.name}</h3>
            <div class="res-rent">${f.rent}<small>/ month</small></div>
          </div>
          <div class="res-tags">
            <span>${f.bhk}</span>
            <span>${f.furn}</span>
            <span>Company Lease</span>
          </div>
          <div class="res-foot">
            <button type="button" class="res-detail-btn">View Details →</button>
            <a class="res-wa-btn" href="https://wa.me/${WA_NUM}?text=${msg}" target="_blank" rel="noopener" onclick="event.stopPropagation()">WhatsApp</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  // Interactive 3D perspective mouse tilt on cards (desktop pointer devices)
  if (!reduced && window.matchMedia("(hover: hover)").matches) {
    resGrid.querySelectorAll(".res-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const rx = (0.5 - y) * 7;
        const ry = (x - 0.5) * 9;
        card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });
  }

  /* ── Filtering ──────────────────────────────────────────────────── */
  let fArea = "all", fBhk = null, fFurn = null, fMax = Infinity;
  const visCount = document.getElementById("visCount");
  const emptyState = document.getElementById("emptyState");

  function applyFilters() {
    let shown = 0;
    resGrid.querySelectorAll(".res-card").forEach((c) => {
      const ok =
        (fArea === "all" || c.dataset.area === fArea) &&
        (!fBhk || c.dataset.bhk === fBhk) &&
        (!fFurn || c.dataset.furn === fFurn) &&
        (+c.dataset.val <= fMax);
      c.classList.toggle("hidden", !ok);
      if (ok) { shown++; c.classList.add("in"); }
    });
    visCount.textContent = shown;
    emptyState.hidden = shown > 0;
  }

  document.querySelectorAll("#areaFilters .chip").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#areaFilters .chip").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    fArea = b.dataset.area;
    applyFilters();
  }));
  document.querySelectorAll("#refFilters .chip").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#refFilters .chip").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    fBhk = b.dataset.bhk || null;
    fFurn = b.dataset.furn || null;
    fMax = b.dataset.max ? +b.dataset.max : Infinity;
    applyFilters();
  }));
  document.getElementById("resetFilters").addEventListener("click", () => {
    fArea = "all"; fBhk = null; fFurn = null; fMax = Infinity;
    document.querySelectorAll(".chip").forEach((x) => x.classList.remove("active"));
    document.querySelector('#areaFilters [data-area="all"]').classList.add("active");
    document.querySelector('#refFilters [data-mode="all"]').classList.add("active");
    applyFilters();
  });
  document.querySelectorAll("[data-jump-area]").forEach((a) => a.addEventListener("click", () => {
    const area = a.dataset.jumpArea;
    document.querySelector(`#areaFilters [data-area="${area}"]`)?.click();
  }));

  /* ── Residence Modal Drawer ─────────────────────────────────────── */
  const modal = document.getElementById("resModal");
  const mImg = document.getElementById("mImg");
  const mArea = document.getElementById("mArea");
  const mTitle = document.getElementById("mTitle");
  const mRent = document.getElementById("mRent");
  const mTags = document.getElementById("mTags");
  const mDesc = document.getElementById("mDesc");
  const mWa = document.getElementById("mWa");

  const closeModal = () => { modal.hidden = true; document.body.style.overflow = ""; };
  resGrid.querySelectorAll(".res-card").forEach((card) => card.addEventListener("click", () => {
    const f = FLATS[+card.dataset.idx];
    mImg.src = f.img; mImg.alt = f.name;
    mArea.textContent = `${f.area} · Mumbai`;
    mTitle.textContent = f.name;
    mRent.textContent = `${f.rent} / month`;
    mTags.innerHTML = `<span>${f.bhk}</span><span>${f.furn}</span><span>${f.hub}</span><span>Company Lease OK</span>`;
    mDesc.textContent = f.desc;
    mWa.href = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(`Namaste Nikhil ji, I want to schedule a site visit for ${f.name} (${f.bhk}, ${f.furn}, ${f.rent}/mo).`)}`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }));
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  /* ── Scroll Reveals & Counters ──────────────────────────────────── */
  const revEls = [...document.querySelectorAll("[data-reveal]")];
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  revEls.forEach((el) => io.observe(el));

  const revealFallback = () => revEls.forEach((el) => {
    if (el.classList.contains("in")) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.95 && r.bottom > 0) el.classList.add("in");
  });
  window.addEventListener("scroll", revealFallback, { passive: true });
  revealFallback();

  const countIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count;
    countIO.unobserve(el);
    if (reduced) { el.textContent = end; return; }
    const start = performance.now();
    const step = (now) => {
      const t = clamp((now - start) / 900);
      el.textContent = Math.round(end * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.4 });
  document.querySelectorAll("[data-count]").forEach((c) => countIO.observe(c));

  /* ── Gallery Lightbox ───────────────────────────────────────────── */
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  const closeLB = () => { lb.hidden = true; document.body.style.overflow = ""; };
  document.querySelectorAll(".g-item").forEach((btn) => btn.addEventListener("click", () => {
    lbImg.src = btn.dataset.full; lbImg.alt = btn.dataset.cap; lbCap.textContent = btn.dataset.cap;
    lb.hidden = false; document.body.style.overflow = "hidden";
  }));
  document.getElementById("lbClose").addEventListener("click", closeLB);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!modal.hidden) closeModal(); if (!lb.hidden) closeLB(); }
  });

  /* ── Private Inquiry Form → WhatsApp ────────────────────────────── */
  const form = document.getElementById("visitForm");
  const formMsg = document.getElementById("formMsg");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("vName").value.trim();
    if (name.length < 2) {
      formMsg.className = "form-msg";
      formMsg.textContent = "Please enter your name or company.";
      return;
    }
    const text = [
      "Namaste Nikhil ji (Agrawal Real Estate & Finance),",
      `• Name / Company: ${name}`,
      `• Preferred Area: ${document.getElementById("vArea").value}`,
      `• Configuration: ${document.getElementById("vBhk").value}`,
      `• Monthly Budget: ${document.getElementById("vBudget").value}`,
      document.getElementById("vNote").value.trim() ? `• Notes: ${document.getElementById("vNote").value.trim()}` : ""
    ].filter(Boolean).join("\n");
    formMsg.className = "form-msg ok";
    formMsg.textContent = "Opening WhatsApp with your private brief…";
    window.open(`https://wa.me/${WA_NUM}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
})();
