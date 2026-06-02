const images = {
  hero: "url('./assets/hero-glow.png')",
  tiana: "url('https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80')",
  clinic: "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80')",
  iv: "url('https://images.unsplash.com/photo-1746806942787-947eebe640d6?auto=format&fit=crop&w=1300&q=80')",
  wellness: "url('https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1300&q=80')",
  results: "url('https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1200&q=80')",
  injectables: "url('https://images.unsplash.com/photo-1746708810803-722593e53772?auto=format&fit=crop&w=1200&q=80')",
  filler: "url('https://images.unsplash.com/photo-1746017062285-13c77e29fc25?auto=format&fit=crop&w=1200&q=80')",
  financing: "url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80')",
  assessment: "url('https://images.unsplash.com/photo-1754039985017-92baef8ae63b?auto=format&fit=crop&w=1200&q=80')",
  membership: "url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80')"
};

const iconPaths = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
  sparkle: '<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8L19 17Z"/>',
  droplet: '<path d="M12 3s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11Z"/><path d="M9.5 15.5c.7 1.3 1.8 2 3.4 2.1"/>',
  syringe: '<path d="m18 2 4 4"/><path d="m17 7 2-2"/><path d="m4 20 8-8"/><path d="m8 8 8 8"/><path d="m7 13 4 4"/><path d="m12 4 8 8-4 4-8-8 4-4Z"/>',
  leaf: '<path d="M20 4c-8 0-14 5-14 12 0 2.5 1.7 4 4 4 7 0 12-6 12-14 0-1.1-.9-2-2-2Z"/><path d="M4 20c4-7 8-10 16-14"/>',
  calendar: '<path d="M7 3v4"/><path d="M17 3v4"/><path d="M4 8h16"/><path d="M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z"/><path d="M8 12h3"/><path d="M13 12h3"/><path d="M8 16h3"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6.5 6.5l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6A2 2 0 0 1 22 16.9Z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
  arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  gem: '<path d="M6 3h12l4 6-10 12L2 9l4-6Z"/><path d="M2 9h20"/><path d="m12 21 4-12-4-6-4 6 4 12Z"/>',
  menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>'
};

function icon(name, classes = "") {
  return `<svg class="svg-icon ${classes}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${iconPaths[name] || iconPaths.sparkle}</svg>`;
}

const services = [
  ["Injectables", "Botox, dermal fillers, PDO threads, Sculptra, Radiesse, and facial balancing with a consultation-led plan.", "Authority category", "#injectables"],
  ["IV Drips and Wellness", "Hydration, energy, immunity, beauty, recovery, and vitamin injection support through mobile care.", "Wellness support", "#iv-wellness"],
  ["Regenerative Aesthetics", "Future-facing PRP, PRF, collagen stimulation, and hair restoration education paths.", "Future service", "#regenerative-aesthetics"],
  ["Skin and Tightening", "Educational paths for skin rejuvenation, neck tightening, laxity, and treatment candidacy.", "Future service", "#skin-tightening"],
  ["Intimate Wellness", "Private, confidence-centered feminine wellness education with provider review before publication.", "Future service", "#intimate-wellness"]
];

const injectables = ["Botox or Neurotoxins", "Dermal Fillers", "PDO Threads", "Sculptra", "Radiesse", "Facial Balancing"];
const PLACEHOLDER_BOOKING_URL = "https://example.com/elite-vitamed-booking-placeholder";
const PLACEHOLDER_CHERRY_URL = "https://example.com/elite-vitamed-cherry-placeholder";
const PLACEHOLDER_REVIEWS_URL = "https://example.com/elite-vitamed-google-reviews-placeholder";
const HERO_PARTICLES_ENABLED = true;
const ctas = `
    <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
    <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Now</a>
    <a href="#assessment" class="btn btn-navy justify-center">${icon("sparkle")} Start Treatment Assessment</a>
    <a href="#contact" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("phone")} Request a Phone Consultation</a>
  </div>
`;

function imageBox(key, classes = "") {
  const heroClass = key === "hero" ? "hero-photo" : "";
  return `<div class="image-tile ${heroClass} ${classes}" style="--image-url:${images[key]}"></div>`;
}

function luxeOrbit() {
  return `
    <svg class="luxe-orbit" viewBox="0 0 520 520" aria-hidden="true">
      <circle cx="260" cy="260" r="218" fill="none" stroke="rgba(213,168,94,.18)" stroke-width="1" />
      <circle class="orbit-dash" cx="260" cy="260" r="176" fill="none" stroke="rgba(213,168,94,.55)" stroke-width="1.4" />
      <path d="M393 112c46 34 73 88 73 148 0 102-82 184-184 184" fill="none" stroke="rgba(243,223,184,.24)" stroke-width="1" />
      <circle class="spark" cx="413" cy="114" r="5" fill="#d5a85e" />
      <circle class="spark" cx="94" cy="318" r="3" fill="#f3dfb8" style="animation-delay: 1.1s" />
    </svg>
  `;
}

function particles() {
  return `<div id="particles-js" class="particles-js-layer" aria-hidden="true"></div>`;
}

let heroParticlesTimer;
let motionObserver;

function destroyHeroParticles() {
  if (heroParticlesTimer) {
    window.clearTimeout(heroParticlesTimer);
    heroParticlesTimer = undefined;
  }

  if (Array.isArray(window.pJSDom)) {
    window.pJSDom.forEach((instance) => {
      const destroy = instance?.pJS?.fn?.vendors?.destroypJS;
      if (typeof destroy === "function") destroy.call(instance.pJS.fn.vendors);
    });
    window.pJSDom = [];
  }

  document.querySelectorAll("#particles-js canvas").forEach((canvas) => canvas.remove());
}

function destroyPageMotion() {
  motionObserver?.disconnect();
  motionObserver = undefined;
}

function setupPageMotion() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sections = [...document.querySelectorAll("#app > section")].slice(1);
  const cards = document.querySelectorAll(".luxe-card, article.rounded-2xl");

  cards.forEach((card) => card.classList.add("motion-card"));
  if (reduceMotion) return;

  sections.forEach((section) => section.classList.add("motion-section"));
  if ("IntersectionObserver" in window) {
    motionObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    sections.forEach((section) => motionObserver.observe(section));
  } else {
    sections.forEach((section) => section.classList.add("is-visible"));
  }

}

function initHeroParticles() {
  const container = document.querySelector("#particles-js");
  if (!HERO_PARTICLES_ENABLED || !container || !window.particlesJS) return;

  container.querySelectorAll("canvas").forEach((canvas) => canvas.remove());
  particlesJS("particles-js", {
    particles: {
      number: {
        value: 160,
        density: { enable: true, value_area: 800 }
      },
      color: { value: "#ffffff" },
      shape: {
        type: "circle",
        stroke: { width: 0, color: "#000000" },
        polygon: { nb_sides: 5 }
      },
      opacity: {
        value: 1,
        random: true,
        anim: { enable: true, speed: 1, opacity_min: 0, sync: false }
      },
      size: {
        value: 3,
        random: true,
        anim: { enable: false, speed: 4, size_min: 0.3, sync: false }
      },
      line_linked: {
        enable: false,
        distance: 150,
        color: "#ffffff",
        opacity: 0.4,
        width: 1
      },
      move: {
        enable: true,
        speed: 1,
        direction: "none",
        random: true,
        straight: false,
        out_mode: "out",
        bounce: false,
        attract: { enable: false, rotateX: 600, rotateY: 600 }
      }
    },
    interactivity: {
      detect_on: "canvas",
      events: {
        onhover: { enable: true, mode: "bubble" },
        onclick: { enable: true, mode: "repulse" },
        resize: true
      },
      modes: {
        grab: { distance: 400, line_linked: { opacity: 1 } },
        bubble: { distance: 250, size: 0, duration: 2, opacity: 0, speed: 3 },
        repulse: { distance: 400, duration: 0.4 },
        push: { particles_nb: 4 },
        remove: { particles_nb: 2 }
      }
    },
    retina_detect: true
  });
}

function proofPanel() {
  return `
    <div class="hero-proof relative z-10 mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
      <div class="proof-panel">
        ${[
          ["Nurse Practitioner Led Care", "Treatments are performed by a qualified medical provider with clinical knowledge and personalized attention.", "shield"],
          ["Certified Injector", "Injectable treatments are guided by training, precision, facial anatomy, and natural looking goals.", "syringe"],
          ["Premium Concierge Experience", "Receive top tier aesthetic and wellness care in a private, convenient setting.", "home"],
          ["Personalized Treatment Planning", "Your plan is based on your goals, features, comfort level, and what is appropriate for you.", "calendar"]
        ].map((item) => `
          <article class="proof-item">
            <div class="icon-badge">${icon(item[2])}</div>
            <div>
              <h2>${item[0]}</h2>
              <p>${item[1]}</p>
            </div>
          </article>
        `).join("")}
      </div>
    </div>
  `;
}

function shell({ eyebrow, title, copy, image = "hero", dark = false }) {
  const isHomeHero = title.includes("treatment plan behind every booking");
  return `
    <section class="${dark ? "bg-navy-deep text-white" : "bg-gradient-to-br from-ivory via-white to-mist text-ink"} ${isHomeHero ? "hero-gradient -mt-[200px] pt-[200px]" : ""} overflow-hidden">
      ${isHomeHero ? particles() : ""}
      <div class="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pt-20 pb-12 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8 lg:pt-24 lg:pb-14">
        <div class="reveal">
          <p class="eyebrow">${eyebrow}</p>
          <h1 class="mt-4 max-w-3xl text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">${title}</h1>
          <div class="gold-rule mt-6"><span></span></div>
          <p class="mt-6 max-w-2xl text-base leading-8 ${dark ? "text-white/76" : "text-ink/76"}">${copy}</p>
          ${ctas}
        </div>
        <div class="relative reveal">
          ${luxeOrbit()}
          ${imageBox(image, "relative z-10 min-h-[31rem] rounded-[2rem] border border-champagne/30 shadow-luxe")}
        </div>
      </div>
      ${isHomeHero ? proofPanel() : ""}
    </section>
  `;
}

function splitFeature({ eyebrow, title, copy, bullets, image = "clinic", reverse = false }) {
  return `
    <section class="section-shell">
      <div class="mx-auto grid max-w-7xl items-center gap-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div class="${reverse ? "lg:order-2" : ""}">
          ${imageBox(image, "rounded-[1.5rem] shadow-luxe")}
        </div>
        <div class="px-2">
          <p class="eyebrow">${eyebrow}</p>
          <h2 class="mt-3 max-w-2xl font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">${title}</h2>
          <p class="mt-5 max-w-2xl leading-8 text-ink/70">${copy}</p>
          <div class="mt-8 grid gap-4 sm:grid-cols-3">
            ${bullets.map((item) => `
              <div class="rounded-2xl border border-navy/10 bg-white/80 p-5">
                <div class="mb-3 icon-badge">${icon(item[0] === "Medical credibility" ? "shield" : item[0] === "Mobile ease" ? "home" : "sparkle")}</div>
                <h3 class="font-bold text-navy">${item[0]}</h3>
                <p class="mt-2 text-sm leading-6 text-ink/65">${item[1]}</p>
              </div>
            `).join("")}
          </div>
          ${ctas}
        </div>
      </div>
    </section>
  `;
}

function serviceGrid(items = services) {
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <p class="eyebrow">Treatment architecture</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Clear pathways for every client goal.</h2>
        </div>
        <div class="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          ${items.map((service, index) => `
            <a href="${service[3] || "#assessment"}" class="luxe-card group block overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-luxe">
              <div class="mb-5 flex items-center justify-between">
                <span class="rounded-full bg-navy px-3 py-1 text-[11px] font-extrabold uppercase tracking-[.15em] text-white">${service[2]}</span>
                <span class="icon-badge">${icon(index === 0 ? "syringe" : index === 1 ? "droplet" : index === 2 ? "sparkle" : index === 3 ? "leaf" : "shield")}</span>
              </div>
              <h3 class="font-serif text-3xl font-semibold text-navy">${service[0]}</h3>
              <p class="mt-3 text-sm leading-7 text-ink/66">${service[1]}</p>
              <span class="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-champagne">Explore path ${icon("arrow")}</span>
            </a>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function conversionBand(title = "Not sure what to book?", copy = "Start with a guided assessment or request a phone consultation so the next step feels clear before scheduling.") {
  return `
    <section class="bg-navy-deep px-4 py-16 text-white">
      <div class="mx-auto grid max-w-7xl items-center gap-8 rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 sm:px-10 lg:grid-cols-[1fr_auto]">
        <div>
          <p class="eyebrow">Your Next Step</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold">${title}</h2>
          <p class="mt-3 max-w-2xl leading-7 text-white/70">${copy}</p>
        </div>
        <div class="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Now</a>
          <a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Treatment Assessment</a>
        </div>
      </div>
    </section>
  `;
}

function faqList(items) {
  return `<div class="space-y-3">${items.map((item) => `
    <details class="rounded-xl border border-navy/10 bg-white p-5 shadow-sm">
      <summary class="cursor-pointer font-bold text-navy">${item[0]}</summary>
      <p class="mt-3 text-sm leading-7 text-ink/66">${item[1]}</p>
    </details>
  `).join("")}</div>`;
}

function homeHero() {
  return `
    <section class="home-hero hero-gradient -mt-[200px] overflow-hidden bg-navy-deep pt-[200px] text-white">
      ${particles()}
      <img class="home-hero-portrait home-hero-portrait-warm" src="./assets/hero-portrait-warm.png" alt="" aria-hidden="true" />
      <div class="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 lg:px-8 lg:pb-14 lg:pt-24">
        <div class="reveal max-w-5xl">
          <p class="eyebrow">Mobile Botox, Fillers, IV Drips and Wellness Care in New Hampshire</p>
          <h1 class="mt-4 max-w-3xl text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">Look Refreshed, Feel Confident, and Know Exactly Where To Start</h1>
          <div class="gold-rule mt-6"><span></span></div>
          <p class="hero-copy mt-6 max-w-2xl leading-8">Elite VitaMed provides premium injectable treatments, facial balancing, IV drip therapy, and wellness services performed by a Nurse Practitioner and certified injector.</p>
          <p class="hero-copy mt-4 max-w-2xl leading-7">Get provider led aesthetic and wellness care designed around your goals, with the privacy and convenience of mobile or in home concierge appointments. Book directly or start with a treatment assessment if you are not sure where to begin.</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a>
            <a href="#assessment" class="btn btn-navy border border-[#877b56] justify-center">${icon("sparkle")} Start Treatment Assessment</a>
            <a href="#contact-form" data-contact-intent="phone-consultation" class="btn btn-ghost justify-center">${icon("phone")} Request A Call</a>
          </div>
          <p class="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-soft-gold/85">${icon("shield")} Performed by a Nurse Practitioner and certified injector.</p>
        </div>
      </div>
      ${proofPanel()}
    </section>
  `;
}

function homeServices() {
  const items = [
    {
      title: "Injectables",
      copy: "Refresh, refine, and restore with injectable treatments designed to support natural looking results and facial balance. This category includes treatment options that may help soften fine lines, restore volume, support structure, improve facial harmony, and create a more refreshed appearance.",
      options: ["Botox or Neurotoxins", "Dermal Fillers", "Sculptra", "Radiesse", "PDO Threads", "Facial Balancing", "Non Surgical Face Lift", "Injectables Consultation"],
      bestFor: ["Fine lines", "Wrinkles", "Volume loss", "Facial balance", "Lip enhancement", "Cheek support", "Jawline definition", "Full face refresh goals"],
      primary: ["Explore Injectables", "#injectables"],
      secondary: ["Start Injectable Assessment", "#assessment"],
      icon: "syringe",
      featured: true
    },
    {
      title: "Regenerative Aesthetics",
      copy: "Support natural rejuvenation with treatments designed to help improve the appearance of hair, skin, and overall tissue quality using regenerative treatment options.",
      options: ["PRP", "PRF", "Hair restoration", "Skin rejuvenation", "Collagen stimulation treatments"],
      bestFor: ["Hair thinning", "Skin quality", "Collagen support", "Natural rejuvenation", "Long term aesthetic planning"],
      primary: ["Explore Regenerative Aesthetics", "#regenerative-aesthetics"],
      icon: "sparkle"
    },
    {
      title: "Skin and Tightening",
      copy: "Improve the look of skin texture, firmness, and laxity with treatment options designed to support a smoother, tighter, and more refreshed appearance.",
      options: ["Neck tightening", "Skin laxity treatments", "Radiofrequency", "Body contouring, if available"],
      bestFor: ["Loose skin", "Neck concerns", "Skin firmness", "Texture support", "Non surgical tightening goals"],
      primary: ["Explore Skin and Tightening", "#skin-tightening"],
      icon: "shield"
    },
    {
      title: "IV and Wellness",
      copy: "Support hydration, energy, immunity, recovery, beauty, and overall wellness with IV drip therapy, vitamin shots, and wellness optimization options.",
      options: ["IV drip therapy", "Hydration support", "Energy support", "Immunity support", "Beauty IV", "Recovery IV", "Vitamin shots", "Wellness optimization"],
      bestFor: ["Low energy", "Dehydration", "Recovery", "Immunity support", "Beauty and glow", "General wellness support"],
      primary: ["Explore IV and Wellness", "#iv-wellness"],
      secondary: ["Start IV Drip Assessment", "#assessment"],
      icon: "droplet"
    },
    {
      title: "Intimate Wellness",
      copy: "Support confidence, comfort, and wellness with intimate treatment options designed to help clients feel more comfortable, supported, and confident in their bodies.",
      options: ["Vaginal tightening", "Feminine rejuvenation", "Comfort focused wellness", "Confidence focused care"],
      bestFor: ["Feminine wellness", "Confidence support", "Comfort concerns", "Private, provider led care"],
      primary: ["Explore Intimate Wellness", "#intimate-wellness"],
      icon: "heart"
    }
  ];
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Our Treatments</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Personalized Aesthetic and Wellness Treatments Designed Around Your Goals</h2>
          <p class="mt-4 leading-8 text-ink/68">Elite VitaMed offers provider led injectables, regenerative aesthetics, skin tightening, IV wellness, and intimate wellness treatments designed to help you look refreshed, feel confident, and choose the right path with clarity.</p>
          <p class="mt-3 leading-7 text-ink/64">Whether you already know what you want or need help deciding where to start, each treatment path is guided by clinical expertise, personalized planning, and care performed by a Nurse Practitioner and certified injector.</p>
        </div>
        <div class="mt-12 grid gap-5 lg:grid-cols-2">
          ${items.map((item) => `
            <article class="treatment-directory-card luxe-card flex flex-col p-6 sm:p-7 ${item.featured ? "lg:col-span-2" : ""}">
              <div class="${item.featured ? "lg:grid lg:grid-cols-[1fr_.92fr] lg:gap-10" : ""}">
                <div>
                  <div class="icon-badge mb-5">${icon(item.icon)}</div>
                  <h3 class="font-serif text-3xl font-semibold text-navy sm:text-4xl"><a href="${item.primary[1]}" class="transition hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne">${item.title}</a></h3>
                  <p class="service-card-copy mt-3 text-sm leading-7">${item.copy}</p>
                  ${item.options && !item.featured ? `
                    <div class="mt-6">
                      <p class="treatment-card-label">Treatment Options</p>
                      <div class="mt-3 flex flex-wrap gap-2">
                        ${item.options.map((option) => `<span class="treatment-option-chip">${option}</span>`).join("")}
                      </div>
                    </div>
                  ` : ""}
                </div>
                <div class="${item.featured ? "mt-6 border-t border-navy/10 pt-6 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0" : "mt-6"}">
                  ${item.options && item.featured ? `
                    <div>
                      <p class="treatment-card-label">Treatment Options</p>
                      <div class="mt-3 flex flex-wrap gap-2">
                        ${item.options.map((option) => `<span class="treatment-option-chip">${option}</span>`).join("")}
                      </div>
                    </div>
                  ` : ""}
                  <p class="treatment-card-label ${item.featured ? "mt-6" : ""}">Best For</p>
                  <div class="mt-3 flex flex-wrap gap-2">
                    ${item.bestFor.map((benefit) => `<span class="treatment-best-chip">${benefit}</span>`).join("")}
                  </div>
                </div>
              </div>
              <div class="mt-auto flex flex-col gap-3 pt-7 sm:flex-row sm:flex-wrap">
                <a href="${item.primary[1]}" class="btn btn-navy justify-center">${icon("arrow")} ${item.primary[0]}</a>
                ${item.secondary ? `<a href="${item.secondary[1]}" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("sparkle")} ${item.secondary[0]}</a>` : ""}
              </div>
            </article>
          `).join("")}
        </div>
        <div class="treatment-section-cta mt-8 rounded-[1.5rem] border border-champagne/25 bg-navy-deep p-7 text-white shadow-luxe sm:p-9 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div class="max-w-3xl">
            <h3 class="font-serif text-3xl font-semibold text-white sm:text-4xl">Not Sure Which Treatment Is Right For You?</h3>
            <p class="mt-3 leading-7 text-white/72">Start with a Treatment Assessment to get a clearer starting point based on your goals, concerns, and the type of result you are looking for.</p>
          </div>
          <div class="mt-6 flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-0 lg:flex-col">
            <a href="#assessment" class="btn btn-gold justify-center">${icon("sparkle")} Start Treatment Assessment</a>
            <a href="#contact" class="btn btn-ghost justify-center">${icon("calendar")} Book Your Appointment</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function homeFinancing() {
  const items = [
    ["Quick Application", "Apply in just a few minutes.", "sparkle"],
    ["Flexible Payment Options", "Choose a payment plan that works for you.", "calendar"],
    ["Use It Toward Eligible Services", "Financing may be available for qualifying Elite VitaMed treatments.", "gem"],
    ["Start With Confidence", "Move forward with your treatment plan without delaying care.", "shield"]
  ];
  return `
    <section class="section-shell bg-mist">
      <div class="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
        <div>
          <p class="eyebrow">Financing Available</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">Start Your Treatment Plan Now, Pay Over Time</h2>
          <p class="mt-5 leading-8 text-ink/70">Elite VitaMed offers financing through Cherry, making it easier to move forward with injectables, IV therapy, wellness services, and personalized treatment plans.</p>
          <p class="mt-4 text-sm leading-7 text-ink/64">Your aesthetic and wellness goals should feel accessible and manageable. With Cherry financing, eligible clients can split their treatment investment into flexible payments instead of paying everything upfront.</p>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#" class="btn btn-navy justify-center">${icon("gem")} Apply For Cherry Financing</a>
            <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a>
          </div>
          <p class="mt-5 text-xs leading-6 text-ink/55">Financing is offered through Cherry. Approval, payment plans, and eligibility are subject to Cherry's terms.</p>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          ${imageBox("financing", "min-h-52 rounded-[1.25rem] shadow-luxe sm:col-span-2")}
          ${items.map((item) => `
            <article class="rounded-2xl border border-navy/10 bg-white/85 p-5 shadow-sm">
              <div class="icon-badge mb-4">${icon(item[2])}</div>
              <h3 class="text-xl font-bold text-navy">${item[0]}</h3>
              <p class="mt-2 text-sm leading-6 text-ink/65">${item[1]}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function homeAssessment() {
  const items = [
    ["Injectable Treatment Assessment", "For neurotoxins, filler, facial balancing, and full face refresh goals.", "syringe", "injectables"],
    ["Full Treatment Assessment", "For visitors who are not sure whether they need injectables, IV therapy, wellness support, or a consultation first.", "sparkle", "assessment"],
    ["IV Drip Assessment", "For hydration, energy, immunity, beauty, recovery, and wellness support.", "droplet", "iv"]
  ];
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Not Sure Where To Start?</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Get Provider Guided Direction Before You Book</h2>
          <p class="mt-4 leading-8 text-ink/68">If you are unsure whether you need neurotoxins, filler, facial balancing, IV therapy, or another service, the treatment assessment helps point you toward the right starting place.</p>
          <p class="mt-3 leading-7">Your assessment result gives you a helpful starting point before booking. Final recommendations are always confirmed by the provider based on your goals, anatomy, treatment history, comfort level, and what is appropriate for you.</p>
        </div>
        <div class="mt-10 grid gap-5 lg:grid-cols-3">
          ${items.map((item) => `
            <article class="luxe-card overflow-hidden">
              ${imageBox(item[3], "min-h-44")}
              <div class="p-6">
                <div class="icon-badge mb-4">${icon(item[2])}</div>
                <h3 class="font-serif text-3xl font-semibold text-navy">${item[0]}</h3>
                <p class="mt-3 text-sm leading-7 text-ink/66">${item[1]}</p>
              </div>
            </article>
          `).join("")}
        </div>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href="#assessment" class="btn btn-navy justify-center">${icon("sparkle")} Start My Treatment Assessment</a>
          <a href="#contact" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("phone")} Request A Phone Consultation</a>
        </div>
      </div>
    </section>
  `;
}

function homeInjectables() {
  return `
    <section class="section-shell bg-ivory">
      <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div>${imageBox("results", "rounded-[1.5rem] shadow-luxe")}</div>
        <div>
          <p class="eyebrow">Injectables</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">Injectable Treatments Performed With Precision, Training, and Personalized Care</h2>
          <p class="mt-4 leading-8 text-ink/70">Elite VitaMed offers neurotoxins, dermal fillers, Sculptra, PDO threads, and facial balancing treatments performed by a Nurse Practitioner and certified injector.</p>
          <p class="mt-3 text-sm leading-7 text-ink/64">Injectables should never feel rushed or one size fits all. Every treatment plan should be based on your goals, anatomy, previous treatment history, and desired outcome. The goal is to help you look refreshed, balanced, and natural while still feeling like yourself.</p>
          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            ${[
              "Neurotoxins for fine lines, wrinkles, and expression lines.",
              "Dermal fillers for lips, cheeks, chin, jawline, under eyes, and volume support.",
              "Facial balancing for clients who want a more complete and personalized treatment plan.",
              "Provider led consultation for clients who want expert guidance before choosing a treatment."
            ].map((item) => `<p class="rounded-xl border border-navy/10 bg-white/70 p-4 text-sm leading-6 text-ink/70">${icon("sparkle")} <span class="ml-2">${item}</span></p>`).join("")}
          </div>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#injectables" class="btn btn-navy justify-center">${icon("syringe")} Explore Injectables</a>
            <a href="#assessment" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("sparkle")} Start Injectable Assessment</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function homeIvWellness() {
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
        <div>
          <p class="eyebrow">IV Drips and Wellness</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">Wellness Support Delivered With Convenience and Care</h2>
          <p class="mt-4 leading-8 text-ink/70">Elite VitaMed offers mobile IV therapy designed to support hydration, energy, immunity, recovery, beauty, and overall wellness.</p>
          <p class="mt-3 text-sm leading-7 text-ink/64">Whether you are feeling depleted, preparing for an event, recovering from a busy week, or looking for ongoing wellness support, your IV therapy experience is designed around how you feel and what your body may need.</p>
          <div class="mt-6 flex flex-wrap gap-2">
            ${["Hydration IV", "Energy IV", "Immunity IV", "Beauty IV", "Recovery IV", "Vitamin Injections"].map((item) => `<span class="rounded-full border border-navy/10 bg-mist px-4 py-2 text-xs font-bold text-navy">${item}</span>`).join("")}
          </div>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#services" class="btn btn-navy justify-center">${icon("droplet")} Explore IV Therapy</a>
            <a href="#assessment" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("sparkle")} Start IV Drip Assessment</a>
          </div>
        </div>
        <div>${imageBox("iv", "rounded-[1.5rem] shadow-luxe")}</div>
      </div>
    </section>
  `;
}

function homeConcierge() {
  return `
    <section class="section-shell bg-mist">
      <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div>${imageBox("clinic", "rounded-[1.5rem] shadow-luxe")}</div>
        <div>
          <p class="eyebrow">Mobile Concierge Care</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">The Quality Of A Premium Aesthetic Visit, With The Convenience Of Concierge Care</h2>
          <p class="mt-4 leading-8 text-ink/70">Mobile care does not mean lower quality. Elite VitaMed brings provider led aesthetic and wellness treatments to you with the same attention, safety, and professionalism you would expect from a premium in office experience.</p>
          <p class="mt-3 text-sm leading-7 text-ink/64">The mobile concierge model is designed for clients who want privacy, convenience, and personalized care without sacrificing quality. Your treatment is performed by a Nurse Practitioner and certified injector, with a focus on comfort, professionalism, and results that align with your goals.</p>
          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            ${["Private and convenient appointments.", "Care performed by a qualified medical provider.", "Personalized treatment planning.", "Premium service without the traditional med spa visit.", "Flexible care for busy clients."].map((item) => `<p class="flex gap-2 text-sm leading-6 text-ink/70">${icon("shield")} <span>${item}</span></p>`).join("")}
          </div>
          <a href="#contact" class="btn btn-navy mt-7 justify-center">${icon("calendar")} Book Your Mobile Appointment</a>
        </div>
      </div>
    </section>
  `;
}

function homeTiana() {
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
        <div>
          <p class="eyebrow">Meet Your Provider</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">Care Led By A Nurse Practitioner and Certified Injector</h2>
          <p class="mt-5 leading-8 text-ink/70">Tiana brings clinical knowledge, certified injector training, and a personalized approach to every Elite VitaMed treatment. Her goal is to help clients feel informed, comfortable, and confident before moving forward with aesthetic or wellness care.</p>
          <p class="mt-3 text-sm leading-7 text-ink/64">Elite VitaMed was created to offer a more personal and convenient way to receive high quality treatments without losing the professionalism, safety, and expertise that matter most.</p>
          <p class="mt-3 text-sm leading-7 text-ink/64">Every client is different, which is why each recommendation is guided by your goals, anatomy, lifestyle, comfort level, and desired outcome.</p>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#about" class="btn btn-navy justify-center">${icon("users")} Meet Tiana</a>
            <a href="#contact" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("phone")} Request A Consultation</a>
          </div>
        </div>
        <div>${imageBox("tiana", "rounded-[1.5rem] shadow-luxe")}</div>
      </div>
    </section>
  `;
}

function homeResults() {
  return `
    <section class="section-shell bg-ivory">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Client Confidence</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Natural Looking Results Start With The Right Plan</h2>
          <p class="mt-4 leading-8 text-ink/68">The goal is not to change who you are. The goal is to help you look refreshed, feel confident, and move forward with a treatment plan that fits you.</p>
          <p class="mt-3 text-sm leading-7 text-ink/60">Elite VitaMed focuses on thoughtful recommendations, provider led care, and results that support your natural features. Every treatment starts with understanding your goals and choosing the right path forward.</p>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-3">
          ${[
            ["Before and after photos", "Provider-reviewed treatment photos can be featured here.", "results"],
            ["Client testimonials", "Client confidence stories and experience highlights can be featured here.", "clinic"],
            ["Natural looking results", "Thoughtful planning supports a refreshed and balanced result.", "hero"]
          ].map((item) => `
            <article class="luxe-card overflow-hidden">
              ${imageBox(item[2], "min-h-52")}
              <div class="p-5">
                <h3 class="font-serif text-2xl font-semibold text-navy">${item[0]}</h3>
                <p class="mt-2 text-sm leading-6 text-ink/64">${item[1]}</p>
              </div>
            </article>
          `).join("")}
        </div>
        <div class="mt-8 text-center">
          <p class="text-xs leading-6 text-ink/55">Individual results vary. Final treatment recommendations are made after provider evaluation.</p>
          <a href="#results" class="btn btn-navy mt-5 justify-center">${icon("sparkle")} View Results</a>
        </div>
      </div>
    </section>
  `;
}

function homeReviews() {
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Google Reviews</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Trusted For Provider Led Care and A Premium Client Experience</h2>
          <p class="mt-4 leading-8 text-ink/68">Clients trust Elite VitaMed for personalized aesthetic and wellness care performed by a Nurse Practitioner and certified injector, with the privacy and convenience of concierge appointments.</p>
          <p class="mt-3 text-sm leading-7 text-ink/60">Every appointment is designed to feel thoughtful, comfortable, and guided. Whether a client is booking injectables, IV therapy, or a wellness service, the goal is to provide top tier care with clear communication, personalized recommendations, and a treatment experience that feels easy from start to finish.</p>
          <div class="mt-6 text-2xl tracking-[.18em] text-champagne">★★★★★</div>
          <p class="mt-2 text-sm font-bold text-navy">Rated [X.X] stars on Google</p>
        </div>
        <div class="mt-9 grid gap-5 lg:grid-cols-3">
          ${["[Insert Google review here.]", "[Insert Google review here.]", "[Insert Google review here.]"].map((item) => `
            <article class="luxe-card p-6">
              <p class="text-lg tracking-[.12em] text-champagne">★★★★★</p>
              <p class="mt-4 font-serif text-2xl leading-8 text-navy">"${item}"</p>
              <p class="mt-5 text-xs font-bold uppercase tracking-[.14em] text-ink/55">Client Name · Google Review</p>
            </article>
          `).join("")}
        </div>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href="${PLACEHOLDER_REVIEWS_URL}" target="_blank" rel="noopener" data-integration-placeholder="reviews" class="btn btn-navy justify-center">${icon("users")} Read More Google Reviews</a>
          <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a>
        </div>
      </div>
    </section>
  `;
}

function homeMemberships() {
  return `
    <section class="section-shell bg-mist">
      <div class="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_.48fr] lg:px-8">
        <div>
          <p class="eyebrow">Memberships</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Stay Consistent With Your Aesthetic and Wellness Goals</h2>
          <p class="mt-4 max-w-3xl leading-8 text-ink/68">Memberships make it easier to maintain your results, plan ahead, and receive ongoing support throughout the year.</p>
          <p class="mt-3 max-w-3xl text-sm leading-7 text-ink/60">Elite VitaMed membership options are designed for clients who want consistency, convenience, and a more structured approach to aesthetic and wellness care.</p>
        </div>
        <div>
          ${imageBox("membership", "min-h-60 rounded-[1.5rem] shadow-luxe")}
          <a href="#memberships" class="btn btn-navy mt-5 w-full justify-center">${icon("gem")} View Membership Options</a>
        </div>
      </div>
    </section>
  `;
}

function homeFaq() {
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <div>
          <p class="eyebrow">Frequently Asked Questions</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Questions Before You Book?</h2>
          <a href="#faq" class="btn btn-navy mt-6 justify-center">${icon("arrow")} View All FAQs</a>
          ${imageBox("assessment", "mt-7 min-h-44 rounded-[1.25rem] shadow-luxe")}
        </div>
        ${faqList([
          ["How do I know which treatment is right for me?", "If you are unsure, start with the treatment assessment or request a phone consultation. This gives you a better starting point before booking."],
          ["Can I book if I am not sure what I need?", "Yes. You can book a consultation or start with an assessment to help narrow down the best treatment path."],
          ["Who performs the treatments?", "Treatments are performed by a Nurse Practitioner and certified injector, with care guided by clinical knowledge, treatment experience, and personalized planning."],
          ["How does mobile concierge care work?", "Elite VitaMed brings aesthetic and wellness services to you. After booking, you will receive appointment details, preparation instructions, and what to expect."],
          ["Are assessment results final treatment recommendations?", "No. Assessment results are a helpful starting point. Final recommendations are confirmed after provider evaluation."]
        ])}
      </div>
    </section>
  `;
}

function homeFinalCta() {
  return `
    <section class="bg-navy-deep px-4 py-16 text-white">
      <div class="mx-auto max-w-7xl rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 text-center sm:px-10">
        <p class="eyebrow">Your Next Step</p>
        <h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold sm:text-5xl">Ready For Provider Led Care That Comes To You?</h2>
        <p class="mx-auto mt-4 max-w-3xl leading-8 text-white/70">Whether you know exactly what you want or need help choosing the right treatment path, Elite VitaMed makes the next step simple.</p>
        <div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a>
          <a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Treatment Assessment</a>
          <a href="#contact" class="btn border border-white/25 bg-white text-navy justify-center">${icon("phone")} Request A Phone Consultation</a>
        </div>
      </div>
    </section>
  `;
}

function servicesHero() {
  return `
    <section class="hero-gradient -mt-[200px] overflow-hidden bg-navy-deep pt-[200px] text-white">
      ${particles()}
      <div class="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-20 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8 lg:pt-24">
        <div class="reveal">
          <p class="eyebrow">Our Services</p>
          <h1 class="mt-4 max-w-3xl text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">Premium Aesthetic and Wellness Care, Personalized To You</h1>
          <div class="gold-rule mt-6"><span></span></div>
          <p class="hero-copy mt-6 max-w-2xl leading-8">Elite VitaMed offers provider led injectables, IV drips, and wellness services performed by a Nurse Practitioner and certified injector, with the privacy and convenience of mobile concierge care.</p>
          <p class="hero-copy mt-4 max-w-2xl leading-7">Whether you know exactly what you want or need help choosing the right treatment path, our services are designed to help you feel informed, confident, and supported from the first step.</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a>
            <a href="#assessment" class="btn btn-navy border border-[#877b56] justify-center">${icon("sparkle")} Start Treatment Assessment</a>
          </div>
          <p class="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-soft-gold/85">${icon("shield")} Performed by a Nurse Practitioner and certified injector.</p>
        </div>
        <div class="relative reveal">
          ${luxeOrbit()}
          ${imageBox("wellness", "services-hero-image relative z-10 min-h-[18rem] rounded-[2rem] border border-champagne/30 shadow-luxe sm:min-h-[24rem] lg:min-h-[31rem]")}
        </div>
      </div>
    </section>
  `;
}

function servicesIntro() {
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto grid max-w-7xl items-center gap-9 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <p class="eyebrow">Personalized Direction</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Care That Starts With Your Goals</h2>
          <p class="mt-5 max-w-4xl leading-8">Every client comes in with different goals, comfort levels, timelines, and questions. Some know they want injectables. Some are looking for wellness support. Others simply know they want to look refreshed, feel better, or explore what may be possible.</p>
          <p class="mt-4 max-w-4xl leading-8">Elite VitaMed was created to make that process easier. Instead of guessing what you need, you can explore our service categories, start a treatment assessment, or request a phone consultation to get provider guided direction before booking.</p>
        </div>
        <a href="#assessment" class="btn btn-navy justify-center">${icon("sparkle")} Find The Right Service For Me</a>
      </div>
    </section>
  `;
}

function servicesCategories() {
  const items = [
    ["Injectables", "Injectable treatments are designed to support natural looking refinement, facial balance, and refreshed confidence. This category includes neurotoxins, dermal fillers, PDO threads, Sculptra, facial balancing, and full face refresh options.", "Every injectable plan is guided by your anatomy, treatment history, comfort level, and desired outcome.", ["Fine lines", "Wrinkles", "Volume loss", "Facial balance", "Lip enhancement", "Jawline definition", "Full face refresh goals"], "Explore Injectables", "#injectables", "Start Injectable Assessment", "#assessment", "syringe", ["Botox or Neurotoxins", "Dermal Fillers", "Sculptra", "Radiesse", "PDO Threads", "Facial Balancing", "Non Surgical Face Lift", "Injectables Consultation"]],
    ["Regenerative Aesthetics", "Support natural rejuvenation with treatments designed to help improve the appearance of hair, skin, and overall tissue quality using regenerative treatment options.", "Treatment options may include PRP, PRF, hair restoration, skin rejuvenation, and collagen stimulation treatments.", ["Hair thinning", "Skin quality", "Collagen support", "Natural rejuvenation", "Long term aesthetic planning"], "Explore Regenerative Aesthetics", "#regenerative-aesthetics", "Request A Phone Consultation", "#contact", "sparkle", ["PRP", "PRF", "Hair restoration", "Skin rejuvenation", "Collagen stimulation treatments"]],
    ["Skin and Tightening", "Improve the look of skin texture, firmness, and radiance with provider guided options designed to support a smoother, tighter, and more refreshed appearance.", "Treatment options include Breeze, WonderTouch, Ultimate Glow & Lift, chemical peels, facial contouring, and microneedling with stem cells.", ["Dull or tired looking skin", "Skin texture", "Loss of firmness", "Mild laxity", "Facial contouring goals"], "Explore Skin and Tightening", "#skin-tightening", "Request A Phone Consultation", "#contact", "shield", ["Breeze", "WonderTouch", "Ultimate Glow & Lift", "Chemical peels", "Facial contouring", "Microneedling with stem cells"]],
    ["IV and Wellness", "Support hydration, energy, immunity, recovery, beauty, and overall wellness with IV drip therapy, vitamin shots, and wellness optimization options.", "Whether you are feeling depleted, preparing for an event, recovering from a busy season, or looking for ongoing wellness support, IV therapy can be a helpful place to start.", ["Low energy", "Dehydration", "Recovery", "Immunity support", "Beauty and glow", "General wellness support"], "Explore IV and Wellness", "#iv-wellness", "Start IV Drip Assessment", "#assessment", "droplet", ["IV drip therapy", "Hydration support", "Energy support", "Immunity support", "Beauty IV", "Recovery IV", "Vitamin shots", "Wellness optimization"]],
    ["Intimate Wellness", "Explore private, provider guided consultations focused on comfort, confidence, feminine wellness, and careful treatment planning.", "Intimate wellness begins with a private consultation to determine whether treatment, referral, education, or another care path is appropriate.", ["Feminine wellness", "Confidence support", "Comfort concerns", "Private, provider led care"], "Explore Intimate Wellness", "#intimate-wellness", "Request A Private Consultation", "#contact", "heart", ["Intimate wellness consultation", "Feminine wellness", "Vaginal tightening discussion"]],
    ["Treatment Assessment", "Not sure which service is right for you? Start with a treatment assessment. This helps you narrow down the best starting point based on your goals, concerns, and the type of result you are looking for.", "Your assessment result is not a final medical recommendation. It is a helpful starting point that can guide you toward the right consultation, service category, or booking path.", ["First time visitors", "Clients unsure what they need", "People comparing injectables", "People interested in IV therapy", "Anyone who wants provider guided direction before booking"], "Start Treatment Assessment", "#assessment", "Request A Phone Consultation", "#contact", "sparkle"],
    ["Memberships", "Memberships are designed for clients who want consistency, convenience, and a more structured approach to their aesthetic and wellness goals.", "If you plan to receive ongoing treatments, a membership may help you stay on track while making your care easier to maintain throughout the year.", ["Ongoing aesthetic care", "Wellness maintenance", "Clients who want consistency", "Clients planning multiple visits", "Long term treatment planning"], "View Memberships", "#memberships", "Ask About Membership Options", "#contact", "gem"]
  ];
  return `
    <section class="section-shell bg-ivory">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Explore Our Services</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Choose The Care That Fits Your Goals</h2>
          <p class="mt-4 leading-8">Our services are organized into clear categories so you can easily find the right starting point.</p>
        </div>
        <div class="mt-12 space-y-6">
          ${items.map((item, index) => `
            <article class="luxe-card grid gap-7 p-7 lg:grid-cols-[1fr_.9fr]">
              <div>
                <div class="icon-badge mb-5">${icon(item[8])}</div>
                <h3 class="font-serif text-4xl font-semibold text-navy"><a href="${item[5]}" class="transition hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne">${item[0]}</a></h3>
                <p class="mt-4 leading-8">${item[1]}</p>
                <p class="mt-3 text-sm leading-7">${item[2]}</p>
                <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a href="${item[5]}" class="btn btn-navy justify-center">${icon(item[8])} ${item[4]}</a>
                  <a href="${item[7]}" class="btn border border-navy/15 bg-white text-navy justify-center">${icon(item[7] === "#contact" ? "phone" : "arrow")} ${item[6]}</a>
                </div>
              </div>
              <div class="rounded-2xl border border-navy/10 bg-mist/75 p-5">
                ${item[9] ? `
                  <p class="eyebrow">Treatment Options</p>
                  <div class="mt-4 flex flex-wrap gap-2">
                    ${item[9].map((option) => `<span class="treatment-option-chip">${option}</span>`).join("")}
                  </div>
                ` : ""}
                <p class="eyebrow ${item[9] ? "mt-7" : ""}">Best For</p>
                <div class="mt-4 flex flex-wrap gap-2">
                  ${item[3].map((tag) => `<span class="rounded-full border border-navy/10 bg-white px-3 py-2 text-sm font-medium text-navy">${tag}</span>`).join("")}
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function servicesProviderCare() {
  const items = [
    ["Nurse Practitioner Led Care", "Your care is performed by a qualified medical provider.", "shield"],
    ["Certified Injector Expertise", "Injectable treatments are guided by training, anatomy, and precision.", "syringe"],
    ["Personalized Treatment Planning", "Your recommendations are based on your goals, features, history, and comfort level.", "calendar"],
    ["Concierge Convenience", "Receive aesthetic and wellness care in a private, comfortable setting.", "home"]
  ];
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Why Elite VitaMed</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Top Tier Care From A Nurse Practitioner and Certified Injector</h2>
          <p class="mt-5 leading-8">Choosing an aesthetic or wellness provider is about more than convenience. It is about trust, safety, education, and knowing your treatment is being guided by someone qualified to help you make the right decision.</p>
          <p class="mt-4 leading-8">Elite VitaMed combines clinical knowledge, certified injector training, and personalized care with the added comfort of mobile concierge appointments. You receive premium service without sacrificing quality, professionalism, or provider expertise.</p>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          ${items.map((item) => `
            <article class="rounded-2xl border border-navy/10 bg-mist/70 p-5">
              <div class="icon-badge mb-4">${icon(item[2])}</div>
              <h3 class="text-xl font-bold text-navy">${item[0]}</h3>
              <p class="mt-2 text-sm leading-6">${item[1]}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function servicesNextSteps() {
  const items = [
    ["Book Your Appointment", "Best if you already know the service you want and are ready to schedule.", "Book Now", "#contact", "calendar"],
    ["Start Treatment Assessment", "Best if you are interested but unsure which treatment path fits your goals.", "Start Assessment", "#assessment", "sparkle"],
    ["Request A Phone Consultation", "Best if you want to talk through your options before booking.", "Request A Phone Consultation", "#contact", "phone"]
  ];
  return `
    <section class="section-shell bg-mist">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <p class="eyebrow">Not Sure Where To Start?</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">3 Simple Ways To Move Forward</h2>
        </div>
        <div class="mt-10 grid gap-5 lg:grid-cols-3">
          ${items.map((item) => `
            <article class="luxe-card p-6">
              <div class="icon-badge mb-4">${icon(item[4])}</div>
              <h3 class="font-serif text-3xl font-semibold text-navy">${item[0]}</h3>
              <p class="mt-3 text-sm leading-7">${item[1]}</p>
              <a href="${item[3]}" class="btn btn-navy mt-6 justify-center">${icon(item[4])} ${item[2]}</a>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function servicesFaq() {
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <div>
          <p class="eyebrow">Frequently Asked Questions</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Questions Before Choosing A Service?</h2>
          <a href="#faq" class="btn btn-navy mt-6 justify-center">${icon("arrow")} View All FAQs</a>
        </div>
        ${faqList([
          ["How do I know which service is right for me?", "If you are unsure where to start, the treatment assessment can help guide you toward the right category. You can also request a phone consultation before booking."],
          ["Who performs the treatments?", "Services are performed by a Nurse Practitioner and certified injector, with care guided by clinical knowledge, training, and personalized treatment planning."],
          ["Can I book if I am not sure what I need?", "Yes. You can book a consultation or start with a treatment assessment to narrow down the best starting point."],
          ["Does Elite VitaMed offer mobile appointments?", "Yes. Elite VitaMed offers mobile or in home concierge care, giving clients a more private and convenient way to receive premium aesthetic and wellness services."],
          ["Are treatment assessment results final recommendations?", "No. Assessment results are a helpful starting point. Final recommendations are confirmed by the provider after reviewing your goals, history, and what is appropriate for you."]
        ])}
      </div>
    </section>
  `;
}

function servicesFinalCta() {
  return `
    <section class="bg-navy-deep px-4 py-16 text-white">
      <div class="mx-auto max-w-7xl rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 text-center sm:px-10">
        <p class="eyebrow">Your Next Step</p>
        <h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold sm:text-5xl">Ready To Choose The Right Treatment Path?</h2>
        <p class="mx-auto mt-4 max-w-3xl leading-8 text-white/70">Whether you are ready to book or still deciding where to start, Elite VitaMed makes the next step simple.</p>
        <div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a>
          <a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Treatment Assessment</a>
          <a href="#contact" class="btn border border-white/25 bg-white text-navy justify-center">${icon("phone")} Request A Phone Consultation</a>
        </div>
      </div>
    </section>
  `;
}

const treatmentCategoryPages = {
  "regenerative-aesthetics": {
    eyebrow: "Regenerative Aesthetics",
    title: "Support Natural Rejuvenation With A Personalized Treatment Path",
    copy: "Explore regenerative aesthetic options designed to support hair, skin, tissue quality, and long term aesthetic planning. Your provider will help determine which approach may be appropriate for your goals.",
    icon: "sparkle",
    options: ["PRP", "PRF", "Hair Restoration", "Skin Rejuvenation", "Collagen Stimulation Treatments"],
    bestFor: ["Hair thinning", "Skin quality", "Collagen support", "Natural rejuvenation", "Long term aesthetic planning"]
  },
  "skin-tightening": {
    eyebrow: "Skin and Tightening",
    title: "Explore Skin Texture, Firmness, and Tightening Options",
    copy: "Explore treatment options designed to support a smoother, tighter, and more refreshed appearance. Final recommendations depend on your concerns, goals, and provider evaluation.",
    icon: "shield",
    options: ["Neck Tightening", "Skin Laxity Treatments", "Radiofrequency", "Body Contouring, If Available"],
    bestFor: ["Loose skin", "Neck concerns", "Skin firmness", "Texture support", "Non surgical tightening goals"]
  },
  "iv-wellness": {
    eyebrow: "IV and Wellness",
    title: "Choose A Wellness Path Designed Around How You Feel",
    copy: "Explore IV drip therapy, vitamin shots, and wellness optimization options for hydration, energy, immunity, recovery, beauty, and overall wellness support.",
    icon: "droplet",
    options: ["IV Drip Therapy", "Hydration Support", "Energy Support", "Immunity Support", "Beauty IV", "Recovery IV", "Vitamin Shots", "Wellness Optimization"],
    bestFor: ["Low energy", "Dehydration", "Recovery", "Immunity support", "Beauty and glow", "General wellness support"],
    assessment: true
  },
  "intimate-wellness": {
    eyebrow: "Intimate Wellness",
    title: "Private, Provider Led Care Focused On Comfort and Confidence",
    copy: "Explore intimate wellness options designed to support confidence, comfort, and feminine wellness through a private, personalized care experience.",
    icon: "heart",
    options: ["Vaginal Tightening", "Feminine Rejuvenation", "Comfort Focused Wellness", "Confidence Focused Care"],
    bestFor: ["Feminine wellness", "Confidence support", "Comfort concerns", "Private, provider led care"]
  }
};

function treatmentCategoryPage(category) {
  return `
    ${shell({
      eyebrow: category.eyebrow,
      title: category.title,
      copy: category.copy,
      image: category.icon === "droplet" ? "iv" : "clinic",
      dark: true
    })}
    <section class="section-shell bg-white">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8">
        <div>
          <p class="eyebrow">Treatment Options</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Explore ${category.eyebrow}</h2>
          <p class="mt-4 max-w-3xl leading-8 text-ink/70">Use this category page as a starting point. Your provider will review your goals, health history, concerns, and candidacy before confirming a treatment plan.</p>
          <div class="mt-6 flex flex-wrap gap-2">
            ${category.options.map((option) => `<span class="treatment-option-chip">${option}</span>`).join("")}
          </div>
        </div>
        <aside class="rounded-[1.5rem] border border-navy/10 bg-mist p-6 sm:p-7">
          <p class="eyebrow">Best For</p>
          <div class="mt-4 flex flex-wrap gap-2">
            ${category.bestFor.map((item) => `<span class="treatment-best-chip">${item}</span>`).join("")}
          </div>
          <p class="mt-6 text-sm leading-7 text-ink/64">Final recommendations are confirmed after provider evaluation. Individual results and treatment suitability vary.</p>
        </aside>
      </div>
    </section>
    <section class="section-shell bg-ivory">
      <div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p class="eyebrow">Your Next Step</p>
        <h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold text-navy sm:text-5xl">Get Provider Guided Direction Before You Book</h2>
        <p class="mx-auto mt-4 max-w-3xl leading-8 text-ink/70">Book an appointment or request a phone consultation if you want help choosing the right starting point.</p>
        <div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a>
          ${category.assessment ? `<a href="#assessment" class="btn btn-navy justify-center">${icon("sparkle")} Start IV Drip Assessment</a>` : ""}
          <a href="#contact" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("phone")} Request A Phone Consultation</a>
        </div>
      </div>
    </section>
  `;
}

function contactHero() {
  return `
    <section class="hero-gradient -mt-[200px] overflow-hidden bg-navy-deep pt-[200px] text-white">
      ${particles()}
      <div class="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-20 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8 lg:pt-24">
        <div class="reveal">
          <p class="eyebrow">Contact Elite VitaMed</p>
          <h1 class="mt-4 max-w-3xl text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">Have Questions Before You Book? We're Here To Help.</h1>
          <div class="gold-rule mt-6"><span></span></div>
          <p class="hero-copy mt-6 max-w-2xl leading-8">Whether you are ready to schedule or still deciding which treatment is right for you, Elite VitaMed makes it easy to get provider led guidance before your next step.</p>
          <p class="hero-copy mt-4 max-w-2xl leading-7">Use the form below to request a phone consultation, ask a question, or get help choosing the right service. If you already know what you want, you can book your appointment directly.</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="${PLACEHOLDER_BOOKING_URL}" target="_blank" rel="noopener" data-integration-placeholder="booking" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a>
            <a href="#assessment" class="btn btn-navy border border-[#877b56] justify-center">${icon("sparkle")} Start Treatment Assessment</a>
          </div>
          <p class="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-soft-gold/85">${icon("shield")} Treatments are performed by a Nurse Practitioner and certified injector.</p>
        </div>
        <div class="relative reveal">
          ${luxeOrbit()}
          ${imageBox("wellness", "relative z-10 min-h-[31rem] rounded-[2rem] border border-champagne/30 shadow-luxe")}
        </div>
      </div>
    </section>
  `;
}

function contactOptions() {
  const items = [
    ["Request A Phone Consultation", "Best if you want to talk through your goals, ask questions, or get help deciding which treatment path makes the most sense.", "Request A Phone Consultation", "#contact-form", "phone-consultation", "phone"],
    ["Book Your Appointment", "Best if you already know which service you want and are ready to schedule.", "Book Your Appointment", PLACEHOLDER_BOOKING_URL, "", "calendar"],
    ["Start Treatment Assessment", "Best if you are interested but not sure whether you need injectables, IV therapy, wellness support, or a consultation first.", "Start Treatment Assessment", "#assessment", "", "sparkle"]
  ];
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <p class="eyebrow">Contact Options</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Choose The Best Way To Reach Us</h2>
        </div>
        <div class="mt-10 grid gap-5 lg:grid-cols-3">
          ${items.map((item, index) => `
            <article class="contact-option-card luxe-card p-6">
              <div class="icon-badge mb-4">${icon(item[5])}</div>
              <h3 class="font-serif text-3xl font-semibold text-navy">${item[0]}</h3>
              <p class="mt-3 text-sm leading-7">${item[1]}</p>
              <div class="contact-option-actions">
                <a href="${item[3]}" ${item[4] ? `data-contact-intent="${item[4]}"` : ""} ${index === 1 ? `target="_blank" rel="noopener" data-integration-placeholder="booking"` : ""} class="btn btn-navy justify-center">${icon(item[5])} ${item[2]}</a>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
  `;
}

function contactForm() {
  const inputClass = "mt-2 w-full rounded-xl border border-navy/15 bg-white px-4 py-3 outline-none transition focus:border-champagne";
  return `
    <section id="contact-form" class="section-shell bg-mist scroll-mt-36">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="luxe-card p-7 sm:p-9">
          <div data-contact-form-shell>
            <p class="eyebrow">Contact Elite VitaMed</p>
            <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Send Us A Message</h2>
            <p class="mt-4 max-w-3xl leading-8">Tell us what you are interested in and our team will follow up to help guide your next step.</p>
            <form class="mt-7 grid gap-4 sm:grid-cols-2" data-contact-form novalidate>
              <input type="hidden" name="request_type" value="general-question" />
              <label class="contact-field">First Name <span aria-hidden="true">*</span><input class="${inputClass}" name="first_name" autocomplete="given-name" /></label>
              <label class="contact-field">Last Name<input class="${inputClass}" name="last_name" autocomplete="family-name" /></label>
              <label class="contact-field">Phone Number<input class="${inputClass}" name="phone" inputmode="tel" autocomplete="tel" /></label>
              <label class="contact-field">Email Address<input class="${inputClass}" name="email" type="email" autocomplete="email" /></label>
              <label class="contact-field">Preferred Contact Method <span aria-hidden="true">*</span>
                <select class="${inputClass}" name="preferred_contact"><option value="">Select one</option><option>Phone call</option><option>Text message</option><option>Email</option></select>
              </label>
              <label class="contact-field">Treatment Interest <span aria-hidden="true">*</span>
                <select class="${inputClass}" name="treatment_interest"><option value="">Select one</option><option>Injectables</option><option>Neurotoxins</option><option>Dermal Fillers</option><option>Facial Balancing</option><option>IV Drips and Wellness</option><option>Memberships</option><option>Treatment Assessment</option><option>Financing Through Cherry</option><option>Not Sure Yet</option><option>Other</option></select>
              </label>
              <label class="contact-field sm:col-span-2">Best Time To Reach You<input class="${inputClass}" name="best_time" placeholder="Morning, afternoon, or evening" /></label>
              <label class="contact-field sm:col-span-2">Message<textarea class="${inputClass} min-h-32" name="message" placeholder="Tell us what you are considering."></textarea></label>
              <label class="flex items-start gap-3 text-sm leading-6 text-ink/70 sm:col-span-2">
                <input class="mt-1 h-4 w-4 accent-[#2c3e50]" type="checkbox" name="follow_up_consent" />
                <span>I agree to receive follow-up messages about my request. Final consent wording should be provider-reviewed before launch.</span>
              </label>
              <div class="sm:col-span-2" data-contact-errors aria-live="polite"></div>
              <button class="btn btn-navy justify-center sm:w-fit" type="submit">${icon("arrow")} Submit Request</button>
            </form>
          </div>
          <div class="hidden rounded-2xl border border-champagne/30 bg-white/85 p-7" data-contact-confirmation tabindex="-1">
            <div class="icon-badge mb-4">${icon("shield")}</div>
            <p class="eyebrow">Request Received</p>
            <h2 class="mt-3 font-serif text-4xl font-semibold text-navy">Thank You For Reaching Out</h2>
            <p class="mt-4 leading-8">Thank you for reaching out to Elite VitaMed. Our team received your message and will follow up to help guide your next step.</p>
            <button class="btn btn-navy mt-6 justify-center" type="button" data-contact-reset>${icon("arrow")} Send Another Request</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function contactProviderCare() {
  const items = [
    ["Provider Led Care", "Your care is performed by a qualified Nurse Practitioner and certified injector.", "shield"],
    ["Personalized Guidance", "Your next step is based on your goals, treatment history, comfort level, and what is appropriate for you.", "sparkle"],
    ["Concierge Convenience", "Elite VitaMed offers mobile or in home concierge care for a more private and convenient experience.", "home"],
    ["Clear Next Step", "You can book, request a phone consultation, or start a treatment assessment.", "calendar"]
  ];
  return `
    <section class="section-shell bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Why Contact Elite VitaMed?</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Get Guidance Before You Choose Your Treatment</h2>
          <p class="mt-5 leading-8">Choosing the right aesthetic or wellness treatment can feel overwhelming, especially if you are not sure where to start. Elite VitaMed offers provider led care performed by a Nurse Practitioner and certified injector, so you can feel more confident before moving forward.</p>
          <p class="mt-4 leading-8">Whether you are interested in neurotoxins, filler, facial balancing, IV therapy, wellness support, or memberships, our goal is to help you understand your options and choose the path that fits your goals.</p>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          ${items.map((item) => `<article class="rounded-2xl border border-navy/10 bg-mist/70 p-5"><div class="icon-badge mb-4">${icon(item[2])}</div><h3 class="text-xl font-bold text-navy">${item[0]}</h3><p class="mt-2 text-sm leading-6">${item[1]}</p></article>`).join("")}
        </div>
      </div>
    </section>
  `;
}

function contactServiceArea() {
  return `<section class="section-shell bg-ivory"><div class="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8"><div><p class="eyebrow">Service Area</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Mobile Concierge Care In New Hampshire</h2><p class="mt-4 max-w-3xl leading-8">Elite VitaMed offers mobile or in home aesthetic and wellness services for clients in New Hampshire and surrounding areas.</p><p class="mt-3 text-sm leading-7">If you are unsure whether you are within the service area, send a message and our team can confirm availability.</p></div><div class="rounded-2xl border border-champagne/30 bg-white p-6 text-navy shadow-sm"><div class="icon-badge mb-4">${icon("home")}</div><p class="font-bold">Serving New Hampshire and surrounding areas.</p></div></div></section>`;
}

function contactPhoneConsult() {
  return `<section class="section-shell bg-mist"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p class="eyebrow">Prefer To Talk First?</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Request A Phone Consultation Before Booking</h2><p class="mt-4 max-w-4xl leading-8">If you are interested in treatment but have questions, a phone consultation can help you feel more confident before scheduling. This is a good option if you are unsure what you need, want to compare services, or want help choosing the right starting point.</p><div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="#contact-form" data-contact-intent="phone-consultation" class="btn btn-navy justify-center">${icon("phone")} Request A Phone Consultation</a><a href="#assessment" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("sparkle")} Start Treatment Assessment</a></div></div></section>`;
}

function contactAssessment() {
  return `<section class="section-shell bg-white"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p class="eyebrow">Not Sure What You Need?</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Start With A Treatment Assessment</h2><p class="mt-4 max-w-4xl leading-8">If you know you want to look or feel better but are not sure which service fits your goals, start with a treatment assessment. This can help guide you toward injectables, IV therapy, wellness support, or a consultation first.</p><div class="mt-6 flex flex-wrap gap-2">${["Injectable Treatment Assessment","Full Treatment Assessment","IV Drip Assessment"].map(item=>`<span class="rounded-full border border-navy/10 bg-mist px-4 py-2 text-sm font-bold text-navy">${item}</span>`).join("")}</div><a href="#assessment" class="btn btn-navy mt-7 justify-center">${icon("sparkle")} Start Treatment Assessment</a></div></section>`;
}

function contactFinancing() {
  return `<section class="section-shell bg-mist"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p class="eyebrow">Financing Available</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Ask About Cherry Financing</h2><p class="mt-4 max-w-4xl leading-8">Elite VitaMed offers financing through Cherry, making it easier for eligible clients to move forward with aesthetic and wellness treatments.</p><p class="mt-3 max-w-4xl text-sm leading-7">If cost is one of the reasons you are waiting to book, ask about Cherry financing. Eligible clients may be able to split their treatment investment into flexible payments instead of paying everything upfront.</p><div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="${PLACEHOLDER_CHERRY_URL}" target="_blank" rel="noopener" data-integration-placeholder="cherry" class="btn btn-navy justify-center">${icon("gem")} Apply For Cherry Financing</a><a href="#contact-form" data-contact-intent="general-question" class="btn btn-gold justify-center">${icon("phone")} Ask A Question</a></div><p class="mt-5 text-xs leading-6">Financing is offered through Cherry. Approval, payment plans, and eligibility are subject to Cherry's terms.</p></div></section>`;
}

function contactReviews() {
  return `<section class="section-shell bg-white"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Client Confidence</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Trusted For Provider Led Care and A Premium Client Experience</h2><p class="mt-4 leading-8">Clients choose Elite VitaMed because they want care that feels personal, professional, and guided by someone they can trust.</p><div class="mt-6 text-2xl tracking-[.18em] text-champagne">★★★★★</div><p class="mt-2 text-sm font-bold text-navy">Rated [X.X] stars on Google</p></div><div class="mt-9 grid gap-5 lg:grid-cols-3">${["[Insert Google review here.]","[Insert Google review here.]","[Insert Google review here.]"].map(item=>`<article class="luxe-card p-6"><p class="text-lg tracking-[.12em] text-champagne">★★★★★</p><p class="mt-4 font-serif text-2xl leading-8 text-navy">"${item}"</p></article>`).join("")}</div><div class="mt-8 text-center"><a href="${PLACEHOLDER_REVIEWS_URL}" target="_blank" rel="noopener" data-integration-placeholder="reviews" class="btn btn-navy justify-center">${icon("users")} Read More Google Reviews</a></div></div></section>`;
}

function contactFaq() {
  return `<section class="section-shell bg-ivory"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><p class="eyebrow">Frequently Asked Questions</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Contact Questions</h2></div>${faqList([["What should I do if I am not sure what treatment I need?","Start with the Treatment Assessment or request a phone consultation. Both options are designed to help you choose the right starting point before booking."],["Can I ask questions before booking?","Yes. You can send a message or request a phone consultation before scheduling an appointment."],["Who performs the treatments?","Treatments are performed by a Nurse Practitioner and certified injector."],["Does Elite VitaMed offer mobile appointments?","Yes. Elite VitaMed offers mobile or in home concierge aesthetic and wellness care in New Hampshire and surrounding areas."],["Can I book directly from this page?","Yes. If you already know what service you want, you can use the Book Your Appointment button to schedule."],["Can I ask about financing?","Yes. Elite VitaMed offers financing through Cherry for eligible clients and services."]])}</div></section>`;
}

function contactFinalCta() {
  return `<section class="bg-navy-deep px-4 py-16 text-white"><div class="mx-auto max-w-7xl rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 text-center sm:px-10"><p class="eyebrow">Your Next Step</p><h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold sm:text-5xl">Ready To Take The Next Step?</h2><p class="mx-auto mt-4 max-w-3xl leading-8 text-white/70">Book your appointment, request a phone consultation, or start with a treatment assessment if you are not sure where to begin.</p><div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"><a href="${PLACEHOLDER_BOOKING_URL}" target="_blank" rel="noopener" data-integration-placeholder="booking" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a><a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Treatment Assessment</a><a href="#contact-form" data-contact-intent="phone-consultation" class="btn border border-white/25 bg-white text-navy justify-center">${icon("phone")} Request A Phone Consultation</a></div></div></section>`;
}

function aboutPage() {
  const values = [
    ["Quality First", "Your care is performed by a qualified Nurse Practitioner and certified injector.", "shield"],
    ["Personalized Planning", "Your treatment path is based on your goals, anatomy, comfort level, and treatment history.", "calendar"],
    ["Natural Looking Results", "The focus is helping you look refreshed, balanced, and confident, not overdone.", "sparkle"],
    ["Education Before Treatment", "You should understand your options before making a decision.", "users"]
  ];
  const differences = [
    ["Nurse Practitioner Led Care", "Treatments are performed by a qualified medical provider.", "shield"],
    ["Certified Injector Expertise", "Injectable treatments are guided by training, facial anatomy, precision, and experience.", "syringe"],
    ["Mobile Concierge Convenience", "Receive care in a private and comfortable setting without the stress of a traditional visit.", "home"],
    ["Personalized Recommendations", "Your care plan is built around your goals, comfort level, and what is appropriate for you.", "calendar"],
    ["Clear Next Steps", "If you are unsure what you need, you can start with a Treatment Assessment or request a phone consultation before booking.", "arrow"]
  ];
  const treatments = [
    ["Injectables", "Botox or neurotoxins, dermal fillers, Sculptra, Radiesse, PDO threads, facial balancing, and full face refresh options designed to support natural looking results.", "syringe"],
    ["Regenerative Aesthetics", "PRP, PRF, hair restoration, skin rejuvenation, and collagen stimulation treatments designed to support natural rejuvenation and long term aesthetic goals.", "sparkle"],
    ["Skin and Tightening", "Treatment options for skin laxity, neck tightening, texture support, and non surgical tightening goals.", "shield"],
    ["IV and Wellness", "IV drip therapy, vitamin shots, hydration support, energy support, immunity support, beauty, recovery, and wellness optimization.", "droplet"],
    ["Intimate Wellness", "Private, provider led care designed to support feminine wellness, comfort, confidence, and intimate wellness goals.", "heart"]
  ];
  return `
    <section class="hero-gradient -mt-[200px] overflow-hidden bg-navy-deep pt-[200px] text-white">
      ${particles()}
      <div class="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-20 sm:px-6 lg:grid-cols-[1fr_.9fr] lg:px-8 lg:pt-24">
        <div class="reveal">
          <p class="eyebrow">About Elite VitaMed</p>
          <h1 class="mt-4 max-w-3xl text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">Provider Led Aesthetic and Wellness Care, Built Around You</h1>
          <div class="gold-rule mt-6"><span></span></div>
          <p class="hero-copy mt-6 max-w-2xl leading-8">Elite VitaMed provides premium injectable treatments, IV drips, wellness care, and advanced aesthetic treatments performed by a Nurse Practitioner and certified injector.</p>
          <p class="hero-copy mt-4 max-w-2xl leading-7">Our goal is to help you look refreshed, feel confident, and understand your options before moving forward with treatment. With mobile and in home concierge appointments available, Elite VitaMed brings top tier aesthetic and wellness care to you without compromising quality, safety, or personalization.</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a>
            <a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Treatment Assessment</a>
          </div>
          <p class="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-soft-gold/85">${icon("shield")} Care performed by a Nurse Practitioner and certified injector.</p>
        </div>
        <div class="relative reveal">
          ${luxeOrbit()}
          ${imageBox("tiana", "relative z-10 min-h-[24rem] rounded-[2rem] border border-champagne/30 shadow-luxe lg:min-h-[31rem]")}
        </div>
      </div>
    </section>
    <section class="section-shell bg-white">
      <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
        <div>
          <p class="eyebrow">Meet Your Provider</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">Care Led By A Nurse Practitioner and Certified Injector</h2>
          <p class="mt-5 leading-8 text-ink/70">Tiana founded Elite VitaMed to give clients a more personal, thoughtful, and convenient way to receive aesthetic and wellness care.</p>
          <p class="mt-4 leading-8 text-ink/70">As a Nurse Practitioner and certified injector, Tiana brings clinical knowledge, advanced training, and a personalized approach to every treatment. Her focus is helping each client feel informed, comfortable, and confident before choosing the right treatment path.</p>
          <p class="mt-4 leading-8 text-ink/70">Every client has different goals, anatomy, treatment history, and comfort levels. That is why Elite VitaMed does not take a one size fits all approach. Each recommendation is guided by your desired outcome, your features, your wellness goals, and what is appropriate for you.</p>
          <p class="mt-4 leading-8 text-ink/70">The goal is not to change who you are. The goal is to help you look refreshed, feel supported, and move forward with confidence.</p>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#contact" class="btn btn-navy justify-center">${icon("phone")} Book A Consultation</a>
            <a href="#assessment" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("sparkle")} Start Treatment Assessment</a>
          </div>
        </div>
        <div>${imageBox("tiana", "rounded-[1.5rem] shadow-luxe")}</div>
      </div>
    </section>
    <section class="section-shell bg-mist">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Our Approach</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Natural Looking Results Start With A Thoughtful Plan</h2>
          <p class="mt-4 leading-8 text-ink/68">Aesthetic and wellness care should never feel rushed, confusing, or overly generic. At Elite VitaMed, every treatment starts with understanding what you want to improve, how you want to feel, and what kind of result you are hoping for.</p>
          <p class="mt-3 leading-8 text-ink/68">Whether you are interested in Botox or neurotoxins, dermal fillers, facial balancing, IV drips, regenerative aesthetics, skin tightening, or intimate wellness, your care should feel clear, comfortable, and personalized.</p>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          ${values.map((item) => `
            <article class="luxe-card p-7">
              <div class="icon-badge mb-5">${icon(item[2])}</div>
              <h3 class="font-serif text-3xl font-semibold text-navy">${item[0]}</h3>
              <p class="mt-3 text-sm leading-7 text-ink/66">${item[1]}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="section-shell bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Why Clients Choose Elite VitaMed</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Premium Care With The Privacy and Convenience Of Concierge Appointments</h2>
          <p class="mt-4 leading-8 text-ink/68">Elite VitaMed combines provider led aesthetic and wellness care with a more private, convenient experience. This is not a shortcut version of care. It is premium care delivered in a way that better fits your life.</p>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          ${differences.map((item) => `<article class="rounded-2xl border border-navy/10 bg-mist/70 p-5"><div class="icon-badge mb-4">${icon(item[2])}</div><h3 class="font-serif text-2xl font-semibold text-navy">${item[0]}</h3><p class="mt-2 text-sm leading-6 text-ink/65">${item[1]}</p></article>`).join("")}
        </div>
      </div>
    </section>
    <section class="section-shell bg-ivory">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center"><p class="eyebrow">What We Offer</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Aesthetic and Wellness Treatments Designed Around Your Goals</h2><p class="mt-4 leading-8 text-ink/68">Elite VitaMed offers a range of provider led treatments designed to support confidence, wellness, and long term care planning.</p></div>
        <div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          ${treatments.map((item) => `<article class="luxe-card p-6"><div class="icon-badge mb-4">${icon(item[2])}</div><h3 class="font-serif text-3xl font-semibold text-navy">${item[0]}</h3><p class="mt-3 text-sm leading-7 text-ink/66">${item[1]}</p></article>`).join("")}
        </div>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"><a href="#services" class="btn btn-navy justify-center">${icon("arrow")} View Treatments</a><a href="#assessment" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("sparkle")} Start Treatment Assessment</a></div>
      </div>
    </section>
    ${homeConcierge()}
    ${homeAssessment()}
    ${homeResults()}
    ${homeReviews()}
    ${homeFinancing()}
    ${homeFaq()}
    ${homeFinalCta()}
  `;
}

function assessmentPage() {
  const paths = [
    ["Injectable Treatment Assessment", "A helpful starting point if you are considering neurotoxins, dermal fillers, facial balancing, or a more complete injectable plan.", ["Fine lines and wrinkles", "Volume or facial balance", "A refreshed, natural looking result"], "syringe", "injectables"],
    ["Full Treatment Assessment", "A broad starting point if you know you want to look or feel better but are not sure which service category fits your goals.", ["Aesthetic and wellness goals", "First time treatment questions", "Help choosing where to begin"], "sparkle", "assessment"],
    ["IV Drip Assessment", "A helpful starting point if you are interested in hydration, energy, immunity, beauty, recovery, or general wellness support.", ["Hydration and recovery", "Energy and wellness support", "Beauty and glow goals"], "droplet", "iv"]
  ];
  return `
    ${shell({
      eyebrow: "Treatment Assessment",
      title: "Not Sure What To Book? Start With A Guided Treatment Assessment",
      copy: "If you are interested in aesthetic or wellness care but are not sure which treatment path fits your goals, the Elite VitaMed assessment can help you choose a clear starting point before booking.",
      image: "wellness"
    })}
    <section class="section-shell bg-white">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Choose Your Starting Point</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">A Simple Way To Narrow Down Your Next Step</h2>
          <p class="mt-4 leading-8 text-ink/68">You do not need to know the exact service name before getting started. Choose the path that best matches what you are considering, then request a consultation to confirm your next step.</p>
        </div>
        <div class="mt-10 grid gap-5 lg:grid-cols-3">
          ${paths.map((path) => `
            <article class="luxe-card flex flex-col overflow-hidden">
              ${imageBox(path[4], "min-h-44")}
              <div class="flex flex-1 flex-col p-7">
                <div class="icon-badge mb-5">${icon(path[3])}</div>
                <h3 class="font-serif text-3xl font-semibold text-navy">${path[0]}</h3>
                <p class="mt-4 text-sm leading-7 text-ink/66">${path[1]}</p>
                <ul class="mt-6 space-y-3 text-sm text-ink/75">
                  ${path[2].map((item) => `<li class="flex gap-2">${icon("sparkle", "mt-1 text-champagne")} <span>${item}</span></li>`).join("")}
                </ul>
                <a href="#contact" class="btn btn-navy mt-7 justify-center">${icon("arrow")} Start This Assessment</a>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
    <section class="section-shell bg-mist">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div>
          <p class="eyebrow">What To Expect</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">Direction Before You Book</h2>
          <p class="mt-4 leading-8 text-ink/68">Your assessment result is a helpful starting point, not a final medical recommendation. Your provider will confirm the right plan after reviewing your goals, health history, candidacy, comfort level, and what is appropriate for you.</p>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          ${[
            ["Share Your Goals", "Start with the concern or result you would like to explore.", "users"],
            ["Find A Starting Point", "Use the guided path to narrow down the most relevant category.", "sparkle"],
            ["Confirm Your Plan", "Your provider evaluates what is appropriate before treatment.", "shield"]
          ].map((item) => `
            <article class="rounded-2xl border border-navy/10 bg-white/85 p-5 shadow-sm">
              <div class="icon-badge mb-4">${icon(item[2])}</div>
              <h3 class="text-xl font-bold text-navy">${item[0]}</h3>
              <p class="mt-2 text-sm leading-6 text-ink/65">${item[1]}</p>
            </article>
          `).join("")}
        </div>
      </div>
    </section>
    ${conversionBand("Would You Rather Talk First?", "Request a phone consultation if you have questions, want to compare options, or would like help choosing the best place to begin.")}
  `;
}

function membershipsPage() {
  return `
    ${shell({
      eyebrow: "Memberships",
      title: "A More Consistent Approach To Your Aesthetic and Wellness Goals",
      copy: "Elite VitaMed membership options are being prepared for clients who want a more structured approach to ongoing aesthetic and wellness care. Final benefits and pricing will be shared once confirmed.",
      image: "clinic"
    })}
    <section class="section-shell bg-white">
      <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
        <div>
          <p class="eyebrow">Membership Interest</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">Stay Connected As Membership Details Are Finalized</h2>
          <p class="mt-5 leading-8 text-ink/70">Memberships are intended for clients who value consistency, convenience, and a more structured approach to aesthetic or wellness care throughout the year.</p>
          <p class="mt-4 leading-8 text-ink/70">Because membership benefits and pricing are still being confirmed, the best next step is to send an inquiry. Elite VitaMed can help you decide whether a membership conversation, treatment assessment, or appointment request is the right place to begin.</p>
          <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#contact" class="btn btn-navy justify-center">${icon("gem")} Ask About Memberships</a>
            <a href="#assessment" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("sparkle")} Start Treatment Assessment</a>
          </div>
        </div>
        <article class="luxe-card border-champagne/45 p-8 shadow-gold">
          <div class="icon-badge mb-5">${icon("gem")}</div>
          <p class="eyebrow">Details Coming Soon</p>
          <h3 class="mt-3 font-serif text-4xl font-semibold text-navy">Membership Options In Development</h3>
          <p class="mt-4 text-sm leading-7 text-ink/66">Final plan names, benefits, eligibility details, and pricing will be added after approval.</p>
          <ul class="mt-6 space-y-3 text-sm text-ink/75">
            ${[
              "Ask whether a membership may fit your goals.",
              "Request a phone consultation before booking.",
              "Start with an assessment if you are not sure what you need."
            ].map((item) => `<li class="flex gap-2">${icon("sparkle", "mt-1 text-champagne")} <span>${item}</span></li>`).join("")}
          </ul>
          <a href="#contact" class="btn btn-gold mt-7 w-full justify-center">${icon("phone")} Send A Membership Inquiry</a>
        </article>
      </div>
    </section>
    <section class="section-shell bg-mist">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Choose Your Next Step</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Begin With The Path That Matches Your Questions</h2>
        </div>
        <div class="mt-10 grid gap-5 md:grid-cols-3">
          ${[
            ["Ask About Memberships", "Send a message if you want to hear about membership options as details are finalized.", "#contact", "gem"],
            ["Request A Phone Consultation", "Talk through your goals and questions before choosing a treatment or membership path.", "#contact", "phone"],
            ["Start Treatment Assessment", "Use the assessment if you are interested in care but are not sure what to explore first.", "#assessment", "sparkle"]
          ].map((item) => `
            <a href="${item[2]}" class="luxe-card group block p-7 transition hover:-translate-y-1 hover:shadow-luxe">
              <div class="icon-badge mb-5">${icon(item[3])}</div>
              <h3 class="font-serif text-3xl font-semibold text-navy">${item[0]}</h3>
              <p class="mt-3 text-sm leading-7 text-ink/66">${item[1]}</p>
              <span class="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-champagne">Choose This Path ${icon("arrow")}</span>
            </a>
          `).join("")}
        </div>
      </div>
    </section>
    ${conversionBand("Questions About Memberships?", "Send an inquiry or request a phone consultation. Final membership details will be shared once they are confirmed.")}
  `;
}

const faqGroups = [
  ["General Questions", [
    ["What is Elite VitaMed?", "Elite VitaMed is a provider led aesthetic and wellness brand offering premium treatments such as injectables, IV drips, wellness support, regenerative aesthetics, skin and tightening treatments, and intimate wellness services. Care is performed by a Nurse Practitioner and certified injector, with mobile or in home concierge appointments available."],
    ["Who performs the treatments?", "Treatments are performed by a Nurse Practitioner and certified injector. Care is guided by clinical knowledge, training, personalized planning, and the client's goals."],
    ["What makes Elite VitaMed different?", "Elite VitaMed combines top tier provider led care with the privacy and convenience of mobile concierge appointments. The focus is not just convenience, it is high quality aesthetic and wellness care performed with professionalism, education, and personalized recommendations."],
    ["What treatments does Elite VitaMed offer?", "Elite VitaMed offers treatment categories including injectables, regenerative aesthetics, skin and tightening, IV and wellness, and intimate wellness. Specific treatment options may include Botox or neurotoxins, dermal fillers, Sculptra, Radiesse, PDO threads, facial balancing, IV drip therapy, vitamin shots, PRP, PRF, hair restoration, skin rejuvenation, neck tightening, and feminine wellness services."],
    ["What if I do not know what treatment I need?", "Start with the Treatment Assessment. It is designed to help guide you toward the right starting point based on your goals, concerns, and the type of result you are looking for. You can also request a phone consultation if you would rather speak with someone before booking."]
  ]],
  ["Treatment Assessment", [
    ["What is the Treatment Assessment?", "The Treatment Assessment is a short questionnaire that helps guide you toward a possible treatment path. It can help you understand whether your goals may align with injectables, IV and wellness, skin and tightening, regenerative aesthetics, intimate wellness, or a consultation first approach."],
    ["Is the Treatment Assessment a final treatment recommendation?", "No. Your assessment result is a helpful starting point, not a final medical recommendation. Final treatment recommendations are confirmed by the provider after reviewing your goals, treatment history, anatomy, comfort level, and what is appropriate for you."],
    ["Which assessment should I take?", "If you are interested in Botox, filler, facial balancing, or a full face refresh, start with the Injectable Treatment Assessment. If you are unsure which category fits your goals, start with the Full Treatment Assessment. If you are interested in hydration, energy, immunity, recovery, beauty, or wellness support, start with the IV Drip Assessment."],
    ["Do I have to book after taking the assessment?", "No. After your result, you can book an appointment, request a phone consultation, or wait until you are ready."],
    ["Will someone follow up after I take the assessment?", "Yes. If you submit your information and do not book right away, the Elite VitaMed team may follow up to answer questions and help guide your next step."]
  ]],
  ["Injectables", [
    ["What injectable treatments are available?", "Elite VitaMed offers injectable treatment options that may include Botox or neurotoxins, dermal fillers, Sculptra, Radiesse, PDO threads, facial balancing, non surgical face lift options, and injectable consultations."],
    ["How do I know if I need Botox or filler?", "Botox or neurotoxins are often used for expression related lines, while dermal fillers are commonly used for volume, contour, and facial structure. If you are unsure, the Injectable Treatment Assessment or a consultation can help guide you toward the right starting point."],
    ["What are neurotoxins used for?", "Neurotoxins may be used to address concerns such as forehead lines, frown lines, crow's feet, brow lift goals, bunny lines, lip flip, gummy smile, chin dimpling, jawline concerns, masseter or TMJ related concerns, neck bands, Nefertiti Lift, and hyperhidrosis. Final recommendations depend on provider evaluation."],
    ["What are dermal fillers used for?", "Dermal fillers may be used to support volume, shape, contour, and facial balance. Common areas may include lips, cheeks, chin, jawline, under eyes, and overall facial balancing. Your provider will determine what is appropriate for your goals."],
    ["What is facial balancing?", "Facial balancing is a personalized approach that looks at the face as a whole instead of focusing on only one area. It may involve discussing proportions, volume, structure, symmetry, and natural looking refinement."],
    ["What is Sculptra?", "Sculptra is often discussed as a collagen support treatment option for clients who want gradual, natural looking improvement over time. Whether it is appropriate depends on your goals, history, and provider evaluation."],
    ["What is Radiesse?", "Radiesse is commonly discussed as an injectable option for structure, contour, and collagen stimulating support. Your provider can determine whether Radiesse fits your goals during a consultation."],
    ["What are PDO threads?", "PDO threads may be discussed for clients interested in subtle lifting or skin support without surgery. Candidacy depends on your anatomy, goals, and provider recommendation."],
    ["Will injectable results look natural?", "The goal at Elite VitaMed is to support refreshed, balanced, natural looking results. Every injectable plan is based on your goals, anatomy, comfort level, treatment history, and what is appropriate for you."],
    ["Can I book injectables if I am not sure what I need?", "Yes. You can book a consultation, request a phone consultation, or start with the Injectable Treatment Assessment before choosing a specific treatment."]
  ]],
  ["IV and Wellness", [
    ["What IV and wellness treatments are available?", "Elite VitaMed offers IV and wellness options that may include IV drip therapy, hydration support, energy support, immunity support, beauty IV, recovery IV, vitamin shots, and wellness optimization."],
    ["How do I know which IV drip is right for me?", "The IV Drip Assessment can help guide you toward a starting point based on whether you are looking for hydration, energy, immunity, beauty, recovery, or general wellness support."],
    ["What can IV drip therapy support?", "IV drip therapy may support goals such as hydration, energy, recovery, immunity, beauty, glow, and general wellness. The right option depends on your needs and provider guidance."],
    ["What are vitamin shots?", "Vitamin shots are wellness injections that may be used to support certain wellness goals. Your provider can help determine whether a vitamin shot is appropriate for you."],
    ["Can I book IV therapy at home?", "Yes. Elite VitaMed offers mobile or in home concierge care, depending on availability and service area."]
  ]],
  ["Regenerative Aesthetics", [
    ["What is regenerative aesthetics?", "Regenerative aesthetics refers to treatment options designed to support natural rejuvenation, skin quality, hair restoration, collagen support, and long term aesthetic goals."],
    ["What treatments are included under regenerative aesthetics?", "Regenerative aesthetics may include PRP, PRF, hair restoration, skin rejuvenation, and collagen stimulation treatments."],
    ["Who is regenerative aesthetics best for?", "This category may be a fit for clients interested in natural rejuvenation, hair thinning support, skin quality improvement, collagen support, or long term aesthetic planning."],
    ["Are regenerative treatments available now?", "Availability may depend on the current service menu and treatment launch schedule. Contact Elite VitaMed or request a consultation to confirm what is currently available."]
  ]],
  ["Skin and Tightening", [
    ["What are skin and tightening treatments?", "Skin and tightening treatments are designed to support concerns such as skin texture, firmness, laxity, neck concerns, and non surgical tightening goals."],
    ["What treatments are included under skin and tightening?", "This category may include skin rejuvenation, neck tightening, skin laxity treatments, radiofrequency, and body contouring if available."],
    ["Who is skin tightening best for?", "Skin tightening may be a fit for clients concerned with loose skin, neck firmness, texture, laxity, or non surgical tightening goals. Candidacy depends on provider evaluation."]
  ]],
  ["Intimate Wellness", [
    ["What is intimate wellness?", "Intimate wellness refers to private, provider led treatments focused on feminine wellness, comfort, confidence, and overall intimate health support."],
    ["What treatments are included under intimate wellness?", "This category may include vaginal tightening, feminine rejuvenation, comfort focused wellness, and confidence focused care."],
    ["Is intimate wellness private?", "Yes. Elite VitaMed's approach is designed to be private, respectful, professional, and guided by provider evaluation."]
  ]],
  ["Mobile Concierge Care", [
    ["Does Elite VitaMed offer mobile appointments?", "Yes. Elite VitaMed offers mobile or in home concierge aesthetic and wellness care in New Hampshire and surrounding areas, depending on availability and service area."],
    ["Does mobile care mean lower quality?", "No. Mobile concierge care is simply a more private and convenient way to receive premium provider led treatment. Your care is still performed by a Nurse Practitioner and certified injector."],
    ["Where are mobile appointments available?", "Elite VitaMed serves New Hampshire and surrounding areas. If you are unsure whether you are within the service area, contact the team to confirm availability."],
    ["What should I expect from a mobile concierge appointment?", "After booking, you will receive appointment details, preparation instructions, and what to expect. The goal is to make your experience feel private, convenient, and professionally guided."],
    ["Can I request a phone consultation before a mobile appointment?", "Yes. You can request a phone consultation before booking if you have questions or need help choosing the right treatment path."]
  ]],
  ["Memberships", [
    ["What are Elite VitaMed memberships?", "Memberships are designed for clients who want ongoing aesthetic and wellness care with a more structured approach to planning, consistency, and long term support."],
    ["Who are memberships best for?", "Memberships may be a good fit if you want to maintain results, plan treatments ahead of time, receive ongoing support, or stay consistent with aesthetic and wellness goals."],
    ["Do I need to know exactly what treatments I want before joining?", "No. You can request a membership consultation or start with a treatment assessment to better understand which services may fit your goals."],
    ["Can memberships be used for injectables or IV therapy?", "Membership eligibility and included services depend on the specific membership option. The Elite VitaMed team can confirm what is included before you join."],
    ["Can I ask about memberships before booking?", "Yes. You can request a membership consultation or send a message to learn more."]
  ]],
  ["Financing", [
    ["Does Elite VitaMed offer financing?", "Yes. Elite VitaMed offers financing through Cherry for eligible clients and services."],
    ["How does Cherry financing work?", "Cherry financing allows eligible clients to split their treatment investment into flexible payments instead of paying everything upfront."],
    ["What can Cherry financing be used for?", "Cherry financing may be available for qualifying aesthetic, wellness, and treatment planning services. Eligibility depends on Cherry's terms and approval."],
    ["Can I apply before booking?", "Yes. You can apply for Cherry financing before booking to understand your available payment options."],
    ["Is approval guaranteed?", "No. Financing is offered through Cherry. Approval, payment plans, and eligibility are subject to Cherry's terms."]
  ]],
  ["Booking and Appointments", [
    ["How do I book an appointment?", "You can book directly using the Book Your Appointment button, request a phone consultation, or start with a Treatment Assessment if you are not sure which service to choose."],
    ["Can I book if I am not sure what I need?", "Yes. You can book a consultation or start with the Treatment Assessment first. If you are unsure, requesting a phone consultation is also a good option."],
    ["What happens after I book?", "After booking, you will receive appointment details and any necessary preparation instructions. The team may also follow up to confirm details or answer questions."],
    ["What if I need to reschedule?", "Contact Elite VitaMed as soon as possible if you need to reschedule. The team can help you find another appointment time based on availability."],
    ["Can I request someone to call me?", "Yes. You can request a phone consultation or submit a contact form and the team can follow up."],
    ["What if I clicked booking but did not finish?", "You can return to the booking page at any time. The team may also follow up to help answer questions or guide you toward the right next step."]
  ]],
  ["Safety and Results", [
    ["Are results guaranteed?", "No. Individual results vary. Final outcomes depend on many factors including anatomy, treatment history, lifestyle, goals, and provider recommendation."],
    ["How do I know if I am a candidate?", "Candidacy depends on your goals, medical history, treatment history, anatomy, and what is appropriate for you. Your provider will help determine this during consultation or appointment review."],
    ["Is there downtime?", "Downtime depends on the treatment. Some treatments may have little to no downtime, while others may involve temporary swelling, redness, tenderness, or aftercare instructions. Your provider will explain what to expect."],
    ["What should I do before treatment?", "Preparation depends on the service you are receiving. After booking, you will receive any relevant instructions. You can also ask questions before your appointment."],
    ["What should I do after treatment?", "Aftercare depends on the treatment. Your provider will give you instructions based on the service performed and your individual needs."],
    ["Can I combine treatments?", "In some cases, combining treatments may be appropriate. Your provider can help determine the best plan based on your goals, safety, timing, and what is appropriate for you."]
  ]]
];

function faqPage() {
  const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `
    <section class="hero-gradient -mt-[200px] overflow-hidden bg-navy-deep pt-[200px] text-white">
      ${particles()}
      <div class="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pt-24">
        <div class="reveal max-w-4xl">
          <p class="eyebrow">Frequently Asked Questions</p>
          <h1 class="mt-4 text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">Questions Before You Book? Start Here.</h1>
          <div class="gold-rule mt-6"><span></span></div>
          <p class="hero-copy mt-6 max-w-3xl leading-8">Find answers about Elite VitaMed treatments, mobile concierge care, treatment assessments, financing, memberships, booking, and what to expect before your appointment.</p>
          <p class="hero-copy mt-4 max-w-3xl leading-7">If you are not sure which treatment is right for you, you can start with a Treatment Assessment or request a phone consultation. Every treatment is performed by a Nurse Practitioner and certified injector, with recommendations guided by your goals, history, and what is appropriate for you.</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#assessment" class="btn btn-gold justify-center">${icon("sparkle")} Start Treatment Assessment</a>
            <a href="#contact" class="btn btn-ghost justify-center">${icon("calendar")} Book Your Appointment</a>
          </div>
          <p class="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-soft-gold/85">${icon("shield")} Provider led care performed by a Nurse Practitioner and certified injector.</p>
        </div>
      </div>
    </section>
    <section class="section-shell bg-ivory">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">FAQ Categories</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Find The Answers You Need</h2>
          <p class="mt-4 leading-8 text-ink/68">Browse by topic or open any question below. Final treatment recommendations are always confirmed by the provider.</p>
        </div>
        <nav class="faq-category-nav mt-9 flex flex-wrap justify-center gap-2" aria-label="FAQ categories">
          ${faqGroups.map(([title]) => `<a href="#faq" data-faq-target="faq-${slug(title)}">${title}</a>`).join("")}
        </nav>
      </div>
    </section>
    <section class="section-shell bg-white pt-0">
      <div class="mx-auto max-w-5xl space-y-12 px-4 sm:px-6 lg:px-8">
        ${faqGroups.map(([title, items]) => `
          <section id="faq-${slug(title)}" class="faq-group scroll-mt-36">
            <p class="eyebrow">${title}</p>
            <h2 class="mt-3 font-serif text-4xl font-semibold text-navy">${title}</h2>
            <div class="mt-5 space-y-3">
              ${items.map(([question, answer]) => `
                <details class="faq-item">
                  <summary><span>${question}</span>${icon("arrow")}</summary>
                  <p>${answer}</p>
                </details>
              `).join("")}
            </div>
          </section>
        `).join("")}
      </div>
    </section>
    <section class="bg-navy-deep px-4 py-16 text-white">
      <div class="mx-auto max-w-7xl rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 text-center sm:px-10">
        <p class="eyebrow">Your Next Step</p>
        <h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold sm:text-5xl">Still Have Questions?</h2>
        <p class="mx-auto mt-4 max-w-3xl leading-8 text-white/70">Start with a Treatment Assessment, request a phone consultation, or book your appointment when you are ready.</p>
        <div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href="#assessment" class="btn btn-gold justify-center">${icon("sparkle")} Start Treatment Assessment</a>
          <a href="#contact" class="btn btn-ghost justify-center">${icon("phone")} Request A Phone Consultation</a>
          <a href="#contact" class="btn border border-white/25 bg-white text-navy justify-center">${icon("calendar")} Book Your Appointment</a>
        </div>
      </div>
    </section>
  `;
}

// Provider review required before publishing.
// Unit ranges are educational estimates and should be confirmed or edited by the provider.
const neurotoxinAreas = [
  ["forehead-lines", "Forehead Lines", "Upper Face", "Horizontal forehead lines", "10 to 20 units", "Neurotoxins may help soften the appearance of forehead lines caused by repeated facial movement.", "Clients concerned with visible forehead lines or a tired, tense appearance.", "Forehead treatment should be customized carefully to preserve natural movement and avoid heaviness.", 50, 20],
  ["frown-lines", "Frown Lines", "Upper Face", "Lines between the brows", "15 to 25 units", "Neurotoxins may help soften the appearance of lines between the eyebrows, often called 11 lines.", "Clients who look tense, tired, or upset even when relaxed.", "Final placement and units depend on muscle strength, anatomy, and provider evaluation.", 50, 29],
  ["crows-feet", "Crow's Feet", "Upper Face", "Lines around the outer eyes", "10 to 24 units total", "Neurotoxins may help soften the appearance of smile lines around the outer corners of the eyes.", "Clients who notice lines around the eyes when smiling or squinting.", "Treatment should be customized to preserve natural expression.", 73, 37],
  ["brow-lift", "Brow Lift", "Upper Face", "Mild brow heaviness or desire for a subtle lifted look", "4 to 10 units", "Strategic neurotoxin placement may help support a subtle lifted appearance around the brows.", "Clients who want a more open, refreshed eye area.", "This result is subtle and depends heavily on anatomy.", 30, 33],
  ["bunny-lines", "Bunny Lines", "Mid Face", "Lines on the upper nose", "4 to 10 units", "Neurotoxins may help soften small lines that appear on the nose when smiling, laughing, or scrunching.", "Clients who notice nose lines during expression.", "This area is often treated conservatively.", 50, 43],
  ["lip-flip", "Lip Flip", "Lower Face", "Upper lip shape", "4 to 8 units", "A lip flip may use neurotoxin placement around the upper lip to help the lip appear slightly more visible when smiling.", "Clients who want a subtle lip enhancement without adding filler volume.", "This does not replace lip filler and results are typically subtle.", 50, 55],
  ["gummy-smile", "Gummy Smile", "Lower Face", "Excess gum show when smiling", "2 to 6 units", "Neurotoxins may be discussed for clients who show more gum tissue when smiling due to upper lip movement.", "Clients looking for a subtle improvement in smile balance.", "Candidacy depends on smile anatomy and provider evaluation.", 42, 51],
  ["downturned-smile", "Downturned Smile", "Lower Face", "Corners of the mouth pulling downward", "4 to 8 units", "Neurotoxin treatment may be discussed for muscles that pull the corners of the mouth downward.", "Clients who feel their mouth looks sad, tired, or downturned at rest.", "Often considered as part of lower face balancing.", 39, 61],
  ["chin-dimpling", "Chin Dimpling", "Lower Face", "Dimpled or orange peel chin texture", "4 to 10 units", "Neurotoxins may help soften the appearance of chin dimpling caused by mentalis muscle activity.", "Clients who notice texture or dimpling in the chin area.", "Final treatment depends on muscle activity and facial anatomy.", 50, 68],
  ["jawline-slimming", "Jawline Slimming", "Jawline and Neck", "Square or heavy jawline related to muscle activity", "20 to 50 units total", "Neurotoxins may be used to target jaw muscles when jaw width is related to muscle activity.", "Clients interested in a softer or slimmer lower face appearance.", "Not every jawline concern is muscle related. Provider evaluation is required.", 28, 70],
  ["masseter-botox", "Masseter Botox", "Jawline and Neck", "Prominent masseter muscles", "20 to 50 units total", "Masseter Botox targets the chewing muscles and may be discussed for jawline slimming or jaw tension concerns.", "Clients with strong jaw muscles, jaw tension, or clenching concerns.", "Provider evaluation is needed to determine whether this is appropriate.", 72, 69],
  ["tmj-teeth-grinding", "TMJ and Teeth Grinding", "Jawline and Neck", "Jaw tension, clenching, or grinding concerns", "20 to 60 units total", "Neurotoxins may be discussed for clients with muscle related jaw tension or teeth grinding concerns.", "Clients who experience clenching, grinding, or jaw tension.", "This should be evaluated by a qualified provider and may require dental or medical coordination.", 77, 75],
  ["neck-bands", "Neck Bands", "Jawline and Neck", "Vertical neck bands", "10 to 40 units total", "Neurotoxins may be used to soften the appearance of vertical neck bands caused by platysma muscle activity.", "Clients concerned with visible neck bands or neck tension appearance.", "This area requires careful provider evaluation.", 54, 84],
  ["nefertiti-lift", "Nefertiti Lift", "Jawline and Neck", "Lower face and neck definition", "20 to 50 units total", "A Nefertiti Lift is a neurotoxin technique focused on the jawline and neck to support a more refined lower face appearance.", "Clients interested in jawline refinement, lower face support, or neck appearance.", "Results are subtle and depend on anatomy, muscle activity, and candidacy.", 35, 80]
].map(([id, label, category, concern, estimatedUnits, description, bestFor, note, x, y]) => ({ id, label, category, concern, estimatedUnits, description, bestFor, note, x, y }));

function neurotoxinFaceMap() {
  return `
    <section class="section-shell bg-ivory">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-4xl text-center">
          <p class="eyebrow">Botox and Neurotoxin Treatment Map</p>
          <h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Explore Common Neurotoxin Treatment Areas</h2>
          <p class="mt-4 leading-8 text-ink/68">See common areas where Botox or neurotoxins may be used to soften expression lines, support facial balance, and address muscle related concerns.</p>
          <p class="mt-3 text-sm leading-7 text-ink/60">Unit ranges are educational estimates only. Actual units vary based on anatomy, muscle strength, treatment goals, product used, prior treatment history, and provider evaluation. Some treatment areas may be considered off label. Final treatment recommendations and dosing are determined by the provider.</p>
        </div>
        <div class="neuro-map-shell mt-10 grid gap-7 lg:grid-cols-[.92fr_1.08fr]">
          <div class="neuro-face-card">
            <div class="neuro-face-stage">
              <svg class="neuro-face" viewBox="0 0 420 560" role="img" aria-labelledby="neuro-face-title neuro-face-desc">
                <title id="neuro-face-title">Interactive Botox and neurotoxin treatment area map</title>
                <desc id="neuro-face-desc">A minimal front-facing line illustration with clickable markers for common treatment areas.</desc>
                <path class="face-line" d="M210 48c-79 0-126 60-126 158 0 86 35 177 82 208 15 10 30 15 44 15s29-5 44-15c47-31 82-122 82-208 0-98-47-158-126-158Z"/>
                <path class="face-line" d="M132 182c24-18 54-20 77-5M288 182c-24-18-54-20-77-5M147 211c17 12 35 12 52 0M273 211c-17 12-35 12-52 0M210 190c-6 31-9 58-5 78 3 8 12 11 22 7M170 321c25 16 56 16 81 0M187 300c13 6 31 6 45 0M157 421c-7 51-19 77-38 101M263 421c7 51 19 77 38 101M178 429c-8 52-4 91 4 116M242 429c8 52 4 91-4 116"/>
              </svg>
              ${neurotoxinAreas.map((area) => `<button class="neuro-marker" type="button" style="--x:${area.x}%;--y:${area.y}%" data-neuro-area="${area.id}" aria-label="Learn about ${area.label}"><span></span><small>${area.label}</small></button>`).join("")}
            </div>
            <p class="mt-4 text-center text-sm leading-6 text-ink/60">Select a gold marker to explore an area. Hyperhidrosis may also be discussed as a specialty neurotoxin treatment.</p>
          </div>
          <article class="neuro-info-card" data-neuro-info>
            <p class="eyebrow" data-neuro-category>Educational Guide</p>
            <h3 class="mt-3 font-serif text-4xl font-semibold text-navy" data-neuro-label>Select A Treatment Area</h3>
            <p class="mt-4 leading-8 text-ink/70" data-neuro-description>Click a point on the face map to learn more about common Botox and neurotoxin treatment areas, what they may help with, and why provider evaluation matters.</p>
            <div class="mt-6 hidden space-y-4" data-neuro-details>
              <div><p class="treatment-card-label">Category</p><p class="mt-1 text-base leading-7 text-ink/72" data-neuro-category-detail></p></div>
              <div><p class="treatment-card-label">Common Concern</p><p class="mt-1 text-base leading-7 text-ink/72" data-neuro-concern></p></div>
              <div><p class="treatment-card-label">Estimated Units</p><p class="mt-1 text-base font-bold leading-7 text-navy" data-neuro-estimated-units></p><p class="text-sm text-ink/55">Typical range only. Provider will confirm.</p></div>
              <div><p class="treatment-card-label">Best For</p><p class="mt-1 text-base leading-7 text-ink/72" data-neuro-best-for></p></div>
              <div><p class="treatment-card-label">Provider Note</p><p class="mt-1 text-base leading-7 text-ink/72" data-neuro-note></p></div>
              <p class="rounded-xl border border-champagne/25 bg-ivory p-4 text-sm leading-6 text-ink/65">Unit ranges are educational estimates only. Final units are determined by the provider after evaluation.</p>
            </div>
            <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#contact" class="btn btn-navy justify-center">${icon("calendar")} Book Your Appointment</a>
              <a href="#assessment" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("sparkle")} Start Injectable Assessment</a>
            </div>
          </article>
        </div>
        <p class="mx-auto mt-8 max-w-5xl text-center text-sm leading-7 text-ink/60">Estimated unit ranges are provided for educational purposes only. Actual units vary by client and depend on anatomy, muscle strength, treatment goals, product used, prior treatment history, and provider evaluation. Some treatment areas may be considered off label. Final treatment areas and units are determined by the provider.</p>
      </div>
    </section>
  `;
}

function botoxPage() {
  const benefits = [
    ["Softens Expression Related Lines", "Neurotoxins may help soften the appearance of lines caused by repeated facial movement."],
    ["Supports A Refreshed Look", "When performed thoughtfully, treatment can help you look more rested and refreshed without changing your natural features."],
    ["Can Support Facial Balance", "Certain treatments may be used as part of a broader facial balancing plan for the lower face, jawline, chin, and neck."],
    ["Quick Treatment Experience", "Appointments are typically efficient, making them a convenient option for clients with busy schedules."],
    ["Personalized To Your Goals", "Your plan is based on your facial movement, anatomy, comfort level, and desired outcome."]
  ];
  const treatmentAreas = [
    ["Nefertiti Lift", "Supports a more refined appearance along the jawline and neck."],
    ["Neck Bands", "Focuses on vertical bands caused by platysma muscle activity."],
    ["Jawline Slimming", "May be considered when lower-face width is related to muscle activity."],
    ["Masseter Botox", "May be discussed for jawline slimming, jaw tension, or clenching concerns."],
    ["TMJ and Teeth Grinding", "May be discussed for muscle related jaw tension or grinding concerns."],
    ["Downturned Smile", "May be considered as part of a lower-face balancing plan."],
    ["Chin Dimpling", "May help soften texture related to mentalis muscle activity."]
  ];
  const steps = [
    ["Consultation and Assessment", "Your provider reviews your goals, treatment history, facial movement, anatomy, and concerns."],
    ["Personalized Treatment Planning", "Appropriate treatment areas, expected outcome, limitations, and aftercare are explained."],
    ["Treatment", "Small amounts of neurotoxin are injected into specific muscles based on your plan."],
    ["Aftercare Guidance", "You receive instructions and guidance on what to expect after treatment."],
    ["Follow Up If Needed", "Recommendations depend on the area treated, your goals, and provider guidance."]
  ];
  const candidates = ["Want natural looking refinement", "Are concerned with fine lines or expression lines", "Are interested in jawline, chin, neck, or lower face balancing", "Want a treatment plan guided by a qualified provider", "Understand that results vary", "Are not pregnant or breastfeeding", "Do not have certain medical conditions or contraindications", "Are willing to follow pre care and aftercare instructions"];
  const comparisons = [
    ["Botox or Neurotoxins", "Best for expression related lines, muscle activity, jawline or lower face muscle concerns, and certain facial balancing goals."],
    ["Dermal Fillers", "Best for volume, shape, contour, lip enhancement, cheek support, chin projection, jawline definition, under eye concerns, and facial balancing."],
    ["Sculptra", "Best for clients interested in gradual collagen support and natural looking volume improvement over time."],
    ["PDO Threads", "Best for clients who may be interested in subtle lifting or skin support without surgery, depending on candidacy."],
    ["Facial Balancing", "Best for clients who want a more complete treatment plan instead of treating one isolated area."]
  ];
  const faqs = [
    ["What is the difference between Botox and neurotoxins?", "Botox is a brand name commonly associated with a broader category of injectable treatments called neurotoxins or neuromodulators. These treatments are used to temporarily relax targeted muscles. Your provider can explain which product is appropriate for your goals."],
    ["What areas can neurotoxins treat?", "Neurotoxins may be used for areas such as forehead lines, frown lines, crow's feet, neck bands, chin dimpling, jawline concerns, masseter muscles, downturned smile, and other facial movement related concerns. Final treatment areas are determined after provider evaluation."],
    ["What is a Nefertiti Lift?", "A Nefertiti Lift is a neurotoxin treatment focused on the lower face, jawline, and neck area. It may be discussed for clients who want a more refined appearance along the jawline and neck."],
    ["Can Botox help with TMJ or teeth grinding?", "Neurotoxin treatment may be discussed for jaw tension, clenching, teeth grinding, or TMJ related concerns. A provider evaluation is needed to determine whether this is appropriate."],
    ["What is Masseter Botox?", "Masseter Botox targets the masseter muscles in the jaw. It may be considered for jawline slimming, jaw tension, or clenching related concerns, depending on the client's anatomy and goals."],
    ["Does Botox or neurotoxin treatment hurt?", "Most clients describe the treatment as quick and tolerable. You may feel a small pinch during injection. Your provider can explain what to expect before treatment."],
    ["How long does Botox or neurotoxin treatment take?", "The treatment itself is typically quick, but appointment time may vary depending on consultation, treatment areas, and provider review."],
    ["When will I see results?", "Results are not immediate. Neurotoxin effects typically appear gradually and vary by person, product, and treatment area."],
    ["How long do results last?", "Duration varies depending on the product used, treatment area, dose, muscle activity, metabolism, and individual response. Your provider can discuss expected timing during your appointment."],
    ["Is there downtime?", "Most clients can return to normal daily activities after treatment, but temporary redness, swelling, tenderness, or bruising can occur."],
    ["Will I look frozen?", "The goal at Elite VitaMed is natural looking refinement. Your provider will create a plan based on your goals, facial movement, and desired outcome."],
    ["Am I a candidate for Botox or neurotoxins?", "Candidacy depends on your goals, medical history, treatment area, anatomy, and what is appropriate for you. Your provider will review this before treatment."]
  ];
  return `
    <section class="treatment-detail-hero hero-gradient -mt-[200px] overflow-hidden bg-navy-deep pt-[200px] text-white">
      ${particles()}
      <div class="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pt-24">
        <div class="reveal max-w-4xl"><p class="eyebrow">Mobile Botox and Neurotoxin Treatments in New Hampshire</p><h1 class="mt-4 text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">Smooth Fine Lines, Refresh Your Look, and Feel More Confident</h1><div class="gold-rule mt-6"><span></span></div><p class="hero-copy mt-6 max-w-3xl leading-8">Elite VitaMed offers Botox and neurotoxin treatments performed by a Nurse Practitioner and certified injector, with the privacy and convenience of mobile or in home concierge appointments.</p><p class="hero-copy mt-4 max-w-3xl leading-7">Neurotoxin treatments can help soften the appearance of expression related lines, support facial balance, and create a more refreshed look when performed with a thoughtful, personalized approach.</p><div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a><a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Injectable Assessment</a></div><p class="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-soft-gold/85">${icon("shield")} Performed by a Nurse Practitioner and certified injector.</p></div>
      </div>
    </section>
    <section class="section-shell bg-white"><div class="mx-auto grid max-w-7xl gap-9 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div><p class="eyebrow">What It Is</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">What Are Botox and Neurotoxin Treatments?</h2><p class="mt-5 leading-8 text-ink/70">Botox is one of the most well known names for a category of injectable treatments often called neurotoxins or neuromodulators. These treatments are used to temporarily relax targeted muscles that contribute to certain facial lines, expression related wrinkles, and muscle related concerns.</p><p class="mt-4 leading-8 text-ink/70">Your provider evaluates your goals, facial movement, anatomy, treatment history, and comfort level before recommending a plan. The goal is to help you look refreshed and natural, not frozen or overdone.</p></div><div><p class="eyebrow">Who It Helps</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Who May Be Interested In Neurotoxin Treatments?</h2><div class="mt-5 flex flex-wrap gap-2">${["Forehead lines","Frown lines","Crow's feet","Neck bands","Jawline heaviness","Jaw tension or teeth grinding concerns","Chin dimpling","A downturned smile","Lower face balance","A more refreshed appearance"].map(x=>`<span class="treatment-best-chip">${x}</span>`).join("")}</div><p class="mt-5 text-sm leading-7 text-ink/60">Final candidacy is always determined by provider evaluation.</p></div></div></section>
    <section class="section-shell bg-mist"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Benefits</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Why Clients Choose Botox and Neurotoxins</h2></div><div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">${benefits.map(x=>`<article class="luxe-card p-5"><div class="icon-badge mb-4">${icon("sparkle")}</div><h3 class="font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-3 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div></div></section>
    ${neurotoxinFaceMap()}
    <section class="section-shell bg-white"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Treatment Areas</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Botox and Neurotoxin Treatment Areas</h2><p class="mt-4 leading-8 text-ink/68">Not every client is a candidate for every area, and some uses may be considered off label. Your provider will determine what is appropriate during consultation.</p></div><div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">${treatmentAreas.map(x=>`<article class="rounded-2xl border border-navy/10 bg-mist/70 p-5"><h3 class="font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-2 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div></div></section>
    <section class="section-shell bg-mist"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8"><div><p class="eyebrow">Ideal Candidates</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Who May Be A Good Candidate?</h2><p class="mt-4 leading-8 text-ink/68">You may be a good candidate for Botox or neurotoxin treatment if you are looking for a non surgical option to soften expression related lines, support facial balance, or address muscle related concerns in the face, jawline, or neck.</p><p class="mt-4 text-sm leading-7 text-ink/60">Final candidacy is always confirmed by the provider before treatment.</p></div><div class="flex flex-wrap content-start gap-2">${candidates.map(x=>`<span class="treatment-best-chip">${x}</span>`).join("")}</div></div></section>
    <section class="section-shell bg-ivory"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><p class="eyebrow">What To Expect</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">What Happens During Your Appointment</h2><p class="mt-4 leading-8 text-ink/68">Most clients are able to return to normal daily activities after treatment, but temporary redness, swelling, tenderness, or minor bruising may occur. Results develop gradually and timing varies by person, product, treatment area, and individual response.</p></div><div class="grid gap-4 sm:grid-cols-2">${steps.map((x,i)=>`<article class="rounded-2xl border border-navy/10 bg-white p-5"><p class="treatment-card-label">Step ${i+1}</p><h3 class="mt-2 font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-2 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div></div></section>
    <section class="section-shell bg-white"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><article class="rounded-[1.5rem] border border-navy/10 bg-ivory p-6 sm:p-8"><p class="eyebrow">Downtime</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy">Is There Downtime After Botox or Neurotoxins?</h2><p class="mt-4 leading-8 text-ink/70">Most clients are able to return to normal daily activities after neurotoxin treatment, but temporary redness, swelling, tenderness, or minor bruising at the injection site may occur.</p><p class="mt-4 text-sm leading-7 text-ink/64">Your provider will give you specific aftercare instructions. Results are not immediate. Neurotoxin effects typically develop gradually, and timing can vary by person, product, treatment area, and individual response.</p></article><article class="rounded-[1.5rem] border border-navy/10 bg-mist p-6 sm:p-8"><p class="eyebrow">Results</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy">What Results Can You Expect?</h2><p class="mt-4 leading-8 text-ink/70">Botox and neurotoxin treatments are designed to create a temporary softening effect in treated areas. The goal is not to erase every line or create a frozen look. The goal is to support a refreshed, natural looking result that fits your facial movement and goals.</p><p class="mt-4 text-sm leading-7 text-ink/64">Results depend on the area treated, muscle strength, anatomy, previous treatment history, dose and placement, and your body's individual response. Individual results vary.</p></article></div></section>
    <section class="section-shell bg-mist"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Treatment Comparison</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Botox, Fillers, Sculptra, and PDO Threads: What Is The Difference?</h2></div><div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">${comparisons.map(x=>`<article class="luxe-card p-5"><h3 class="font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-3 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div><div class="mt-8 text-center"><p class="leading-7 text-ink/68">Not sure which option fits your goals? Start with the Injectable Treatment Assessment or request a consultation.</p><a href="#assessment" class="btn btn-navy mt-5 justify-center">${icon("sparkle")} Start Injectable Assessment</a></div></div></section>
    <section class="section-shell bg-white"><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><p class="eyebrow">Safety</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Safety and Provider Review Matter</h2><p class="mt-5 leading-8 text-ink/70">Botox and neurotoxin treatments should always be performed by a qualified provider with appropriate training and product knowledge. Before treatment, your provider reviews your goals, medical history, treatment history, current concerns, and factors that may affect candidacy.</p><p class="mt-4 leading-8 text-ink/70">Tell your provider if you are pregnant, breastfeeding, have a history of neuromuscular conditions, have had previous reactions to neurotoxins, are taking medications that may affect treatment, or have health concerns that should be reviewed first. Some treatment areas or uses may be considered off label.</p><p class="mt-5 rounded-2xl border border-champagne/25 bg-ivory p-5 text-sm leading-7 text-ink/65">This page is for educational purposes only and does not replace medical advice, diagnosis, consultation, or provider evaluation. Final treatment recommendations depend on your individual goals, anatomy, health history, and what is appropriate for you.</p></div></section>
    <section class="section-shell bg-ivory"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><article><p class="eyebrow">Your Provider</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Care Performed By A Nurse Practitioner and Certified Injector</h2><p class="mt-4 leading-8 text-ink/70">Elite VitaMed takes a provider led approach to aesthetic and wellness care. Your Botox or neurotoxin treatment is performed by a Nurse Practitioner and certified injector who understands the importance of facial anatomy, natural looking results, safety, and personalized treatment planning.</p><div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="#about" class="btn btn-navy justify-center">${icon("users")} Meet Tiana</a><a href="#contact" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("calendar")} Book A Consultation</a></div></article><article><p class="eyebrow">New Hampshire Concierge Aesthetic Care</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Mobile Botox and Neurotoxin Treatments in New Hampshire</h2><p class="mt-4 leading-8 text-ink/70">Elite VitaMed offers mobile Botox and neurotoxin treatments in New Hampshire and surrounding areas. This concierge model allows clients to receive premium aesthetic care in a private, comfortable setting while still being treated by a qualified provider.</p><p class="mt-4 text-sm leading-7 text-ink/64">Whether you are interested in a Nefertiti Lift, neck bands, jawline slimming, masseter Botox, TMJ and teeth grinding support, downturned smile, chin dimpling, or a full injectable consultation, Elite VitaMed helps you choose the right next step with provider led guidance.</p></article></div></section>
    <section class="section-shell bg-white"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="text-center"><p class="eyebrow">Related Treatments</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Explore Related Injectable Treatments</h2></div><div class="mt-8 flex flex-wrap justify-center gap-3">${["Dermal Fillers","Facial Balancing","Sculptra","PDO Threads","Injectable Treatment Assessment","Injectables Consultation"].map(x=>`<a href="${x === "Dermal Fillers" ? "#dermal-fillers" : x === "Facial Balancing" ? "#facial-balancing" : x === "Sculptra" ? "#sculptra" : x.includes("Assessment") ? "#assessment" : x.includes("Consultation") ? "#contact" : "#injectables"}" class="rounded-full border border-navy/10 bg-mist px-5 py-3 text-sm font-bold text-navy transition hover:border-champagne hover:bg-ivory">${x}</a>`).join("")}</div></div></section>
    <section class="section-shell bg-mist"><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><div class="text-center"><p class="eyebrow">Frequently Asked Questions</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Botox and Neurotoxin Questions</h2></div><div class="mt-8 space-y-3">${faqs.map(x=>`<details class="faq-item"><summary><span>${x[0]}</span>${icon("arrow")}</summary><p>${x[1]}</p></details>`).join("")}</div></div></section>
    <section class="bg-navy-deep px-4 py-16 text-white"><div class="mx-auto max-w-7xl rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 text-center sm:px-10"><p class="eyebrow">Not Sure What You Need?</p><h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold sm:text-5xl">Ready To Explore Botox or Neurotoxin Treatments?</h2><p class="mx-auto mt-4 max-w-3xl leading-8 text-white/70">Book your appointment, start the Injectable Treatment Assessment, or request a phone consultation if you are not sure where to begin.</p><div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"><a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a><a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Injectable Assessment</a><a href="#contact" class="btn border border-white/25 bg-white text-navy justify-center">${icon("phone")} Request A Phone Consultation</a></div></div></section>
  `;
}

function dermalFillersPage() {
  return detailedTreatmentCategoryPage({
    eyebrow: "Mobile Dermal Fillers in New Hampshire",
    title: "Restore Volume, Enhance Facial Balance, and Refresh Your Look",
    subheadline: "Elite VitaMed offers dermal filler treatments, including Radiesse fillers, Restylane fillers, jawline contouring, and under eye rejuvenation, performed by a Nurse Practitioner and certified injector.",
    supportingCopy: "Dermal fillers may help support volume, contour, structure, and facial harmony when placed with a thoughtful, personalized approach. Your treatment plan is guided by your anatomy, goals, treatment history, and provider evaluation.",
    primaryCta: "Book Your Appointment",
    secondaryCta: "Start Injectable Assessment",
    thirdCta: "Request A Phone Consultation",
    trustLine: "Performed by a Nurse Practitioner and certified injector.",
    icon: "gem",
    introEyebrow: "What They Are",
    introTitle: "What Are Dermal Fillers?",
    introCopy: [
      "Dermal fillers are injectable aesthetic treatments used to support volume, contour, shape, and facial balance. Depending on the product used and the area treated, fillers may be discussed for lips, cheeks, chin, jawline, under eyes, smile lines, facial structure, and overall facial balancing.",
      "Different fillers are designed for different goals. Some are used for soft, flexible movement. Others may be selected for structure, contour, or collagen stimulating support. Your provider will evaluate your features, goals, skin quality, and comfort level before recommending a filler plan."
    ],
    whoTitle: "Who May Be Interested In Dermal Fillers?",
    whoCopy: "Dermal fillers may be a good fit for clients who want a non surgical way to restore volume, enhance shape, improve facial balance, or create a more refreshed appearance.",
    whoFor: ["Volume loss","Thin lips","Cheek support","Chin balance","Jawline definition","Under eye hollowing","Smile lines","Facial asymmetry","Profile balancing","Natural looking refinement"],
    candidacyNote: "Final treatment recommendations are always determined after provider evaluation.",
    optionsTitle: "Explore Dermal Filler Treatment Paths",
    optionsCopy: "Dermal fillers can be used in different ways depending on your goals, anatomy, facial balance, and provider recommendation. Your treatment plan may focus on volume, contour, structure, softness, or full face harmony.",
    paths: [
      ["Radiesse Fillers","Radiesse may be discussed for clients who want structure, contour, and collagen stimulating support. It may be considered for areas where definition, support, or rejuvenation is desired.",["Facial structure","Contour support","Lower face support","Jawline definition","Collagen stimulation goals"],"Explore Radiesse Fillers"],
      ["Restylane Fillers","Restylane fillers are hyaluronic acid based fillers that may be discussed for volume, contour, shape, and soft tissue support. Product selection depends on the treatment area and desired result.",["Lip enhancement","Cheek support","Under eye discussions","Facial lines","Natural looking volume support"],"Explore Restylane Fillers"],
      ["Lip Filler","Lip filler may be discussed for clients who want to enhance lip shape, restore volume, improve symmetry, or create a more defined lip border.",["Thin lips","Lip shape","Lip symmetry","Border definition","Subtle volume support"],"Explore Lip Filler"],
      ["Cheek Filler","Cheek filler may be discussed for clients who want midface support, restored volume, or a more lifted and refreshed appearance.",["Midface volume loss","Cheek support","Facial structure","A more lifted appearance","Full face balancing"],"Explore Cheek Filler"],
      ["Chin Filler","Chin filler may be discussed for clients who want profile balance, lower face harmony, or subtle structural support in the chin area.",["Chin projection","Profile balancing","Lower face harmony","Facial proportion"],"Explore Chin Filler"],
      ["Jawline Contouring","Jawline contouring may be discussed for clients who want a more defined, balanced, or structured lower face appearance. A plan may involve filler, Radiesse, neurotoxins, or a combination.",["Jawline definition","Lower face balance","Profile support","Chin and jawline harmony","A sculpted appearance"],"Explore Jawline Contouring"],
      ["Under Eye Rejuvenation","Under eye rejuvenation may be discussed for hollowness, shadowing, or a tired looking under eye area. Treatment may involve filler, PRF, skin support, or another approach.",["Tired looking eyes","Under eye hollowing","Tear trough concerns","Shadowing related to volume loss","Careful provider guidance"],"Explore Under Eye Rejuvenation"],
      ["Smile Lines","Smile line filler may be discussed for folds that run from the sides of the nose toward the corners of the mouth. Planning may involve filler, cheek support, or a broader balancing approach.",["Nasolabial folds","Smile lines","Midface support discussions","Softening visible folds"],"Explore Smile Line Filler"],
      ["Marionette Lines","Marionette line filler may be discussed for lines or folds extending downward from the corners of the mouth. This area may also involve structure, laxity, or muscle movement.",["Lower face lines","Mouth corner support","A tired or downturned appearance","Lower face rejuvenation"],"Explore Marionette Line Filler"],
      ["Facial Balancing With Fillers","Facial balancing looks at the face as a whole instead of treating one isolated feature. It may involve lips, cheeks, chin, jawline, under eyes, or other areas.",["Full face harmony","Multiple areas of concern","Profile balancing","Natural looking refinement","Personalized planning"],"Explore Facial Balancing"],
      ["Lower Face Rejuvenation","Lower face rejuvenation may be discussed for changes around the mouth, chin, jawline, and lower face structure. A plan may include filler, Radiesse, neurotoxins, skin tightening, or a combination.",["Lower face volume loss","Mouth corner support","Jawline definition","Chin balance","Marionette lines"],"Explore Lower Face Rejuvenation"]
    ],
    benefitsTitle: "Why Clients Choose Dermal Fillers",
    benefits: [
      ["Restores Volume Support","Dermal fillers may help restore or support volume in areas where fullness has changed over time."],
      ["Enhances Facial Contour","Fillers may support contour in areas such as the lips, cheeks, chin, jawline, or under eyes."],
      ["Supports Facial Balance","Fillers may be part of a facial balancing plan when multiple areas need to be evaluated together."],
      ["Non Surgical Option","Fillers offer a non surgical option for clients who want refinement, contour, or volume support."],
      ["Personalized To Your Anatomy","Your provider selects a treatment plan based on your features, history, and desired result."]
    ],
    candidatesTitle: "Who May Be An Ideal Candidate For Dermal Fillers?",
    candidatesCopy: "An ideal candidate for dermal fillers is someone who wants a personalized, non surgical approach to volume support, contour, or facial balance and understands that the right product and placement depend on provider evaluation.",
    candidates: ["Want natural looking refinement","Have volume loss or facial support changes","Want lip, cheek, chin, or jawline enhancement","Are interested in profile or facial balancing","Understand that results vary","Are not pregnant or breastfeeding","Do not have contraindications that make treatment inappropriate","Are willing to follow pre care and aftercare instructions"],
    expectTitle: "What Happens During A Dermal Filler Appointment?",
    downtimeTitle: "Is There Downtime After Dermal Fillers?",
    downtime: "Downtime depends on the product used, treatment area, amount placed, and your individual response. Temporary swelling, redness, tenderness, bruising, firmness, or minor discomfort may occur. Your provider will explain aftercare instructions.",
    steps: [
      ["Consultation and Goal Review","Your provider reviews your goals, concerns, previous treatments, medical history, and the type of result you want."],
      ["Facial Assessment","Your provider evaluates facial structure, balance, volume patterns, skin quality, symmetry, and treatment areas."],
      ["Product and Placement Planning","Your provider determines which filler product and placement approach may be appropriate."],
      ["Treatment","If appropriate, filler is placed carefully according to your personalized plan."],
      ["Aftercare Guidance","You receive aftercare instructions, what to expect, and when to follow up if needed."]
    ],
    focusEyebrow: "Treatment Areas",
    focusTitle: "Common Dermal Filler Treatment Areas",
    focusItems: ["Lips","Cheeks","Chin","Jawline","Under eyes","Smile lines","Lower face","Temples, if appropriate","Facial balancing","Profile balancing"],
    resultsTitle: "What Results Can You Expect From Dermal Fillers?",
    resultsCopy: "Results depend on the product, treatment area, placement, anatomy, amount used, treatment history, swelling response, and provider recommendation. Some results may be visible soon after treatment, but swelling and settling can affect the final appearance.",
    comparisonTitle: "Dermal Fillers, Botox, Sculptra, Radiesse, or Facial Balancing?",
    comparisons: [
      ["Dermal Fillers","Often discussed for more immediate volume, contour, shape, lips, cheeks, chin, jawline, under eyes, and facial structure."],
      ["Botox or Neurotoxins","Often discussed for expression related lines, muscle movement, jawline slimming, neck bands, and lower face muscle concerns."],
      ["Sculptra","Often discussed for gradual collagen support and natural looking rejuvenation over time."],
      ["Radiesse","Often discussed for structure, contour, and collagen stimulating support, depending on candidacy and treatment area."],
      ["Facial Balancing","Often discussed when multiple areas need to be evaluated together for a more complete treatment plan."],
      ["PDO Threads","Often discussed for subtle lifting or skin support in appropriate candidates."]
    ],
    comparisonCta: "Not sure whether filler, neurotoxins, Sculptra, Radiesse, facial balancing, or PDO threads fits your goals? Start with the Injectable Treatment Assessment.",
    safetyTitle: "Filler Safety and Provider Skill Matter",
    safetyCopy: [
      "Dermal fillers should always be performed by a qualified provider with appropriate training, product knowledge, and an understanding of facial anatomy. Before treatment, your provider reviews your goals, history, current concerns, and factors that may affect candidacy.",
      "Tell your provider if you are pregnant, breastfeeding, have a history of filler reactions, active infection, recent dental work or upcoming dental procedures, medical conditions, medications that may affect bruising or healing, or any health concerns. Some filler uses may be considered off label.",
      "Dermal fillers carry potential risks, including swelling, bruising, lumps, infection, vascular complications, and other adverse effects. Rare but serious complications can occur. Provider training, product selection, anatomy knowledge, and candidacy review matter."
    ],
    disclaimer: "This page is for educational purposes only and does not replace medical advice, diagnosis, consultation, or provider evaluation. Final recommendations depend on your goals, anatomy, medical history, treatment history, and what is appropriate for you. Individual results vary.",
    providerTitle: "Dermal Filler Treatment Guided By A Nurse Practitioner and Certified Injector",
    providerCopy: "Elite VitaMed takes a provider led approach to dermal fillers and injectable treatment planning. Your care is guided by a Nurse Practitioner and certified injector who understands facial anatomy, product selection, placement, safety, and natural looking results.",
    localEyebrow: "New Hampshire Dermal Filler Treatment",
    localTitle: "Dermal Filler Consultations and Treatments in New Hampshire",
    localCopy: "Elite VitaMed offers dermal filler consultations and treatment planning in New Hampshire and surrounding areas. Whether you are interested in lips, cheeks, chin, jawline, under eyes, Radiesse, Restylane, or facial balancing, your next step begins with provider guided planning.",
    related: [["Injectables","#injectables"],["Botox or Neurotoxins","#botox-neurotoxins"],["Sculptra","#sculptra"],["Facial Balancing","#facial-balancing"],["Non Surgical Face Lift","#non-surgical-face-lift"],["Injectable Treatment Assessment","#assessment"]],
    consultationEyebrow: "Not Sure Which Filler Option Is Right For You?",
    consultationTitle: "Start With The Injectable Treatment Assessment",
    consultationCopy: "If you are unsure whether dermal filler, Radiesse, Restylane, neurotoxins, Sculptra, facial balancing, or another injectable option fits your goals, start with the Injectable Treatment Assessment.",
    faqTitle: "Dermal Filler Questions",
    faqs: [
      ["What are dermal fillers?","Dermal fillers are injectable aesthetic treatments used to support volume, contour, shape, and facial balance. They may be discussed for lips, cheeks, chin, jawline, under eyes, smile lines, and other areas."],
      ["What filler treatments does Elite VitaMed offer?","Treatment planning may include Radiesse fillers, Restylane fillers, jawline contouring, under eye rejuvenation, lip filler, cheek filler, chin filler, and facial balancing."],
      ["What is the difference between Radiesse and Restylane?","Radiesse may be discussed for structure, contour, and collagen stimulating support. Restylane fillers are hyaluronic acid based fillers that may support volume, contour, and soft tissue."],
      ["What is jawline contouring?","Jawline contouring focuses on definition, balance, or structure in the lower face. Depending on anatomy, this may involve filler, Radiesse, neurotoxins, or a combination."],
      ["What is under eye rejuvenation?","Under eye rejuvenation is a treatment discussion for hollowing, shadowing, or a tired looking appearance. Options depend on anatomy and provider evaluation."],
      ["How do I know if I need filler or Botox?","Neurotoxins are often used for expression related lines and muscle movement. Dermal fillers are often used for volume, contour, and structure. Start with an Injectable Assessment if you are unsure."],
      ["Will filler look natural?","The goal is natural looking refinement. Your provider creates a plan based on anatomy, goals, and comfort level."],
      ["Is there downtime after filler?","Temporary swelling, redness, tenderness, bruising, or firmness may occur. Downtime depends on the treatment area, product, and individual response."],
      ["How long do dermal fillers last?","Duration varies depending on the product, treatment area, amount placed, metabolism, and individual response."],
      ["Can filler be combined with other treatments?","In some cases, fillers may be combined with neurotoxins, Sculptra, PRF, skin treatments, or facial balancing based on provider recommendation."],
      ["Who performs dermal filler treatments?","Dermal filler treatments are performed by a Nurse Practitioner and certified injector."]
    ],
    finalTitle: "Ready To Explore Dermal Fillers?",
    finalCopy: "Book your appointment, start the Injectable Treatment Assessment, or request a phone consultation if you are not sure where to begin."
  });
}

function sculptraPage() {
  return detailedTreatmentCategoryPage({
    eyebrow: "Sculptra in New Hampshire",
    title: "Gradual Collagen Support For A More Refreshed, Natural Looking Appearance",
    subheadline: "Elite VitaMed offers Sculptra treatments for clients interested in gradual facial rejuvenation, collagen support, and natural looking volume improvement over time.",
    supportingCopy: "Sculptra may be discussed for clients who want a subtle, progressive approach to facial aging, volume loss, and collagen support. Your treatment is performed by a Nurse Practitioner and certified injector, with mobile or in home concierge appointments available in New Hampshire and surrounding areas.",
    primaryCta: "Book Your Appointment",
    secondaryCta: "Start Injectable Assessment",
    thirdCta: "Request A Phone Consultation",
    trustLine: "Performed by a Nurse Practitioner and certified injector.",
    icon: "sparkle",
    introEyebrow: "What It Is",
    introTitle: "What Is Sculptra?",
    introCopy: [
      "Sculptra is an injectable treatment made with poly-L-lactic acid, often referred to as PLLA. It is commonly discussed as a biostimulatory injectable because it is designed to support the body's natural collagen production over time.",
      "Unlike traditional dermal fillers that are often used for more immediate volume or contour, Sculptra is typically used as a gradual treatment option. Your provider evaluates your goals, facial structure, volume patterns, skin quality, treatment history, and candidacy before recommending a plan."
    ],
    whoTitle: "Who May Be Interested In Sculptra?",
    whoCopy: "Sculptra may be a good fit for clients who want a gradual, natural looking approach to facial rejuvenation rather than an instant filler effect.",
    whoFor: ["Facial volume loss","Collagen loss","A hollow or tired looking appearance","Early facial aging","Loss of facial support","Skin quality changes","Gradual improvement","Natural looking rejuvenation","Long term planning","Full face refresh goals"],
    candidacyNote: "Final treatment recommendations are always determined after provider evaluation.",
    optionsTitle: "Common Sculptra Treatment Areas",
    optionsCopy: "Sculptra may be discussed for areas where collagen support, facial structure, or gradual volume improvement may be desired. Some uses or areas may be considered off label. Your provider will explain what is appropriate and safe for your goals.",
    paths: [
      ["Cheeks and Midface","Sculptra may be discussed for gradual support in areas where facial volume patterns have changed over time.",["Cheeks","Midface","Facial support","Gradual rejuvenation"],"Discuss Cheek and Midface Support"],
      ["Temples, If Appropriate","Temple treatment may be discussed after careful evaluation of anatomy, candidacy, goals, and safety.",["Temple hollowing","Facial balance","Provider evaluation","Careful planning"],"Discuss Temple Support"],
      ["Lower Face and Jawline Support","Sculptra may be considered as part of a broader plan for gradual lower face support and facial rejuvenation.",["Lower face","Jawline support","Smile line support","Marionette area support"],"Discuss Lower Face Support"],
      ["Full Face Rejuvenation Planning","Sculptra may be part of a thoughtful, staged approach for clients interested in natural looking collagen support over time.",["Facial aging","Volume patterns","Skin quality","Long term planning"],"Explore Full Face Planning"]
    ],
    benefitsTitle: "Why Clients Consider Sculptra",
    benefits: [
      ["Supports Collagen Over Time","Sculptra may help support collagen production gradually, making it an option for long term rejuvenation planning."],
      ["Natural Looking Progression","Because results develop over time, Sculptra may appeal to clients who want subtle improvement rather than a sudden change."],
      ["Addresses Facial Volume Changes","Sculptra may be discussed for areas where volume loss or facial support changes are a concern."],
      ["Works In A Full Face Plan","Sculptra may be part of a broader injectable plan that includes fillers, neurotoxins, Radiesse, PDO threads, or facial balancing."],
      ["Provider Guided Strategy","Your provider determines whether Sculptra is appropriate based on anatomy, timeline, treatment goals, and expectations."]
    ],
    candidatesTitle: "Who May Be An Ideal Candidate For Sculptra?",
    candidatesCopy: "An ideal candidate for Sculptra is someone who wants a gradual, provider guided approach to facial rejuvenation and understands that results develop over time.",
    candidates: ["Want natural looking improvement","Are interested in collagen support","Have facial volume loss or support changes","Prefer gradual results instead of immediate filler style volume","Are open to a series of treatments if recommended","Understand that results vary","Are not pregnant or breastfeeding","Are willing to follow aftercare instructions"],
    expectTitle: "What Happens During A Sculptra Appointment?",
    downtimeTitle: "Is There Downtime With Sculptra?",
    downtime: "Temporary swelling, redness, tenderness, bruising, firmness, or mild discomfort may occur after treatment. Some swelling may make the area appear fuller at first, but this initial appearance is not the final result. Your provider will explain aftercare instructions based on your plan.",
    steps: [
      ["Consultation and Goal Review","Your provider reviews your goals, concerns, previous injectable history, medical history, and the improvement you hope to see."],
      ["Facial Assessment","Your provider evaluates facial volume, skin quality, structure, symmetry, and whether Sculptra is appropriate."],
      ["Treatment Planning","Your provider explains placement, realistic expectations, and whether a series of sessions or another option may be recommended."],
      ["Treatment","If appropriate, Sculptra is injected into selected areas based on your treatment plan."],
      ["Aftercare and Follow Up","You receive aftercare instructions and guidance on what to expect as results gradually develop."]
    ],
    focusEyebrow: "Treatment Areas",
    focusTitle: "Common Sculptra Treatment Areas",
    focusItems: ["Cheeks","Temples, if appropriate","Midface","Lower face","Jawline support","Smile line support","Marionette area support","Full face rejuvenation planning"],
    resultsTitle: "What Results Can You Expect From Sculptra?",
    resultsCopy: "Sculptra results are gradual. Some clients may notice temporary fullness shortly after treatment due to swelling or product placement, but this is not the final result. The intended effect develops over time as collagen support builds gradually.",
    comparisonTitle: "Sculptra, Radiesse, Dermal Fillers, or PDO Threads?",
    comparisons: [
      ["Sculptra","Often discussed for gradual collagen support, natural looking volume improvement over time, and long term facial rejuvenation planning."],
      ["Radiesse","Often discussed for structure, contour, and collagen stimulating support, depending on candidacy and treatment area."],
      ["Dermal Fillers","Often discussed for more immediate volume, shape, contour, lips, cheeks, chin, jawline, under eyes, and facial balancing."],
      ["PDO Threads","Often discussed for subtle lifting, mild laxity, and non surgical support in appropriate candidates."],
      ["Botox or Neurotoxins","Often discussed for expression related lines, muscle movement, jawline slimming, neck bands, and lower face concerns."],
      ["Facial Balancing","Often discussed when multiple areas need to be evaluated together for a complete treatment plan."]
    ],
    comparisonCta: "Not sure whether Sculptra, Radiesse, filler, PDO threads, or neurotoxins fits your goals? Start with the Injectable Treatment Assessment.",
    safetyTitle: "Sculptra Requires Careful Planning and Provider Skill",
    safetyCopy: [
      "Sculptra should be performed by a qualified provider with appropriate training, product knowledge, anatomy knowledge, and careful patient selection.",
      "Tell your provider if you are pregnant, breastfeeding, have active infection, a history of keloids or hypertrophic scarring, autoimmune concerns, bleeding concerns, medication concerns, previous filler in the treatment area, previous reactions to injectables, or any health issue that should be reviewed.",
      "Potential risks can include swelling, bruising, tenderness, redness, lumps, nodules, asymmetry, infection, inflammation, and other adverse effects. Some treatment areas, techniques, or uses may be considered off label."
    ],
    disclaimer: "This page is for educational purposes only and does not replace medical advice, diagnosis, consultation, or provider evaluation. Final treatment recommendations depend on your individual goals, anatomy, skin quality, medical history, treatment history, and what is appropriate for you. Individual results vary.",
    providerTitle: "Sculptra Treatment Guided By A Nurse Practitioner and Certified Injector",
    providerCopy: "Elite VitaMed takes a provider led approach to Sculptra and injectable treatment planning. Your care is guided by a Nurse Practitioner and certified injector who understands facial anatomy, collagen support, realistic expectations, safety, and long term aesthetic planning.",
    localEyebrow: "New Hampshire Sculptra Treatment",
    localTitle: "Sculptra Consultations and Treatments in New Hampshire",
    localCopy: "Elite VitaMed offers Sculptra consultations and treatment planning in New Hampshire and surrounding areas. This provider led approach helps clients explore collagen support, facial rejuvenation, volume support, and long term injectable planning with careful guidance.",
    related: [["Injectables","#injectables"],["Dermal Fillers","#dermal-fillers"],["Facial Balancing","#facial-balancing"],["Botox or Neurotoxins","#botox-neurotoxins"],["Non Surgical Face Lift","#non-surgical-face-lift"],["Injectable Treatment Assessment","#assessment"]],
    consultationEyebrow: "Not Sure If Sculptra Is Right For You?",
    consultationTitle: "Start With The Injectable Treatment Assessment",
    consultationCopy: "If you are unsure whether Sculptra, Radiesse, dermal fillers, PDO threads, neurotoxins, or another injectable option fits your goals, start with the Injectable Treatment Assessment.",
    faqTitle: "Sculptra Questions",
    faqs: [
      ["What is Sculptra?","Sculptra is an injectable treatment made with poly-L-lactic acid. It is often discussed as a collagen stimulating injectable because it is designed to support the body's natural collagen production over time."],
      ["How is Sculptra different from dermal filler?","Traditional dermal fillers are often used for more immediate volume, shape, or contour. Sculptra is typically discussed for gradual collagen support and natural looking improvement over time."],
      ["Is Sculptra the same as Radiesse?","No. Sculptra and Radiesse are different injectable options. Both may be discussed for collagen support, but they work differently and may be selected for different goals."],
      ["Who is a good candidate for Sculptra?","A good candidate may be someone interested in gradual collagen support, facial rejuvenation, and natural looking improvement. Final candidacy depends on provider evaluation."],
      ["How many Sculptra treatments will I need?","The number of treatments depends on your goals, anatomy, age, treatment history, and provider recommendation. Some clients may need a series of sessions."],
      ["When will I see Sculptra results?","Sculptra results are gradual. Timing varies by client and treatment plan."],
      ["Is there downtime after Sculptra?","Temporary swelling, redness, tenderness, bruising, firmness, or mild discomfort may occur. Your provider will explain aftercare instructions."],
      ["Can Sculptra be combined with other injectables?","In some cases, yes. Sculptra may be combined with other injectables depending on your goals and provider recommendation."],
      ["Is Sculptra reversible?","Sculptra is not reversed the same way some hyaluronic acid fillers can be. Provider skill, planning, and candidacy review are important."],
      ["Will Sculptra look natural?","The goal is natural looking rejuvenation. Because Sculptra develops gradually, it may be a fit for clients who want subtle improvement over time."],
      ["Can I get Sculptra at home?","Elite VitaMed offers mobile or in home concierge appointments in New Hampshire and surrounding areas, depending on availability, candidacy, and service area."],
      ["Who performs Sculptra treatments?","Sculptra treatments are performed by a Nurse Practitioner and certified injector."]
    ],
    finalTitle: "Ready To Explore Sculptra?",
    finalCopy: "Book your appointment, start the Injectable Treatment Assessment, or request a phone consultation if you are not sure where to begin."
  });
}

function facialBalancingPage() {
  return detailedTreatmentCategoryPage({
    eyebrow: "Facial Balancing in New Hampshire",
    title: "A Personalized Approach To Looking Refreshed, Balanced, and Natural",
    subheadline: "Elite VitaMed offers facial balancing consultations and treatment planning for clients who want a more harmonious, refreshed appearance without looking overdone.",
    supportingCopy: "Facial balancing looks at your features as a whole instead of focusing on one isolated area. Depending on your goals, your plan may include dermal fillers, Botox or neurotoxins, Sculptra, Radiesse, PDO threads, skin support, or a staged approach.",
    primaryCta: "Book Your Appointment",
    secondaryCta: "Start Injectable Assessment",
    thirdCta: "Request A Phone Consultation",
    trustLine: "Performed by a Nurse Practitioner and certified injector.",
    icon: "users",
    introEyebrow: "What It Is",
    introTitle: "What Is Facial Balancing?",
    introCopy: [
      "Facial balancing is a personalized aesthetic approach that evaluates the face as a whole instead of treating only one feature at a time.",
      "The goal is to support harmony between your features, improve the appearance of proportion, and create a refreshed result that still looks like you. Your provider reviews your goals, facial structure, profile, symmetry, volume patterns, movement, skin quality, treatment history, and comfort level before recommending a plan."
    ],
    whoTitle: "Who May Be Interested In Facial Balancing?",
    whoCopy: "Facial balancing may be a good fit for clients who feel like one feature is affecting the overall harmony of their face, or who want a more complete treatment plan instead of guessing which area to treat.",
    whoFor: ["Facial proportion","Profile balance","Volume loss","Chin or jawline definition","Lip balance","Cheek support","Under eye hollowing","Lower face heaviness","Facial asymmetry","Natural looking refinement","Full face refresh goals","Personalized planning"],
    candidacyNote: "Final treatment recommendations are always determined after provider evaluation.",
    optionsTitle: "Common Areas Evaluated During Facial Balancing",
    optionsCopy: "Facial balancing can involve several areas depending on your anatomy, goals, and provider recommendation. Some clients may benefit from a staged plan.",
    paths: [
      ["Lips, Cheeks, and Chin","These features may be evaluated together to support proportion, profile balance, volume, and a refreshed appearance.",["Lip balance","Cheek support","Chin projection","Facial proportion"],"Discuss Feature Balance"],
      ["Jawline and Lower Face","The lower face may be evaluated for definition, harmony, volume patterns, muscle movement, or laxity concerns.",["Jawline definition","Lower face heaviness","Mouth area support","Profile balance"],"Discuss Lower Face Balance"],
      ["Under Eyes and Temples","Careful evaluation may help determine whether filler, PRF, skin support, or another approach is appropriate.",["Under eye hollowing","Tired appearance","Temple support, if appropriate","Provider guidance"],"Discuss Under Eye Support"],
      ["Brows, Neck, and Facial Movement","Neurotoxins or other options may be discussed when movement, neck bands, or lower face muscle activity affect the overall plan.",["Facial movement","Brows","Neck and jawline","Muscle related concerns"],"Discuss Movement Related Concerns"],
      ["Full Face Profile","A full face assessment helps identify which areas matter most and whether a staged approach is appropriate.",["Overall harmony","Profile balance","Multiple concerns","Natural looking refinement"],"Explore Full Face Planning"]
    ],
    benefitsTitle: "Why Clients Consider Facial Balancing",
    benefits: [
      ["Looks At The Whole Face","Facial balancing considers how your features work together instead of treating one area in isolation."],
      ["Supports Natural Looking Harmony","The goal is to create refreshed, balanced results that fit your features and do not look overdone."],
      ["Helps You Avoid Guessing","A consultation can help identify which areas may matter most for your goals."],
      ["Can Combine Treatment Options","Depending on your needs, your plan may involve filler, neurotoxins, Sculptra, Radiesse, PDO threads, skin support, or a staged plan."],
      ["Personalized Provider Guidance","Your provider determines what is appropriate based on your anatomy, history, comfort level, and desired outcome."]
    ],
    candidatesTitle: "Who May Be An Ideal Candidate For Facial Balancing?",
    candidatesCopy: "An ideal candidate for facial balancing is someone who wants a personalized, provider guided approach to facial harmony and natural looking refinement.",
    candidates: ["Want a more balanced or refreshed appearance","Are unsure which treatment area matters most","Want to improve proportion or profile balance","Are interested in filler, neurotoxins, Sculptra, Radiesse, or a combination plan","Want natural looking refinement","Understand that results vary","Are open to a consultation and safety review","Are willing to follow pre care and aftercare instructions"],
    expectTitle: "What Happens During A Facial Balancing Appointment?",
    downtimeTitle: "Is There Downtime With Facial Balancing?",
    downtime: "Downtime depends on which treatments are included in your facial balancing plan. Temporary swelling, redness, tenderness, bruising, firmness, or minor discomfort may occur. Your provider will explain what to expect based on your specific treatment plan.",
    steps: [
      ["Consultation and Goal Review","Your provider asks about your goals, concerns, treatment history, comfort level, and what kind of result you want."],
      ["Full Face Assessment","Your provider evaluates facial structure, symmetry, volume, profile balance, skin quality, and facial movement."],
      ["Treatment Planning","Your provider explains which areas may be contributing most and whether filler, neurotoxins, Sculptra, Radiesse, PDO threads, or another option may be appropriate."],
      ["Treatment, If Appropriate","If you are a candidate and ready to move forward, treatment may be performed according to your personalized plan."],
      ["Aftercare and Follow Up","You receive aftercare instructions, expectations, and guidance on whether a staged approach or follow up may be recommended."]
    ],
    focusEyebrow: "Treatment Areas",
    focusTitle: "Common Areas Evaluated During Facial Balancing",
    focusItems: ["Lips","Cheeks","Chin","Jawline","Under eyes","Temples, if appropriate","Smile lines","Marionette area","Lower face","Brows","Neck and jawline","Full face profile","Overall facial harmony"],
    resultsTitle: "What Results Can You Expect From Facial Balancing?",
    resultsCopy: "Facial balancing results depend on the treatments used, areas treated, anatomy, product choice, placement, dosage, skin quality, treatment history, and individual response. Some changes may be visible sooner, while others may develop gradually over time.",
    comparisonTitle: "Facial Balancing, Fillers, Botox, Sculptra, or PDO Threads?",
    comparisons: [
      ["Facial Balancing","Best for clients who want a full face evaluation and personalized plan instead of treating one isolated concern."],
      ["Dermal Fillers","Often discussed for volume, contour, lips, cheeks, chin, jawline, under eyes, and facial structure."],
      ["Botox or Neurotoxins","Often discussed for expression lines, muscle movement, jawline slimming, neck bands, and lower face muscle concerns."],
      ["Sculptra","Often discussed for gradual collagen support and natural looking facial rejuvenation over time."],
      ["Radiesse","Often discussed for structure, contour, and collagen stimulating support."],
      ["PDO Threads","Often discussed for subtle lifting or skin support in appropriate candidates."]
    ],
    comparisonCta: "Not sure whether facial balancing, filler, neurotoxins, Sculptra, Radiesse, or PDO threads fits your goals? Start with the Injectable Treatment Assessment.",
    safetyTitle: "Facial Balancing Requires Provider Skill and Careful Planning",
    safetyCopy: [
      "Because facial balancing may involve multiple treatment areas or treatment types, provider evaluation is important. Before treatment, your provider reviews your goals, treatment history, medical history, current concerns, previous injectables, allergies, medications, and any factors that may affect candidacy.",
      "Tell your provider if you are pregnant, breastfeeding, have active infection, recent dental work or upcoming dental procedures, a history of reactions to injectable products, autoimmune concerns, bleeding concerns, medication concerns, previous filler or threads, or any health issue that should be reviewed.",
      "Potential risks depend on the treatments used and may include swelling, bruising, tenderness, redness, lumps, asymmetry, infection, inflammation, vascular complications, thread related concerns, or other adverse effects. Some uses or treatment areas may be considered off label."
    ],
    disclaimer: "This page is for educational purposes only and does not replace medical advice, diagnosis, consultation, or provider evaluation. Final treatment recommendations depend on your individual goals, anatomy, skin quality, medical history, treatment history, and what is appropriate for you. Individual results vary.",
    providerTitle: "Facial Balancing Guided By A Nurse Practitioner and Certified Injector",
    providerCopy: "Elite VitaMed takes a provider led approach to facial balancing and injectable treatment planning. Your care is guided by a Nurse Practitioner and certified injector who understands anatomy, proportion, facial movement, safety, and natural looking results.",
    localEyebrow: "New Hampshire Facial Balancing Treatment",
    localTitle: "Facial Balancing Consultations in New Hampshire",
    localCopy: "Elite VitaMed offers facial balancing consultations and treatment planning in New Hampshire and surrounding areas. This provider led approach helps clients explore fillers, Botox or neurotoxins, Sculptra, Radiesse, PDO threads, skin support, and full face rejuvenation with careful guidance.",
    related: [["Injectables","#injectables"],["Dermal Fillers","#dermal-fillers"],["Botox or Neurotoxins","#botox-neurotoxins"],["Sculptra","#sculptra"],["Non Surgical Face Lift","#non-surgical-face-lift"],["Injectable Treatment Assessment","#assessment"]],
    consultationEyebrow: "Not Sure What You Need?",
    consultationTitle: "Start With The Injectable Treatment Assessment",
    consultationCopy: "If you are unsure whether facial balancing, dermal fillers, Botox or neurotoxins, Sculptra, Radiesse, PDO threads, or another injectable option fits your goals, start with the Injectable Treatment Assessment.",
    faqTitle: "Facial Balancing Questions",
    faqs: [
      ["What is facial balancing?","Facial balancing is a personalized aesthetic approach that evaluates the face as a whole instead of treating one isolated area. It may involve fillers, neurotoxins, Sculptra, Radiesse, PDO threads, skin support, or a staged treatment plan."],
      ["Is facial balancing the same as filler?","Not always. Filler may be part of facial balancing, but facial balancing is the overall planning approach."],
      ["Who is facial balancing for?","Facial balancing may be a good fit for clients who want a more harmonious, refreshed appearance and are unsure which area or treatment would make the biggest difference."],
      ["What areas are commonly treated?","Common areas may include lips, cheeks, chin, jawline, under eyes, smile lines, lower face, brows, neck, and overall profile balance."],
      ["Will facial balancing make me look overdone?","The goal is natural looking refinement. Your treatment plan is customized to your features, goals, and comfort level."],
      ["Can facial balancing be done in one appointment?","Sometimes, but not always. Some clients may benefit from a staged approach depending on the treatments involved, amount needed, budget, comfort level, and safety considerations."],
      ["What is the difference between facial balancing and a non surgical face lift?","Facial balancing focuses on overall harmony, proportion, and feature balance. A non surgical face lift is usually more focused on lifting, support, and rejuvenation without surgery."],
      ["Is there downtime?","Downtime depends on the treatments used. Temporary swelling, redness, tenderness, bruising, or firmness may occur with injectables."],
      ["How do I know what I need?","Start with the Injectable Treatment Assessment or book a consultation. Your provider can evaluate your goals, facial structure, and treatment options."],
      ["Can facial balancing include Botox?","Yes. Botox or neurotoxins may be included if muscle movement, expression lines, jawline slimming, or lower face muscle activity is part of the concern."],
      ["Can facial balancing include Sculptra or Radiesse?","Yes. Sculptra or Radiesse may be discussed if collagen support, structure, or longer term rejuvenation goals are part of the plan."],
      ["Who performs facial balancing treatments?","Facial balancing treatments are performed by a Nurse Practitioner and certified injector."]
    ],
    finalTitle: "Ready To Explore Facial Balancing?",
    finalCopy: "Book your appointment, start the Injectable Treatment Assessment, or request a phone consultation if you are not sure where to begin."
  });
}

function nonSurgicalFaceLiftPage() {
  return detailedTreatmentCategoryPage({
    eyebrow: "Non Surgical Face Lift in New Hampshire",
    title: "Lift, Refresh, and Rebalance Your Look Without Surgery",
    subheadline: "Elite VitaMed offers non surgical face lift consultations and treatment planning for clients interested in a refreshed, lifted, and more balanced appearance without traditional surgery.",
    supportingCopy: "A non surgical face lift is not one single treatment. It is a personalized approach that may include dermal fillers, Botox or neurotoxins, Sculptra, Radiesse, PDO threads, skin tightening, or facial balancing depending on your goals and candidacy.",
    primaryCta: "Book Your Appointment",
    secondaryCta: "Start Injectable Assessment",
    thirdCta: "Request A Phone Consultation",
    trustLine: "Performed or guided by a Nurse Practitioner and certified injector.",
    icon: "sparkle",
    introEyebrow: "What It Is",
    introTitle: "What Is A Non Surgical Face Lift?",
    introCopy: [
      "A non surgical face lift is a personalized aesthetic treatment plan designed to support a more lifted, refreshed, and balanced appearance without traditional surgery.",
      "Instead of using one standard procedure, a non surgical face lift may combine different treatment options based on what is causing the concern. The goal is to create a natural looking refresh, not an overfilled or overdone appearance."
    ],
    whoTitle: "Who May Be Interested In A Non Surgical Face Lift?",
    whoCopy: "A non surgical face lift may be a good fit for clients who want a more refreshed or supported appearance but are not ready for surgery.",
    whoFor: ["Mild sagging","Lower face heaviness","Loss of facial volume","Softening jawline definition","Hollow or tired looking features","Smile lines or marionette lines","Skin laxity","Neck or lower face concerns","Facial imbalance","Early signs of aging","A refreshed look without surgery","Personalized combination planning"],
    candidacyNote: "Final treatment recommendations are always determined after provider evaluation.",
    optionsTitle: "Explore Non Surgical Face Lift Treatment Paths",
    optionsCopy: "A non surgical face lift may combine several treatment types based on anatomy, goals, skin quality, laxity, and provider recommendation. It does not replace a surgical facelift.",
    paths: [
      ["Dermal Fillers and Radiesse","Fillers or Radiesse may be discussed for volume support, structure, contour, cheeks, chin, jawline, and lower face rejuvenation.",["Volume support","Facial structure","Jawline definition","Lower face balance"],"Discuss Fillers and Radiesse"],
      ["Botox or Neurotoxins","Neurotoxins may be discussed for expression lines, muscle movement, lower face concerns, jawline slimming, neck bands, or a Nefertiti Lift.",["Expression lines","Muscle movement","Jawline and neck","Lower face balance"],"Discuss Neurotoxins"],
      ["Sculptra","Sculptra may be considered for gradual collagen support and natural looking facial rejuvenation over time.",["Collagen support","Gradual results","Facial rejuvenation","Long term planning"],"Discuss Sculptra"],
      ["PDO Threads","PDO threads may be discussed for subtle lifting, mild laxity, and skin support in appropriate candidates.",["Subtle lift","Mild laxity","Lower face support","Careful candidacy review"],"Discuss PDO Threads"],
      ["Skin Tightening and Facial Balancing","Skin support or facial balancing may be part of a staged plan for firmness, texture, harmony, and natural looking refresh goals.",["Skin firmness","Texture support","Full face harmony","Staged planning"],"Explore Combination Planning"]
    ],
    benefitsTitle: "Why Clients Consider A Non Surgical Face Lift",
    benefits: [
      ["Supports A Refreshed Appearance","A non surgical face lift may help improve the appearance of tired, hollow, sagging, or less defined features."],
      ["Personalized To Your Face","Your provider evaluates your full face instead of treating one isolated area."],
      ["Can Combine Treatment Options","Depending on your goals, your plan may include fillers, neurotoxins, PDO threads, Sculptra, Radiesse, skin tightening, or facial balancing."],
      ["No Traditional Surgery","This approach may fit clients who want non surgical rejuvenation and are not ready for a surgical facelift."],
      ["Provider Guided Planning","Your plan is built around anatomy, skin quality, treatment history, comfort level, and realistic expectations."]
    ],
    candidatesTitle: "Who May Be An Ideal Candidate For A Non Surgical Face Lift?",
    candidatesCopy: "An ideal candidate for a non surgical face lift is someone with mild to moderate aesthetic concerns who wants a provider guided, non surgical approach to facial rejuvenation.",
    candidates: ["Want a more refreshed or lifted appearance","Have mild sagging or early laxity","Have volume loss or facial hollowing","Want better facial balance or structure","Are not ready for surgery","Understand results are not the same as a surgical facelift","Are open to combination treatment planning","Want realistic expectations before beginning"],
    expectTitle: "What Happens During A Non Surgical Face Lift Consultation?",
    downtimeTitle: "Is There Downtime With A Non Surgical Face Lift?",
    downtime: "Downtime depends on which treatments are included in your plan. Temporary swelling, redness, tenderness, bruising, firmness, tightness, sensitivity, or minor discomfort may occur depending on the treatments used. Your provider will explain what to expect.",
    steps: [
      ["Consultation and Goal Review","Your provider reviews your goals, concerns, treatment history, medical history, comfort level, and desired outcome."],
      ["Full Face Evaluation","Your provider evaluates structure, volume loss, skin quality, laxity, symmetry, muscle movement, jawline support, and lower face balance."],
      ["Treatment Planning","Your provider explains which options may be appropriate and whether a staged plan is recommended."],
      ["Treatment, If Appropriate","If you are a candidate and ready to move forward, treatment may be performed according to your personalized plan."],
      ["Aftercare and Follow Up","You receive aftercare instructions based on the treatments used and guidance on follow up."]
    ],
    focusEyebrow: "Treatment Areas",
    focusTitle: "Common Areas Evaluated For A Non Surgical Face Lift",
    focusItems: ["Cheeks","Midface","Lower face","Jawline","Chin","Smile lines","Marionette lines","Under eyes","Temples, if appropriate","Neck","Brows, if appropriate","Overall facial balance","Full face profile"],
    resultsTitle: "What Results Can You Expect From A Non Surgical Face Lift?",
    resultsCopy: "Results depend on the treatments used, anatomy, skin quality, degree of laxity, volume loss, product selection, treatment areas, treatment history, and individual response. A non surgical face lift should not be expected to create the same result as a surgical facelift.",
    comparisonTitle: "Non Surgical Face Lift, Facial Balancing, Filler, Threads, or Surgical Facelift?",
    comparisons: [
      ["Non Surgical Face Lift","Best for clients who want a customized, non surgical rejuvenation plan focused on lifting, support, structure, and refresh."],
      ["Facial Balancing","Best for clients who want a full face evaluation focused on harmony, proportion, and natural looking feature balance."],
      ["Dermal Fillers","Often discussed for volume support, contour, cheeks, chin, jawline, under eyes, lips, and facial structure."],
      ["Sculptra and Radiesse","Often discussed for gradual collagen support, structure, contour, and longer term rejuvenation planning."],
      ["PDO Threads","Often discussed for subtle lifting, mild laxity, and skin support in appropriate candidates."],
      ["Surgical Facelift or Neck Lift","May be more appropriate for advanced laxity, more significant sagging, or clients seeking a more dramatic surgical result."]
    ],
    comparisonCta: "Not sure whether you need a non surgical face lift, facial balancing, filler, Sculptra, Radiesse, PDO threads, or skin tightening? Start with the Injectable Treatment Assessment.",
    safetyTitle: "Non Surgical Face Lift Planning Requires Provider Skill and Realistic Expectations",
    safetyCopy: [
      "Because a non surgical face lift may involve multiple treatment types, provider evaluation is important. Before treatment, your provider reviews goals, history, current concerns, previous injectables, allergies, medications, skin quality, and factors that may affect candidacy.",
      "Tell your provider if you are pregnant, breastfeeding, have active infection, recent dental work or upcoming dental procedures, a history of reactions to injectable products, autoimmune concerns, bleeding concerns, medication concerns, previous filler or threads, previous facial surgery, implanted devices, or any health issue that should be reviewed.",
      "Potential risks depend on the treatments used and may include swelling, bruising, tenderness, redness, lumps, asymmetry, infection, inflammation, vascular complications, thread related concerns, skin sensitivity, or other adverse effects. Some uses or treatment areas may be considered off label."
    ],
    disclaimer: "This page is for educational purposes only and does not replace medical advice, diagnosis, consultation, or provider evaluation. A non surgical face lift does not replace a surgical facelift. Final treatment recommendations depend on your individual goals, anatomy, skin quality, medical history, treatment history, and what is appropriate for you. Individual results vary.",
    providerTitle: "Non Surgical Face Lift Planning Guided By A Nurse Practitioner and Certified Injector",
    providerCopy: "Elite VitaMed takes a provider led approach to non surgical facial rejuvenation. Your care is guided by a Nurse Practitioner and certified injector who understands anatomy, facial balance, skin quality, safety, realistic expectations, and natural looking results.",
    localEyebrow: "New Hampshire Non Surgical Face Lift Care",
    localTitle: "Non Surgical Face Lift Consultations in New Hampshire",
    localCopy: "Elite VitaMed offers non surgical face lift consultations and treatment planning in New Hampshire and surrounding areas. This provider led approach helps clients explore fillers, Botox or neurotoxins, Sculptra, Radiesse, PDO threads, skin tightening, and facial balancing with careful guidance.",
    related: [["Injectables","#injectables"],["Facial Balancing","#facial-balancing"],["Dermal Fillers","#dermal-fillers"],["Sculptra","#sculptra"],["Botox or Neurotoxins","#botox-neurotoxins"],["Skin and Tightening","#skin-tightening"],["Injectable Treatment Assessment","#assessment"]],
    consultationEyebrow: "Not Sure Where To Start?",
    consultationTitle: "Start With The Injectable Treatment Assessment",
    consultationCopy: "If you are unsure whether a non surgical face lift, facial balancing, filler, Sculptra, Radiesse, PDO threads, neurotoxins, or skin tightening fits your goals, start with the Injectable Treatment Assessment.",
    faqTitle: "Non Surgical Face Lift Questions",
    faqs: [
      ["What is a non surgical face lift?","A non surgical face lift is a personalized treatment approach that may use injectables, PDO threads, skin tightening, or combination planning to support a more refreshed, lifted, and balanced appearance without traditional surgery."],
      ["Is a non surgical face lift the same as a surgical facelift?","No. A non surgical face lift does not replace a surgical facelift. Surgical procedures may be more appropriate for advanced laxity or clients seeking a more dramatic and longer lasting result."],
      ["What treatments can be included?","A plan may include dermal fillers, Botox or neurotoxins, Sculptra, Radiesse, PDO threads, skin tightening, facial balancing, or a staged combination approach."],
      ["Who is a good candidate?","A good candidate may be someone with mild to moderate concerns who wants a non surgical approach and understands that results are different from surgery."],
      ["What areas can be treated?","Common areas may include cheeks, midface, lower face, jawline, chin, under eyes, smile lines, marionette lines, neck, and overall profile."],
      ["Will I look overdone?","The goal is natural looking refinement. Your provider creates a plan based on your features, goals, comfort level, and realistic expectations."],
      ["Is there downtime?","Downtime depends on the treatments used. Temporary swelling, bruising, tenderness, redness, tightness, or sensitivity may occur."],
      ["Can I do everything in one appointment?","Sometimes, but not always. Some clients may benefit from a staged approach for safety, comfort, budget, and more natural looking progression."],
      ["How long do results last?","Duration depends on the treatments used, products selected, treatment areas, individual response, and maintenance plan."],
      ["How do I know if I need fillers, threads, or skin tightening?","Start with the Injectable Treatment Assessment or book a consultation. Your provider can evaluate anatomy, skin quality, laxity, and goals."],
      ["Can a non surgical face lift include Sculptra or Radiesse?","Yes. Sculptra or Radiesse may be discussed if collagen support, structure, or longer term rejuvenation goals are part of your plan."],
      ["Who performs non surgical face lift treatments?","Treatments are performed or guided by a Nurse Practitioner and certified injector."]
    ],
    finalTitle: "Ready To Explore A Non Surgical Face Lift?",
    finalCopy: "Book your appointment, start the Injectable Treatment Assessment, or request a phone consultation if you are not sure where to begin."
  });
}

function injectablesPage() {
  const paths = [
    ["Botox or Neurotoxins", "Botox or neurotoxins may be used to temporarily soften the appearance of expression related lines and muscle related concerns.", ["Fine lines", "Wrinkles", "Expression lines", "Jawline or lower face muscle concerns", "Neck bands", "A refreshed appearance"], "Explore Botox and Neurotoxins", "#botox-neurotoxins", "syringe"],
    ["Dermal Fillers", "Dermal fillers may be used to support volume, contour, shape, and facial balance for areas such as lips, cheeks, chin, jawline, and under eyes.", ["Volume loss", "Lip enhancement", "Cheek support", "Chin projection", "Jawline definition", "Facial balancing"], "Explore Dermal Fillers", "#dermal-fillers", "gem"],
    ["Sculptra", "Sculptra may be discussed for clients who want gradual collagen support and natural looking improvement over time.", ["Gradual improvement", "Collagen support", "Facial aging", "Volume support over time", "Natural looking rejuvenation"], "Explore Sculptra", "#sculptra", "sparkle"],
    ["Radiesse", "Radiesse may be discussed for clients who want structure, contour, and collagen stimulating support.", ["Facial structure", "Contour support", "Lower face support", "Collagen stimulation goals", "Comparing injectable options"], "Explore Radiesse", "#dermal-fillers", "gem"],
    ["PDO Threads", "PDO threads may be discussed for clients interested in subtle lifting or skin support without surgery. This option depends heavily on candidacy.", ["Mild laxity", "Subtle lift", "Lower face support", "Non surgical lifting goals", "Alternatives to surgery"], "Explore PDO Threads", "#contact", "sparkle"],
    ["Facial Balancing", "Facial balancing is a personalized approach that looks at the face as a whole instead of focusing on only one area.", ["Full face refresh goals", "Facial harmony", "Multiple areas of concern", "Clients unsure what they need", "Personalized planning"], "Explore Facial Balancing", "#facial-balancing", "users"],
    ["Non Surgical Face Lift", "A non surgical face lift approach may combine multiple injectable or skin support options based on your anatomy, goals, and provider recommendation.", ["Lower face concerns", "Mild sagging", "Volume loss", "Facial structure support", "Non surgical rejuvenation"], "Explore Non Surgical Face Lift", "#non-surgical-face-lift", "sparkle"],
    ["Injectables Consultation", "If you are not sure which injectable treatment is right for you, a consultation is the best place to start.", ["First time injectable clients", "Comparing treatment options", "Clients who want a full face plan", "Provider guidance before booking"], "Book Injectables Consultation", "#contact", "calendar"]
  ];
  const benefits = [
    ["Refreshed Appearance", "Injectables may help soften visible signs of aging and support a more rested, refreshed look."],
    ["Natural Looking Refinement", "A personalized injectable plan can help enhance your features without making you look overdone."],
    ["Facial Balance", "Injectables can be used as part of a facial balancing plan to support proportion, harmony, and structure."],
    ["Non Surgical Treatment Options", "Injectables offer non surgical options for clients who want aesthetic improvement without a surgical procedure."],
    ["Personalized Treatment Planning", "Your plan is based on your goals, anatomy, movement, treatment history, and what is appropriate for you."]
  ];
  const steps = [
    ["Consultation and Goal Review", "Your provider will ask about your goals, concerns, treatment history, medical history, and what kind of result you want."],
    ["Facial Assessment", "Your provider will evaluate your facial structure, movement, volume, symmetry, and treatment areas."],
    ["Personalized Treatment Plan", "You will receive guidance on which injectable treatment or combination of treatments may fit your goals."],
    ["Treatment", "If appropriate, your injectable treatment will be performed by a Nurse Practitioner and certified injector."],
    ["Aftercare and Follow Up Guidance", "You will receive aftercare instructions and guidance on what to expect after treatment."]
  ];
  const faqs = [
    ["What are injectable treatments?", "Injectable treatments are non surgical aesthetic treatments that may help address concerns such as lines, wrinkles, volume loss, facial balance, collagen support, and facial structure."],
    ["What injectable treatments does Elite VitaMed offer?", "Treatment options may include Botox or neurotoxins, dermal fillers, Sculptra, Radiesse, PDO threads, facial balancing, non surgical face lift options, and injectable consultations."],
    ["How do I know which injectable I need?", "If you are unsure, start with the Injectable Treatment Assessment or request a consultation. Your provider can help determine which option may fit your goals."],
    ["What is the difference between Botox and filler?", "Botox or neurotoxins are often used for expression related lines and muscle movement. Dermal fillers are often used for volume, contour, and structure."],
    ["Is Sculptra the same as filler?", "Sculptra is different from traditional dermal filler because it is often discussed for gradual collagen support over time."],
    ["What is facial balancing?", "Facial balancing is a personalized approach that looks at the face as a whole and may involve multiple injectable options."],
    ["Are injectables painful?", "Most injectable treatments are generally quick and tolerable, but comfort varies by client and treatment area."],
    ["Is there downtime after injectables?", "Downtime depends on the treatment and areas treated. Temporary swelling, redness, tenderness, or bruising may occur."],
    ["How long do injectable results last?", "Duration varies depending on the injectable used, treatment area, individual response, metabolism, and treatment plan."],
    ["Will I look overdone?", "The goal at Elite VitaMed is natural looking refinement. Your treatment plan is customized to your goals, facial features, and comfort level."],
    ["Can I get injectables at home?", "Elite VitaMed offers mobile or in home concierge appointments in New Hampshire and surrounding areas, depending on availability and service area."],
    ["Who performs injectable treatments?", "Injectable treatments are performed by a Nurse Practitioner and certified injector."]
  ];
  return `
    <section class="treatment-detail-hero hero-gradient -mt-[200px] overflow-hidden bg-navy-deep pt-[200px] text-white">${particles()}<div class="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pt-24"><div class="reveal max-w-4xl"><p class="eyebrow">Mobile Injectable Treatments in New Hampshire</p><h1 class="mt-4 text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">Injectables Designed To Help You Look Refreshed, Balanced, and Confident</h1><div class="gold-rule mt-6"><span></span></div><p class="hero-copy mt-6 max-w-3xl leading-8">Elite VitaMed offers Botox or neurotoxins, dermal fillers, Sculptra, Radiesse, PDO threads, facial balancing, and injectable consultations performed by a Nurse Practitioner and certified injector.</p><p class="hero-copy mt-4 max-w-3xl leading-7">Whether you want to soften fine lines, restore volume, support facial balance, or create a more refreshed appearance, your injectable treatment plan should be personalized to your goals, facial structure, treatment history, and comfort level.</p><div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a><a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Injectable Assessment</a></div><p class="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-soft-gold/85">${icon("shield")} Performed by a Nurse Practitioner and certified injector.</p></div></div></section>
    <section class="section-shell bg-white"><div class="mx-auto grid max-w-7xl gap-9 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div><p class="eyebrow">What They Are</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">What Are Injectable Treatments?</h2><p class="mt-5 leading-8 text-ink/70">Injectable treatments are non surgical aesthetic treatments designed to address concerns such as fine lines, wrinkles, volume loss, facial structure, facial balance, collagen support, and signs of aging.</p><p class="mt-4 leading-8 text-ink/70">Different injectable treatments work in different ways. Some relax muscle movement, some support volume or contour, and others may support collagen stimulation or subtle lifting goals.</p></div><div><p class="eyebrow">Who They Help</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Who May Be A Good Fit For Injectables?</h2><div class="mt-5 flex flex-wrap gap-2">${["Fine lines or wrinkles","Forehead lines","Frown lines","Crow's feet","Volume loss","Thin lips","Cheek support","Chin or jawline definition","Under eye hollowing","Smile lines","Lower face heaviness","Facial imbalance","Collagen loss","A tired appearance"].map(x=>`<span class="treatment-best-chip">${x}</span>`).join("")}</div><p class="mt-5 text-sm leading-7 text-ink/60">Final treatment recommendations are always determined after provider evaluation.</p></div></div></section>
    <section class="section-shell bg-ivory"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Injectable Treatment Options</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Explore Injectable Treatment Paths</h2><p class="mt-4 leading-8 text-ink/68">Each injectable option serves a different purpose. Your provider can help determine which option, or combination of options, may fit your goals.</p></div><div class="mt-10 grid gap-5 md:grid-cols-2">${paths.map(x=>`<article class="luxe-card flex flex-col p-6"><div class="icon-badge mb-4">${icon(x[5])}</div><h3 class="font-serif text-3xl font-semibold text-navy">${x[0]}</h3><p class="mt-3 text-sm leading-7 text-ink/66">${x[1]}</p><div class="mt-5 flex flex-wrap gap-2">${x[2].map(y=>`<span class="treatment-best-chip">${y}</span>`).join("")}</div><div class="mt-auto pt-6"><a href="${x[4]}" class="btn btn-navy justify-center">${icon("arrow")} ${x[3]}</a></div></article>`).join("")}</div></div></section>
    <section class="section-shell bg-mist"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Benefits</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Why Clients Choose Injectables</h2></div><div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">${benefits.map(x=>`<article class="luxe-card p-5"><div class="icon-badge mb-4">${icon("sparkle")}</div><h3 class="font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-3 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div></div></section>
    <section class="section-shell bg-ivory"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><article><p class="eyebrow">Candidacy</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Who May Be An Ideal Candidate For Injectables?</h2><p class="mt-4 leading-8 text-ink/70">An ideal candidate wants a personalized, non surgical approach to aesthetic care and understands that the best treatment depends on individual goals, anatomy, history, and provider evaluation.</p><div class="mt-5 flex flex-wrap gap-2">${["Natural looking refinement","Softening lines or wrinkles","Restoring volume or structure","A balanced appearance","Provider led planning","Consultation and safety review"].map(x=>`<span class="treatment-best-chip">${x}</span>`).join("")}</div><p class="mt-5 text-sm leading-7 text-ink/60">Final candidacy is always confirmed by the provider.</p></article><article><p class="eyebrow">Treatment Areas</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Common Injectable Treatment Areas</h2><p class="mt-4 leading-8 text-ink/70">Injectables may be discussed for several areas of the face, jawline, and neck. The right areas depend on your goals and provider evaluation.</p><div class="mt-5 flex flex-wrap gap-2">${["Forehead","Frown lines","Crow's feet","Brows","Lips","Cheeks","Chin","Jawline","Under eyes","Smile lines","Lower face","Neck bands","Masseter muscles","Full face balancing"].map(x=>`<span class="treatment-option-chip">${x}</span>`).join("")}</div></article></div></section>
    <section class="section-shell bg-white"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><p class="eyebrow">What To Expect</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">What Happens During An Injectable Appointment?</h2><p class="mt-4 leading-8 text-ink/68">Downtime depends on the type of injectable treatment, the areas treated, and your individual response. Your provider will explain what to expect based on your plan.</p></div><div class="grid gap-4 sm:grid-cols-2">${steps.map((x,i)=>`<article class="rounded-2xl border border-navy/10 bg-ivory p-5"><p class="treatment-card-label">Step ${i+1}</p><h3 class="mt-2 font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-2 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div></div></section>
    <section class="section-shell bg-mist"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:px-8"><article><p class="eyebrow">Treatment Comparison</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Which Injectable Option May Fit Your Goals?</h2><div class="mt-6 grid gap-3 sm:grid-cols-2">${paths.slice(0,6).map(x=>`<div class="rounded-xl border border-navy/10 bg-white p-4"><h3 class="font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-2 text-sm leading-6 text-ink/66">${x[1]}</p></div>`).join("")}</div><a href="#assessment" class="btn btn-navy mt-6 justify-center">${icon("sparkle")} Start Injectable Assessment</a></article><article class="rounded-[1.5rem] border border-navy/10 bg-white p-6 sm:p-8"><p class="eyebrow">Results</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy">What Results Can You Expect From Injectables?</h2><p class="mt-4 leading-8 text-ink/70">Injectable results depend on the treatment used, areas treated, product choice, anatomy, treatment history, dosage, placement, and individual response.</p><p class="mt-4 text-sm leading-7 text-ink/64">Some treatments create visible changes sooner, while others develop gradually. The goal is to create a result that feels refreshed, balanced, and aligned with your natural features. Individual results vary.</p></article></div></section>
    <section class="section-shell bg-ivory"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><article><p class="eyebrow">Your Provider</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Injectable Care Performed By A Nurse Practitioner and Certified Injector</h2><p class="mt-4 leading-8 text-ink/70">Elite VitaMed takes a provider led approach to injectable care. Your treatment is guided by facial anatomy, natural looking results, safety, and personalized planning.</p><div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="#about" class="btn btn-navy justify-center">${icon("users")} Meet Tiana</a><a href="#contact" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("calendar")} Book A Consultation</a></div></article><article><p class="eyebrow">New Hampshire Concierge Injectable Care</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Mobile Injectables in New Hampshire</h2><p class="mt-4 leading-8 text-ink/70">Elite VitaMed offers mobile injectable treatments in New Hampshire and surrounding areas. This concierge model allows clients to receive premium aesthetic care in a private, comfortable setting while still being treated by a qualified provider.</p></article></div></section>
    <section class="section-shell bg-white"><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><p class="eyebrow">Safety</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Provider Review and Safety Come First</h2><p class="mt-5 leading-8 text-ink/70">Injectable treatments should always be performed by a qualified provider with appropriate training, product knowledge, and an understanding of facial anatomy. Before treatment, your provider will review your goals, treatment history, medical history, current concerns, and any factors that may affect candidacy.</p><p class="mt-5 rounded-2xl border border-champagne/25 bg-ivory p-5 text-sm leading-7 text-ink/65">This page is for educational purposes only and does not replace medical advice, diagnosis, consultation, or provider evaluation. Final treatment recommendations depend on your individual goals, anatomy, medical history, treatment history, and what is appropriate for you.</p></div></section>
    ${homeFinancing()}
    <section class="section-shell bg-mist"><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><div class="text-center"><p class="eyebrow">Frequently Asked Questions</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Injectables Questions</h2></div><div class="mt-8 space-y-3">${faqs.map(x=>`<details class="faq-item"><summary><span>${x[0]}</span>${icon("arrow")}</summary><p>${x[1]}</p></details>`).join("")}</div></div></section>
    <section class="bg-navy-deep px-4 py-16 text-white"><div class="mx-auto max-w-7xl rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 text-center sm:px-10"><p class="eyebrow">Not Sure What You Need?</p><h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold sm:text-5xl">Ready To Explore Injectable Treatments?</h2><p class="mx-auto mt-4 max-w-3xl leading-8 text-white/70">Book your appointment, start the Injectable Treatment Assessment, or request a phone consultation if you are not sure where to begin.</p><div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"><a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a><a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Injectable Assessment</a><a href="#contact" class="btn border border-white/25 bg-white text-navy justify-center">${icon("phone")} Request A Phone Consultation</a></div></div></section>
  `;
}

function regenerativeAestheticsPage() {
  const paths = [
    ["PRP", "PRP, or platelet rich plasma, uses a processed sample of your own blood to concentrate plasma components that may be used in certain aesthetic or wellness treatment plans.", ["Hair restoration goals", "Skin rejuvenation", "Collagen support", "A natural approach", "Long term planning"], "Explore PRP"],
    ["PRF", "PRF, or platelet rich fibrin, is another blood derived treatment option that may be discussed for gradual regenerative aesthetic support.", ["Skin quality support", "Under eye discussions", "Natural looking support", "Collagen support", "Comparing PRP and PRF"], "Explore PRF"],
    ["Hair Restoration", "Regenerative hair restoration treatments may be discussed for clients experiencing hair thinning or early hair density concerns.", ["Hair thinning", "Early density concerns", "Non surgical options", "Long term hair support", "Provider guidance"], "Explore Hair Restoration"],
    ["Skin Rejuvenation", "Regenerative skin rejuvenation treatments may be used as part of a plan to support texture, tone, glow, and overall skin quality.", ["Dull skin", "Texture concerns", "Uneven tone", "Early aging concerns", "Gradual improvement"], "Explore Skin Rejuvenation"],
    ["Collagen Stimulation Treatments", "Collagen stimulation treatments may be discussed for clients who want gradual support for skin firmness, texture, and long term aesthetic maintenance.", ["Collagen loss", "Skin quality", "Gradual rejuvenation", "Long term planning", "Subtle support"], "Explore Collagen Stimulation"]
  ];
  const benefits = [
    ["Gradual, Natural Looking Support", "Regenerative treatments may be considered by clients who prefer a more gradual approach to aesthetic improvement."],
    ["Skin Quality Focus", "These treatments may support goals related to texture, tone, glow, and overall skin appearance."],
    ["Hair Restoration Support", "Regenerative options such as PRP may be discussed for clients interested in hair restoration support."],
    ["Long Term Planning", "Regenerative aesthetics can be part of a broader plan for ongoing skin, hair, and aesthetic maintenance."],
    ["Personalized Provider Guidance", "Your treatment plan is based on your goals, history, treatment area, and what is appropriate for you."]
  ];
  const steps = [
    ["Consultation and Goal Review", "Your provider will review your goals, concerns, treatment history, medical history, and what you are hoping to improve."],
    ["Treatment Area Evaluation", "Your provider will evaluate the treatment area, whether that is skin, scalp, under eyes, or another area of concern."],
    ["Personalized Treatment Plan", "You will receive guidance on which regenerative option may fit your goals and what expectations are realistic."],
    ["Treatment", "If appropriate, your regenerative treatment will be performed by a Nurse Practitioner and certified injector."],
    ["Aftercare and Follow Up", "You will receive aftercare instructions and follow up guidance based on the treatment performed."]
  ];
  const faqs = [
    ["What is regenerative aesthetics?", "Regenerative aesthetics is a category of treatments focused on supporting natural rejuvenation, skin quality, hair restoration goals, collagen support, and long term aesthetic planning."],
    ["What treatments are included under regenerative aesthetics?", "This category may include PRP, PRF, hair restoration, skin rejuvenation, and collagen stimulation treatments."],
    ["What is PRP?", "PRP stands for platelet rich plasma. It involves processing a sample of your own blood to concentrate platelet rich plasma that may be used in certain aesthetic or hair restoration treatment plans."],
    ["What is PRF?", "PRF stands for platelet rich fibrin. It is another blood derived treatment option that may be discussed for regenerative aesthetic support."],
    ["Can regenerative aesthetics help with hair thinning?", "PRP or PRF may be discussed for clients interested in hair restoration support. Whether it is appropriate depends on your hair loss pattern, health history, goals, and provider evaluation."],
    ["Can regenerative aesthetics help with skin rejuvenation?", "Regenerative treatments may be discussed for skin quality, texture, tone, collagen support, and overall rejuvenation goals."],
    ["How many treatments will I need?", "The number of treatments depends on the treatment selected, treatment area, goals, individual response, and provider recommendation."],
    ["Is there downtime?", "Downtime depends on the specific treatment and area. Temporary redness, swelling, tenderness, bruising, or irritation may occur."],
    ["Are regenerative results immediate?", "Some regenerative aesthetic results may develop gradually over time. Your provider will explain realistic expectations."],
    ["Who performs regenerative aesthetic treatments?", "Treatments are performed by a Nurse Practitioner and certified injector."],
    ["Am I a candidate for regenerative aesthetics?", "Candidacy depends on your goals, health history, treatment area, and what is appropriate for you."],
    ["Should I start with regenerative aesthetics or injectables?", "It depends on your goals. If you are unsure, start with the Full Treatment Assessment or request a phone consultation."]
  ];
  return `
    <section class="treatment-detail-hero hero-gradient -mt-[200px] overflow-hidden bg-navy-deep pt-[200px] text-white">${particles()}<div class="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pt-24"><div class="reveal max-w-4xl"><p class="eyebrow">Regenerative Aesthetics in New Hampshire</p><h1 class="mt-4 text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">Support Natural Rejuvenation With Provider Led Regenerative Aesthetics</h1><div class="gold-rule mt-6"><span></span></div><p class="hero-copy mt-6 max-w-3xl leading-8">Elite VitaMed offers regenerative aesthetic treatments designed to support skin quality, hair restoration goals, collagen support, and natural looking rejuvenation.</p><p class="hero-copy mt-4 max-w-3xl leading-7">Whether you are interested in PRP, PRF, hair restoration, skin rejuvenation, or collagen stimulation treatments, your care is guided by a Nurse Practitioner and certified injector.</p><div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a><a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Treatment Assessment</a></div><p class="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-soft-gold/85">${icon("shield")} Performed by a Nurse Practitioner and certified injector.</p></div></div></section>
    <section class="section-shell bg-white"><div class="mx-auto grid max-w-7xl gap-9 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div><p class="eyebrow">What It Is</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">What Is Regenerative Aesthetics?</h2><p class="mt-5 leading-8 text-ink/70">Regenerative aesthetics is a treatment category focused on supporting natural rejuvenation, skin quality, hair restoration goals, and collagen related concerns.</p><p class="mt-4 leading-8 text-ink/70">These treatments may be discussed for clients who want to improve skin appearance, support hair restoration goals, or explore gradual, natural looking improvement.</p></div><div><p class="eyebrow">Who It Helps</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Who May Be Interested In Regenerative Aesthetics?</h2><div class="mt-5 flex flex-wrap gap-2">${["Hair thinning","Skin quality","Dull skin","Texture concerns","Collagen loss","Early signs of aging","Skin rejuvenation","Long term maintenance","Natural looking improvement"].map(x=>`<span class="treatment-best-chip">${x}</span>`).join("")}</div><p class="mt-5 text-sm leading-7 text-ink/60">Final candidacy is always determined by provider evaluation.</p></div></div></section>
    <section class="section-shell bg-ivory"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Treatment Options</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Explore Regenerative Aesthetic Treatments</h2><p class="mt-4 leading-8 text-ink/68">Each regenerative option supports a different goal. Your provider can help determine which path may fit your skin, hair, and long term aesthetic plan.</p></div><div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">${paths.map(x=>`<article class="luxe-card flex flex-col p-6"><div class="icon-badge mb-4">${icon("sparkle")}</div><h3 class="font-serif text-3xl font-semibold text-navy">${x[0]}</h3><p class="mt-3 text-sm leading-7 text-ink/66">${x[1]}</p><div class="mt-5 flex flex-wrap gap-2">${x[2].map(y=>`<span class="treatment-best-chip">${y}</span>`).join("")}</div><div class="mt-auto pt-6"><a href="#contact" class="btn btn-navy justify-center">${icon("arrow")} ${x[3]}</a></div></article>`).join("")}</div></div></section>
    <section class="section-shell bg-mist"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Benefits</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Why Clients Consider Regenerative Aesthetics</h2></div><div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">${benefits.map(x=>`<article class="luxe-card p-5"><div class="icon-badge mb-4">${icon("sparkle")}</div><h3 class="font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-3 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div></div></section>
    <section class="section-shell bg-white"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><p class="eyebrow">What To Expect</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">What Happens During A Regenerative Aesthetics Appointment?</h2><p class="mt-4 leading-8 text-ink/68">Downtime depends on the specific treatment, area, and your individual response. Temporary redness, swelling, tenderness, sensitivity, bruising, or mild irritation may occur.</p></div><div class="grid gap-4 sm:grid-cols-2">${steps.map((x,i)=>`<article class="rounded-2xl border border-navy/10 bg-ivory p-5"><p class="treatment-card-label">Step ${i+1}</p><h3 class="mt-2 font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-2 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div></div></section>
    <section class="section-shell bg-ivory"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><article><p class="eyebrow">Treatment Areas</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Common Regenerative Aesthetic Treatment Areas</h2><div class="mt-5 flex flex-wrap gap-2">${["Scalp and hairline","Under eyes","Face","Neck","Decollete","Texture concerns","Dull skin","Areas for collagen support"].map(x=>`<span class="treatment-option-chip">${x}</span>`).join("")}</div></article><article><p class="eyebrow">Results</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">What Results Can You Expect?</h2><p class="mt-4 leading-8 text-ink/70">Results depend on the treatment used, treatment area, number of sessions, individual response, health history, aftercare, and provider recommendation.</p><p class="mt-4 text-sm leading-7 text-ink/64">Some clients may need a series of treatments. Some results may appear gradually rather than immediately. Individual results vary.</p></article></div></section>
    <section class="section-shell bg-white"><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><p class="eyebrow">Safety</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Provider Review and Medical Oversight Matter</h2><p class="mt-5 leading-8 text-ink/70">Regenerative aesthetics should be approached carefully and performed by a qualified provider. Before treatment, your provider reviews your goals, treatment history, medical history, current concerns, and factors that may affect candidacy.</p><p class="mt-4 leading-8 text-ink/70">Tell your provider if you are pregnant, breastfeeding, have a history of blood disorders, active infection, autoimmune concerns, medication concerns, or health issues that should be reviewed before treatment.</p><p class="mt-5 rounded-2xl border border-champagne/25 bg-ivory p-5 text-sm leading-7 text-ink/65">This page is for educational purposes only and does not replace medical advice, diagnosis, consultation, or provider evaluation. Final treatment recommendations depend on your goals, medical history, treatment history, and what is appropriate for you. Individual results vary.</p></div></section>
    ${homeFinancing()}
    <section class="section-shell bg-mist"><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><div class="text-center"><p class="eyebrow">Frequently Asked Questions</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Regenerative Aesthetics Questions</h2></div><div class="mt-8 space-y-3">${faqs.map(x=>`<details class="faq-item"><summary><span>${x[0]}</span>${icon("arrow")}</summary><p>${x[1]}</p></details>`).join("")}</div></div></section>
    <section class="bg-navy-deep px-4 py-16 text-white"><div class="mx-auto max-w-7xl rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 text-center sm:px-10"><p class="eyebrow">Not Sure What You Need?</p><h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold sm:text-5xl">Ready To Explore Regenerative Aesthetics?</h2><p class="mx-auto mt-4 max-w-3xl leading-8 text-white/70">Book your appointment, start the Full Treatment Assessment, or request a phone consultation if you are not sure where to begin.</p><div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"><a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} Book Your Appointment</a><a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} Start Treatment Assessment</a><a href="#contact" class="btn border border-white/25 bg-white text-navy justify-center">${icon("phone")} Request A Phone Consultation</a></div></div></section>
  `;
}

function detailedTreatmentCategoryPage(category) {
  const candidatesSection = category.candidates ? `
    <section class="section-shell bg-mist"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><p class="eyebrow">Candidacy</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.candidatesTitle}</h2><p class="mt-4 leading-8 text-ink/68">${category.candidatesCopy}</p><p class="mt-4 text-sm leading-7 text-ink/60">Final candidacy is always confirmed by the provider.</p></div><div class="flex flex-wrap content-start gap-2">${category.candidates.map(x=>`<span class="treatment-best-chip">${x}</span>`).join("")}</div></div></section>
  ` : "";
  const downtimeSection = category.downtimeTitle ? `
    <section class="section-shell bg-white"><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><p class="eyebrow">Downtime</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.downtimeTitle}</h2><p class="mt-5 leading-8 text-ink/70">${category.downtime}</p></div></section>
  ` : "";
  const comparisonSection = category.comparisons ? `
    <section class="section-shell bg-mist"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Treatment Comparison</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.comparisonTitle}</h2></div><div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">${category.comparisons.map(x=>`<article class="luxe-card p-5"><h3 class="font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-3 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div><div class="mt-8 text-center"><p class="leading-7 text-ink/68">${category.comparisonCta}</p><a href="#assessment" class="btn btn-navy mt-5 justify-center">${icon("sparkle")} Start Injectable Assessment</a></div></div></section>
  ` : "";
  const providerSection = category.providerTitle ? `
    <section class="section-shell bg-ivory"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><article><p class="eyebrow">Your Provider</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.providerTitle}</h2><p class="mt-4 leading-8 text-ink/70">${category.providerCopy}</p><div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="#about" class="btn btn-navy justify-center">${icon("users")} Meet Tiana</a><a href="#contact" class="btn border border-navy/15 bg-white text-navy justify-center">${icon("calendar")} Book A Consultation</a></div></article><article><p class="eyebrow">${category.localEyebrow}</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.localTitle}</h2><p class="mt-4 leading-8 text-ink/70">${category.localCopy}</p></article></div></section>
  ` : "";
  const relatedSection = category.related ? `
    <section class="section-shell bg-white"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="text-center"><p class="eyebrow">Related Treatments</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">Explore Related Treatment Options</h2></div><div class="mt-8 flex flex-wrap justify-center gap-3">${category.related.map(x=>`<a href="${x[1]}" class="rounded-full border border-navy/10 bg-mist px-5 py-3 text-sm font-bold text-navy transition hover:border-champagne hover:bg-ivory">${x[0]}</a>`).join("")}</div></div></section>
  ` : "";
  const consultationSection = category.consultationTitle ? `
    <section class="bg-navy-deep px-4 py-16 text-white"><div class="mx-auto max-w-7xl rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 text-center sm:px-10"><p class="eyebrow">${category.consultationEyebrow}</p><h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold sm:text-5xl">${category.consultationTitle}</h2><p class="mx-auto mt-4 max-w-3xl leading-8 text-white/70">${category.consultationCopy}</p><div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"><a href="#assessment" class="btn btn-gold justify-center">${icon("sparkle")} Start Injectable Assessment</a><a href="#contact" class="btn btn-ghost justify-center">${icon("calendar")} Book Your Appointment</a><a href="#contact" class="btn border border-white/25 bg-white text-navy justify-center">${icon("phone")} Request A Phone Consultation</a></div></div></section>
  ` : "";
  return `
    <section class="treatment-detail-hero hero-gradient -mt-[200px] overflow-hidden bg-navy-deep pt-[200px] text-white">${particles()}<div class="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 lg:px-8 lg:pt-24"><div class="reveal max-w-4xl"><p class="eyebrow">${category.eyebrow}</p><h1 class="mt-4 text-balance font-serif text-[2.7rem] font-semibold leading-[.98] sm:text-6xl lg:text-7xl">${category.title}</h1><div class="gold-rule mt-6"><span></span></div><p class="hero-copy mt-6 max-w-3xl leading-8">${category.subheadline}</p><p class="hero-copy mt-4 max-w-3xl leading-7">${category.supportingCopy}</p><div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} ${category.primaryCta}</a><a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} ${category.secondaryCta}</a></div><p class="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-soft-gold/85">${icon("shield")} ${category.trustLine}</p></div></div></section>
    <section class="section-shell bg-white"><div class="mx-auto grid max-w-7xl gap-9 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><div><p class="eyebrow">${category.introEyebrow}</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.introTitle}</h2>${category.introCopy.map(x=>`<p class="mt-4 leading-8 text-ink/70">${x}</p>`).join("")}</div><div><p class="eyebrow">Who It Helps</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.whoTitle}</h2><p class="mt-4 leading-8 text-ink/70">${category.whoCopy}</p><div class="mt-5 flex flex-wrap gap-2">${category.whoFor.map(x=>`<span class="treatment-best-chip">${x}</span>`).join("")}</div><p class="mt-5 text-sm leading-7 text-ink/60">${category.candidacyNote}</p></div></div></section>
    <section class="section-shell bg-ivory"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Treatment Options</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.optionsTitle}</h2><p class="mt-4 leading-8 text-ink/68">${category.optionsCopy}</p></div><div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">${category.paths.map(x=>`<article class="luxe-card flex flex-col p-6"><div class="icon-badge mb-4">${icon(category.icon)}</div><h3 class="font-serif text-3xl font-semibold text-navy">${x[0]}</h3><p class="mt-3 text-sm leading-7 text-ink/66">${x[1]}</p><div class="mt-5 flex flex-wrap gap-2">${x[2].map(y=>`<span class="treatment-best-chip">${y}</span>`).join("")}</div><div class="mt-auto pt-6"><a href="#contact" class="btn btn-navy justify-center">${icon("arrow")} ${x[3]}</a></div></article>`).join("")}</div></div></section>
    <section class="section-shell bg-mist"><div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div class="mx-auto max-w-4xl text-center"><p class="eyebrow">Benefits</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.benefitsTitle}</h2></div><div class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">${category.benefits.map(x=>`<article class="luxe-card p-5"><div class="icon-badge mb-4">${icon(category.icon)}</div><h3 class="font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-3 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div></div></section>
    ${candidatesSection}
    <section class="section-shell bg-white"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div><p class="eyebrow">What To Expect</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.expectTitle}</h2><p class="mt-4 leading-8 text-ink/68">${category.downtime}</p></div><div class="grid gap-4 sm:grid-cols-2">${category.steps.map((x,i)=>`<article class="rounded-2xl border border-navy/10 bg-ivory p-5"><p class="treatment-card-label">Step ${i+1}</p><h3 class="mt-2 font-serif text-2xl font-semibold text-navy">${x[0]}</h3><p class="mt-2 text-sm leading-6 text-ink/66">${x[1]}</p></article>`).join("")}</div></div></section>
    ${downtimeSection}
    <section class="section-shell bg-ivory"><div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8"><article><p class="eyebrow">${category.focusEyebrow}</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.focusTitle}</h2><div class="mt-5 flex flex-wrap gap-2">${category.focusItems.map(x=>`<span class="treatment-option-chip">${x}</span>`).join("")}</div></article><article><p class="eyebrow">Results</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.resultsTitle}</h2><p class="mt-4 leading-8 text-ink/70">${category.resultsCopy}</p><p class="mt-4 text-sm leading-7 text-ink/64">Individual results vary. Final expectations and recommendations are reviewed with your provider.</p></article></div></section>
    ${comparisonSection}
    <section class="section-shell bg-white"><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><p class="eyebrow">Safety</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.safetyTitle}</h2>${category.safetyCopy.map(x=>`<p class="mt-5 leading-8 text-ink/70">${x}</p>`).join("")}<p class="mt-5 rounded-2xl border border-champagne/25 bg-ivory p-5 text-sm leading-7 text-ink/65">${category.disclaimer}</p></div></section>
    ${providerSection}
    ${relatedSection}
    ${consultationSection}
    ${homeFinancing()}
    <section class="section-shell bg-mist"><div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"><div class="text-center"><p class="eyebrow">Frequently Asked Questions</p><h2 class="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">${category.faqTitle}</h2></div><div class="mt-8 space-y-3">${category.faqs.map(x=>`<details class="faq-item"><summary><span>${x[0]}</span>${icon("arrow")}</summary><p>${x[1]}</p></details>`).join("")}</div></div></section>
    <section class="bg-navy-deep px-4 py-16 text-white"><div class="mx-auto max-w-7xl rounded-[1.5rem] border border-champagne/25 bg-white/5 p-7 text-center sm:px-10"><p class="eyebrow">Your Next Step</p><h2 class="mx-auto mt-3 max-w-4xl font-serif text-4xl font-semibold sm:text-5xl">${category.finalTitle}</h2><p class="mx-auto mt-4 max-w-3xl leading-8 text-white/70">${category.finalCopy}</p><div class="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"><a href="#contact" class="btn btn-gold justify-center">${icon("calendar")} ${category.primaryCta}</a><a href="#assessment" class="btn btn-ghost justify-center">${icon("sparkle")} ${category.secondaryCta}</a><a href="#contact" class="btn border border-white/25 bg-white text-navy justify-center">${icon("phone")} ${category.thirdCta}</a></div></div></section>
  `;
}

function skinTighteningPage() {
  return detailedTreatmentCategoryPage({
    eyebrow: "Skin and Tightening Treatments in New Hampshire", title: "Refresh, Smooth, Tighten, and Rejuvenate Your Skin",
    subheadline: "Elite VitaMed offers Breeze, WonderTouch, Ultimate Glow & Lift, chemical peels, facial contouring, and microneedling with stem cells to support smoother, firmer, more refreshed looking skin.",
    supportingCopy: "Whether your goal is brighter skin, improved texture, a more contoured look, skin rejuvenation, or tightening support, your treatment plan is guided by provider evaluation, realistic expectations, and personalized care.",
    primaryCta: "Book Your Appointment", secondaryCta: "Start Treatment Assessment", thirdCta: "Request A Phone Consultation", trustLine: "Care performed by a Nurse Practitioner and certified injector.", icon: "sparkle",
    introEyebrow: "What They Are", introTitle: "What Are Skin and Tightening Treatments?", introCopy: ["Skin and tightening treatments are aesthetic options designed to support the appearance of smoother, firmer, brighter, and more refreshed looking skin.", "Your provider will help determine which option may be the best starting point based on your skin, goals, comfort level, timeline, and what is appropriate for you."],
    whoTitle: "Who May Be Interested In Skin and Tightening Treatments?", whoCopy: "This category may be a good fit for clients who want to improve the appearance of dullness, texture, laxity, firmness, skin tone, or overall radiance.", whoFor: ["Dull or tired looking skin","Skin texture","Uneven tone","Loss of firmness","Mild laxity","Fine lines","Acne scarring","Pre event glow","Facial contouring goals","Non surgical rejuvenation"], candidacyNote: "Final candidacy is always determined by provider evaluation.",
    optionsTitle: "Explore Skin and Tightening Treatment Paths", optionsCopy: "This category includes treatments that support skin glow, texture, tightening, contouring, and rejuvenation. Your provider can help determine which option may fit your goals best.",
    paths: [
      ["Breeze","A needle free skin treatment designed to support exfoliation, hydration, serum delivery, lymphatic support, and overall skin radiance.",["Glow and radiance","Hydration","Texture support","Pre event refresh"],"Explore Breeze"],
      ["WonderTouch","A radiofrequency based treatment option designed to support skin tightening, texture improvement, and a more refreshed appearance.",["Skin firmness","Mild laxity","Texture support","Neck and lower face concerns"],"Explore WonderTouch"],
      ["Ultimate Glow & Lift","A combined Breeze and WonderTouch experience designed to support radiance, hydration, texture, and firmness goals.",["Full skin refresh","Glow and tightening support","Texture and radiance","Pre event planning"],"Explore Ultimate Glow & Lift"],
      ["Chemical Peels","Skin resurfacing treatments that may help improve the appearance of texture, tone, dullness, fine lines, and certain surface level concerns.",["Uneven tone","Texture concerns","Fine lines","Skin refresh goals"],"Explore Chemical Peels"],
      ["Facial Contouring","A personalized approach for clients seeking a more defined, balanced, or sculpted appearance.",["Facial definition","Jawline support","Lower face concerns","Facial balance"],"Explore Facial Contouring"],
      ["Microneedling with Stem Cells","A skin rejuvenation treatment designed to support texture, tone, and overall skin quality with provider guided product selection.",["Skin texture","Fine lines","Acne scarring","Collagen support"],"Explore Microneedling with Stem Cells"]
    ],
    benefitsTitle: "Why Clients Consider Skin and Tightening Treatments", benefits: [["Refreshed Appearance","These treatments may help improve the appearance of tired, dull, textured, or less vibrant looking skin."],["Texture Support","Several options may be discussed for clients who want smoother, more polished looking skin."],["Firmness Goals","WonderTouch and Ultimate Glow & Lift may support tightening and firmness focused goals."],["Flexible Planning","Treatments may be used alone or as part of a broader aesthetic plan."],["Personalized To Your Skin","Your provider helps choose an option based on your skin, timeline, sensitivity, comfort level, and goals."]],
    expectTitle: "What Happens During A Skin and Tightening Appointment?", downtime: "Downtime depends on the selected treatment, intensity, area, and your individual skin response. Your provider will explain temporary effects and aftercare before treatment.",
    steps: [["Consultation and Goal Review","Your provider reviews your skin goals, treatment history, timeline, and concerns."],["Skin Evaluation","Your provider evaluates skin quality, texture, sensitivity, and treatment areas."],["Treatment Recommendation","Your provider recommends the most appropriate starting point."],["Treatment","Your selected treatment is performed according to your provider's plan."],["Aftercare and Follow Up","You receive aftercare instructions and guidance on what to expect."]],
    focusEyebrow: "Treatment Areas", focusTitle: "Common Treatment Areas", focusItems: ["Face","Neck","Jawline","Lower face","Cheeks","Chin","Decollete","Scalp, if appropriate for Breeze"],
    resultsTitle: "What Results Can You Expect?", resultsCopy: "Results depend on the selected treatment, treatment area, skin quality, number of sessions, individual response, and provider recommendation. Some goals may require a series of sessions.",
    safetyTitle: "Provider Review and Safety Come First", safetyCopy: ["Skin and tightening treatments should be approached with proper provider evaluation, realistic expectations, and careful treatment planning.", "Tell your provider if you are pregnant, breastfeeding, have active infection, open wounds, recent procedures, poor healing, implanted devices, metal implants in the treatment area, skin conditions, medication concerns, recent sun exposure, or health issues that should be reviewed."],
    disclaimer: "This page is for educational purposes only and does not replace medical advice, diagnosis, consultation, or provider evaluation. Final recommendations depend on your goals, skin quality, anatomy, history, device availability, product selection, and what is appropriate for you.",
    faqTitle: "Skin and Tightening Questions", faqs: [["What treatments does Elite VitaMed offer?","Elite VitaMed offers Breeze, WonderTouch, Ultimate Glow & Lift, chemical peels, facial contouring, and microneedling with stem cells."],["What is Breeze?","Breeze is a needle free skin treatment designed to support exfoliation, hydration, serum delivery, lymphatic support, and radiance."],["What is WonderTouch?","WonderTouch is a radiofrequency based option designed to support tightening, texture improvement, and a refreshed appearance."],["What is Ultimate Glow & Lift?","Ultimate Glow & Lift combines Breeze and WonderTouch to support glow and tightening goals."],["Is there downtime?","Downtime depends on the treatment and individual skin response. Your provider will explain what to expect."],["Can treatments be combined?","In some cases, combining treatments may be appropriate. Your provider can recommend a personalized plan."]],
    finalTitle: "Ready To Explore Skin and Tightening Treatments?", finalCopy: "Book your appointment, start the Full Treatment Assessment, or request a phone consultation if you are not sure where to begin."
  });
}

function ivWellnessPage() {
  return detailedTreatmentCategoryPage({
    eyebrow: "IV Drips and Wellness in New Hampshire", title: "Hydration, Energy, Recovery, and Wellness Support That Comes To You",
    subheadline: "Elite VitaMed offers mobile IV drip therapy, vitamin shots, and wellness support designed around hydration, energy, immunity, beauty, recovery, and overall wellness goals.",
    supportingCopy: "Whether you are feeling depleted, preparing for an event, recovering from a busy week, or looking for wellness support, your plan is guided by provider evaluation, safety screening, and personalized care.",
    primaryCta: "Book Your Appointment", secondaryCta: "Start IV Drip Assessment", thirdCta: "Request A Phone Consultation", trustLine: "Care performed by a Nurse Practitioner and certified injector.", icon: "droplet",
    introEyebrow: "What They Are", introTitle: "What Are IV Drips and Wellness Treatments?", introCopy: ["IV and wellness treatments are designed to support hydration, nutrient replenishment, energy, recovery, beauty, and overall wellness goals.", "IV drip therapy delivers fluids and selected ingredients through an IV, while vitamin shots may offer a quicker support option depending on your goals and provider recommendation."],
    whoTitle: "Who May Be Interested In IV and Wellness Support?", whoCopy: "IV and wellness treatments may be a good fit for clients looking for convenient wellness support, hydration focused care, or provider guided vitamin support.", whoFor: ["Hydration","Energy","Immunity support","Beauty and glow","Recovery","Wellness maintenance","Vitamin support","Pre event preparation","Travel support","Mobile or in home care"], candidacyNote: "Final candidacy is always determined by provider evaluation.",
    optionsTitle: "Explore IV and Wellness Treatment Paths", optionsCopy: "Each treatment path supports a different wellness goal. Your provider can help determine which option may fit your needs best.",
    paths: [
      ["IV Drip Therapy","A provider guided IV option for hydration, wellness, recovery, or nutrient focused care.",["Hydration support","Wellness support","Recovery support","Mobile IV care"],"Explore IV Drip Therapy"],
      ["Hydration IV","A straightforward hydration focused path for clients who feel depleted, dry, or run down.",["Hydration support","Travel recovery","Event preparation","Busy weeks"],"Explore Hydration IV"],
      ["Energy IV","A wellness support option for clients who want to discuss fatigue, low energy, or feeling run down.",["Busy schedules","Feeling run down","Energy focused care","Provider guidance"],"Explore Energy IV"],
      ["Immunity IV","A wellness support path for clients interested in proactive care during busy seasons, travel, or stress.",["Seasonal support","Travel support","Busy periods","Provider guided care"],"Explore Immunity IV"],
      ["Beauty IV","A beauty focused wellness option for hydration, glow, and radiance goals.",["Beauty and glow","Hydration support","Pre event preparation","Skin radiance goals"],"Explore Beauty IV"],
      ["Recovery IV","A recovery focused option for clients who feel depleted after travel, events, or demanding schedules.",["Recovery support","Busy weeks","Travel recovery","Feeling depleted"],"Explore Recovery IV"],
      ["Vitamin Shots","A quicker wellness support option selected based on goals, health history, and provider recommendation.",["Vitamin support","Wellness maintenance","Quick appointments","Provider guidance"],"Explore Vitamin Shots"]
    ],
    benefitsTitle: "Why Clients Consider IV and Wellness Treatments", benefits: [["Convenient Wellness Support","Mobile or in home appointments make it easier to receive care."],["Hydration Focused Care","IV therapy may be discussed for provider guided hydration support."],["Energy and Recovery Support","Certain options may be discussed for clients who feel depleted or tired."],["Beauty and Glow Support","Beauty focused options may fit into a broader aesthetic and wellness plan."],["Personalized Guidance","Your treatment is selected based on screening, goals, health history, and current concerns."]],
    expectTitle: "What Happens During An IV or Wellness Appointment?", downtime: "Most clients return to normal daily activities, but temporary soreness, bruising, tenderness, warmth, irritation, tiredness, or lightheadedness may occur. Your provider will explain what to watch for.",
    steps: [["Goal Review and Screening","Your provider reviews your goals, health history, allergies, medications, and current symptoms."],["Treatment Recommendation","Your provider determines which IV drip, vitamin shot, or wellness option may fit your goals."],["Treatment Setup","Your provider explains the process and prepares the selected treatment."],["Treatment Experience","Your comfort is monitored throughout your appointment."],["Aftercare and Follow Up","You receive relevant aftercare guidance and instructions."]],
    focusEyebrow: "Treatment Focus", focusTitle: "Common IV and Wellness Goals", focusItems: ["Hydration support","Energy support","Immunity support","Beauty and glow","Recovery support","Vitamin support","Wellness maintenance","Pre event preparation","Travel support"],
    resultsTitle: "What Can You Expect After IV or Wellness Treatment?", resultsCopy: "Experiences vary by client. Some clients may feel refreshed or supported, while others notice subtler changes. IV and wellness treatments should not be positioned as a cure or replacement for medical care.",
    safetyTitle: "Medical Screening and Provider Oversight Matter", safetyCopy: ["IV therapy and vitamin shots require proper screening and provider oversight. Your provider reviews health history, allergies, medications, current symptoms, goals, and factors that may affect candidacy.", "Tell your provider if you are pregnant, breastfeeding, have kidney disease, heart disease, blood pressure concerns, fainting history, allergies, chronic conditions, active infection, medication concerns, or symptoms that may require medical evaluation. IV wellness care is not a substitute for emergency care, primary care, or medical treatment for illness."],
    disclaimer: "This page is for educational purposes only and does not replace medical advice, diagnosis, consultation, or provider evaluation. Final recommendations depend on your goals, health history, medications, allergies, current symptoms, and what is appropriate for you.",
    faqTitle: "IV and Wellness Questions", faqs: [["What does Elite VitaMed offer?","Elite VitaMed offers IV drip therapy, Hydration IV, Energy IV, Immunity IV, Beauty IV, Recovery IV, and vitamin shots."],["Which IV drip should I choose?","Start with the IV Drip Assessment or request a phone consultation. Your provider can help determine which option may fit your goals."],["What is the difference between IV therapy and vitamin shots?","IV therapy involves an infusion, while vitamin shots are typically quicker injection based wellness options."],["Is IV therapy safe?","IV therapy requires appropriate screening, sterile technique, and provider oversight."],["Can I receive IV therapy at home?","Elite VitaMed offers mobile or in home appointments in New Hampshire and surrounding areas, depending on availability and service area."],["Who performs IV and wellness treatments?","Care is guided by a Nurse Practitioner and certified injector."]],
    finalTitle: "Ready To Explore IV and Wellness Treatments?", finalCopy: "Book your appointment, start the IV Drip Assessment, or request a phone consultation if you are not sure where to begin."
  });
}

function intimateWellnessPage() {
  return detailedTreatmentCategoryPage({
    eyebrow: "Intimate Wellness in New Hampshire", title: "Private, Provider Led Care For Confidence, Comfort, and Feminine Wellness",
    subheadline: "Elite VitaMed offers intimate wellness consultations and treatment planning designed to help clients feel heard, supported, and guided with care from a Nurse Practitioner and certified injector.",
    supportingCopy: "Intimate wellness is personal. Elite VitaMed provides a private and professional space to ask questions, explore comfort or confidence concerns, and understand your options.",
    primaryCta: "Request A Private Consultation", secondaryCta: "Start Treatment Assessment", thirdCta: "Book Your Appointment", trustLine: "Private care guided by a Nurse Practitioner and certified injector.", icon: "heart",
    introEyebrow: "What It Is", introTitle: "What Is Intimate Wellness?", introCopy: ["Intimate wellness is a private, provider guided category of care focused on comfort, confidence, feminine wellness, and education.", "This category begins with consultation, realistic expectations, careful medical review, and a thoughtful discussion of whether treatment, referral, education, or another care path is appropriate."],
    whoTitle: "Who May Be Interested In Intimate Wellness?", whoCopy: "Intimate wellness may be a good starting point for clients who want a private conversation about comfort, confidence, or feminine wellness concerns.", whoFor: ["Feminine wellness","Confidence concerns","Comfort concerns","Vaginal tightening questions","Changes after childbirth","Changes with aging","Private provider guided care","Consultation before deciding"], candidacyNote: "Final recommendations are always based on provider evaluation and may require referral or coordination with another medical provider.",
    optionsTitle: "Explore Intimate Wellness Treatment Paths", optionsCopy: "Intimate wellness should begin with a private consultation. Your provider will help determine whether treatment, referral, education, or another care path is appropriate.",
    paths: [
      ["Intimate Wellness Consultation","A private space to ask questions, discuss concerns, and understand what options may be appropriate.",["Privacy","Questions before treatment","Provider guided direction","Referral when appropriate"],"Request A Private Consultation"],
      ["Feminine Wellness","A conversation focused on comfort, confidence, education, lifestyle factors, and whether further evaluation is appropriate.",["Comfort concerns","Confidence support","Private discussions","Education before deciding"],"Explore Feminine Wellness"],
      ["Vaginal Tightening Discussion","A careful consultation to discuss goals, review history, explain limitations, and determine whether treatment or specialist referral is appropriate.",["Realistic education","Safety review","Provider guided decisions","Medical review before treatment"],"Request A Vaginal Tightening Consultation"]
    ],
    benefitsTitle: "Why Clients Consider Intimate Wellness Care", benefits: [["Private, Respectful Care","Intimate wellness conversations should feel comfortable, confidential, and judgment free."],["Provider Guided Education","Your provider explains options, limitations, safety considerations, and when further evaluation is recommended."],["Confidence and Comfort Support","This category helps clients feel informed and supported in personal wellness decisions."],["Personalized Planning","Your path is based on goals, history, symptoms, comfort level, and what is appropriate."],["Clear Next Step","Consultation may lead toward treatment, further evaluation, referral, or a different care plan."]],
    expectTitle: "What Happens During An Intimate Wellness Consultation?", downtime: "Some consultations involve no treatment at all. If treatment is recommended, your provider will explain possible downtime, temporary effects, restrictions, risks, and aftercare before anything is performed.",
    steps: [["Private Goal Review","Your provider asks about your goals, concerns, comfort level, and questions."],["Health History and Safety Review","Your provider reviews relevant history, symptoms, medications, previous procedures, and factors affecting candidacy."],["Education and Options","Your provider explains appropriate options, limitations, and when specialist referral may be recommended."],["Personalized Next Step","You receive guidance toward treatment, further evaluation, referral, or a different plan."],["Follow Up Guidance","If treatment is appropriate, your provider explains preparation, expectations, risks, aftercare, and follow up."]],
    focusEyebrow: "Treatment Focus", focusTitle: "Common Intimate Wellness Focus Areas", focusItems: ["Feminine wellness","Comfort concerns","Confidence concerns","Vaginal tightening questions","Post childbirth changes","Aging related changes","Education","Referral or coordination when needed"],
    resultsTitle: "What Results Can You Expect?", resultsCopy: "Elite VitaMed does not guarantee intimate wellness outcomes or promise specific results. The first step is a private consultation to understand your goals, determine what is appropriate, and explain realistic expectations. Some clients may be better served by referral or additional medical evaluation.",
    safetyTitle: "Safety, Candidacy, and Medical Review Come First", safetyCopy: ["Intimate wellness treatments should be approached carefully, especially when discussing vaginal tightening, energy based treatments, sexual function, urinary symptoms, menopause related symptoms, pain, or other medical concerns.", "Tell your provider if you are pregnant, breastfeeding, have active infection, pelvic pain, abnormal bleeding, urinary symptoms, menopause related symptoms, pain with intercourse, pelvic surgery history, implanted devices, autoimmune conditions, medication concerns, or any health issue that should be evaluated. Referral or coordination with a gynecologist, pelvic floor therapist, primary care provider, or specialist may be recommended."],
    disclaimer: "This page is for educational purposes only and does not replace medical advice, diagnosis, gynecologic evaluation, consultation, or provider evaluation. Final recommendations depend on your goals, medical history, symptoms, anatomy, treatment history, and what is appropriate for you.",
    faqTitle: "Intimate Wellness Questions", faqs: [["What is intimate wellness?","Intimate wellness is a private, provider guided category of care focused on comfort, confidence, education, and whether a treatment option may be appropriate."],["What does Elite VitaMed offer?","Elite VitaMed offers intimate wellness consultations, feminine wellness discussions, and vaginal tightening consultations. Final availability and recommendations depend on provider evaluation."],["Is vaginal tightening right for everyone?","No. Candidacy depends on goals, history, symptoms, anatomy, and provider evaluation. Some clients may need specialist care or another path."],["Can Elite VitaMed treat urinary symptoms, menopause symptoms, or pain with intercourse?","These concerns may require gynecologic evaluation or specialist care. Elite VitaMed can discuss concerns and recommend referral when appropriate."],["Is intimate wellness private?","Yes. Care is approached with privacy, respect, professionalism, and sensitivity."],["Are results guaranteed?","No. Individual results vary. Elite VitaMed does not guarantee specific intimate wellness outcomes."]],
    finalTitle: "Ready To Discuss Intimate Wellness Privately?", finalCopy: "Request a private consultation, start the Full Treatment Assessment, or book your appointment when you are ready."
  });
}

const pages = {
  home: () => `
    ${homeHero()}
    ${homeServices()}
    ${homeFinancing()}
    ${homeAssessment()}
    ${homeInjectables()}
    ${homeIvWellness()}
    ${homeConcierge()}
    ${homeTiana()}
    ${homeResults()}
    ${homeReviews()}
    ${homeMemberships()}
    ${homeFaq()}
    ${homeFinalCta()}
  `,

  about: aboutPage,

  services: () => `
    ${servicesHero()}
    ${servicesIntro()}
    ${servicesCategories()}
    ${servicesProviderCare()}
    ${servicesNextSteps()}
    ${homeFinancing()}
    ${servicesFaq()}
    ${servicesFinalCta()}
  `,

  injectables: injectablesPage,

  "botox-neurotoxins": botoxPage,

  "dermal-fillers": dermalFillersPage,

  sculptra: sculptraPage,

  "facial-balancing": facialBalancingPage,

  "non-surgical-face-lift": nonSurgicalFaceLiftPage,

  "regenerative-aesthetics": regenerativeAestheticsPage,

  "skin-tightening": skinTighteningPage,

  "iv-wellness": ivWellnessPage,

  "intimate-wellness": intimateWellnessPage,

  assessment: assessmentPage,

  memberships: membershipsPage,

  results: () => `
    ${shell({
      eyebrow: "Results and reviews",
      title: "Trust-building proof with careful expectation setting.",
      copy: "Results should reinforce natural-looking outcomes, client confidence, and provider credibility while avoiding guarantees or exaggerated claims.",
      image: "results",
      dark: true
    })}
    <section class="section-shell bg-white">
      <div class="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
        ${["Before and after placement", "Client reviews", "Natural-looking results"].map((item) => `
          <article class="luxe-card overflow-hidden">
            ${imageBox("clinic", "min-h-56")}
            <div class="p-6">
            <div class="icon-badge mb-4">${icon(item.includes("review") ? "users" : item.includes("Before") ? "sparkle" : "shield")}</div>
            <p class="eyebrow">Trust layer</p>
              <h2 class="mt-3 font-serif text-3xl font-semibold text-navy">${item}</h2>
              <p class="mt-3 text-sm leading-7 text-ink/66">Placeholder module with provider-reviewed captions, treatment context, and individual-results-vary language.</p>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
    ${conversionBand("Like the direction? Start with a consultation.")}
  `,

  faq: faqPage,

  contact: () => `${contactHero()}${contactOptions()}${contactForm()}${contactProviderCare()}${contactServiceArea()}${contactPhoneConsult()}${contactAssessment()}${contactFinancing()}${contactReviews()}${contactFaq()}${contactFinalCta()}`
};

function render() {
  const page = (location.hash || "#home").replace("#", "");
  const app = document.querySelector("#app");
  const renderPage = pages[page] || pages.home;
  destroyHeroParticles();
  destroyPageMotion();
  app.innerHTML = renderPage();
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${page}`);
  });
  const pageMeta = {
    injectables: {
      title: "Injectables in New Hampshire | Botox, Fillers, Sculptra and Facial Balancing",
      description: "Elite VitaMed offers mobile injectable treatments in New Hampshire, including Botox or neurotoxins, dermal fillers, Sculptra, Radiesse, PDO threads, and facial balancing, performed by a Nurse Practitioner and certified injector."
    },
    "regenerative-aesthetics": {
      title: "Regenerative Aesthetics in New Hampshire | PRP, PRF, Hair Restoration and Skin Rejuvenation",
      description: "Elite VitaMed offers regenerative aesthetics in New Hampshire, including PRP, PRF, hair restoration, skin rejuvenation, and collagen support treatments performed with provider led care."
    },
    "skin-tightening": {
      title: "Skin and Tightening Treatments in New Hampshire | Breeze, WonderTouch, Chemical Peels and Microneedling",
      description: "Elite VitaMed offers skin and tightening treatments in New Hampshire, including Breeze, WonderTouch, Ultimate Glow & Lift, chemical peels, facial contouring, and microneedling with stem cells."
    },
    "iv-wellness": {
      title: "IV Drips and Wellness in New Hampshire | Mobile IV Therapy and Vitamin Shots",
      description: "Elite VitaMed offers IV drips and wellness treatments in New Hampshire, including IV drip therapy, vitamin shots, hydration support, energy support, immunity support, beauty IV, and recovery IV."
    },
    "intimate-wellness": {
      title: "Intimate Wellness in New Hampshire | Feminine Wellness and Private Provider Led Care",
      description: "Elite VitaMed offers intimate wellness consultations in New Hampshire with private, provider led care focused on confidence, comfort, education, and personalized treatment planning."
    },
    "botox-neurotoxins": {
      title: "Botox and Neurotoxin Treatments in New Hampshire | Elite VitaMed",
      description: "Explore Botox and neurotoxin treatments in New Hampshire with Elite VitaMed. Learn about common treatment areas, candidacy, aftercare, and provider guided planning."
    },
    "dermal-fillers": {
      title: "Dermal Fillers in New Hampshire | Radiesse, Restylane, Jawline and Under Eye Filler",
      description: "Elite VitaMed offers mobile dermal fillers in New Hampshire, including Radiesse fillers, Restylane fillers, jawline contouring, and under eye rejuvenation, performed by a Nurse Practitioner and certified injector."
    },
    sculptra: {
      title: "Sculptra in New Hampshire | Collagen Stimulator and Facial Rejuvenation",
      description: "Elite VitaMed offers Sculptra in New Hampshire for clients interested in gradual collagen support, natural looking facial rejuvenation, and provider led injectable treatment planning."
    },
    "facial-balancing": {
      title: "Facial Balancing in New Hampshire | Fillers, Botox and Full Face Rejuvenation",
      description: "Elite VitaMed offers facial balancing in New Hampshire using provider led injectable treatment planning, including fillers, Botox or neurotoxins, Sculptra, Radiesse, and personalized consultation."
    },
    "non-surgical-face-lift": {
      title: "Non Surgical Face Lift in New Hampshire | Fillers, Threads and Facial Rejuvenation",
      description: "Elite VitaMed offers non surgical face lift consultations in New Hampshire using provider led treatment planning with fillers, Botox or neurotoxins, PDO threads, Sculptra, Radiesse, and skin support options."
    }
  };
  const defaultMeta = "Premium mobile concierge injectables, IV therapy, and wellness care in New Hampshire.";
  document.title = pageMeta[page]?.title || `${page.charAt(0).toUpperCase() + page.slice(1)} | Elite VitaMed Aesthetics`;
  document.querySelector('meta[name="description"]')?.setAttribute("content", pageMeta[page]?.description || defaultMeta);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo(0, 0);
  if (HERO_PARTICLES_ENABLED) {
    heroParticlesTimer = window.setTimeout(() => {
      heroParticlesTimer = undefined;
      initHeroParticles();
    }, 40);
  }
  setupContactPage();
  setupFaqCategoryNav();
  setupNeurotoxinMap();
  setupPageMotion();
}

function setupNeurotoxinMap() {
  const info = document.querySelector("[data-neuro-info]");
  if (!info) return;

  const markers = [...document.querySelectorAll("[data-neuro-area]")];
  const fields = {
    category: info.querySelector("[data-neuro-category]"),
    label: info.querySelector("[data-neuro-label]"),
    description: info.querySelector("[data-neuro-description]"),
    details: info.querySelector("[data-neuro-details]"),
    categoryDetail: info.querySelector("[data-neuro-category-detail]"),
    concern: info.querySelector("[data-neuro-concern]"),
    estimatedUnits: info.querySelector("[data-neuro-estimated-units]"),
    bestFor: info.querySelector("[data-neuro-best-for]"),
    note: info.querySelector("[data-neuro-note]")
  };

  function selectArea(id) {
    const area = neurotoxinAreas.find((item) => item.id === id);
    if (!area) return;
    markers.forEach((marker) => {
      marker.classList.toggle("is-selected", marker.dataset.neuroArea === id);
      marker.setAttribute("aria-pressed", marker.dataset.neuroArea === id ? "true" : "false");
    });
    fields.category.textContent = area.category;
    fields.label.textContent = area.label;
    fields.description.textContent = area.description;
    fields.categoryDetail.textContent = area.category;
    fields.concern.textContent = area.concern;
    fields.estimatedUnits.textContent = area.estimatedUnits;
    fields.bestFor.textContent = area.bestFor;
    fields.note.textContent = area.note;
    fields.details.classList.remove("hidden");
  }

  markers.forEach((marker) => {
    marker.setAttribute("aria-pressed", "false");
    marker.addEventListener("click", () => selectArea(marker.dataset.neuroArea));
    marker.addEventListener("mouseenter", () => selectArea(marker.dataset.neuroArea));
  });
}

function setupContactPage() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const shell = document.querySelector("[data-contact-form-shell]");
  const confirmation = document.querySelector("[data-contact-confirmation]");
  const errors = form.querySelector("[data-contact-errors]");
  const requestType = form.querySelector('[name="request_type"]');

  function setIntent(intent) {
    requestType.value = intent;
    document.querySelector("#contact-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelectorAll("[data-contact-intent]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      setIntent(link.dataset.contactIntent);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = [];
    const firstName = form.querySelector('[name="first_name"]');
    const phone = form.querySelector('[name="phone"]');
    const email = form.querySelector('[name="email"]');
    const preferredContact = form.querySelector('[name="preferred_contact"]');
    const treatmentInterest = form.querySelector('[name="treatment_interest"]');

    form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
    form.querySelectorAll("[aria-describedby]").forEach((field) => field.removeAttribute("aria-describedby"));
    form.querySelectorAll("[data-field-error]").forEach((message) => message.remove());

    if (!firstName.value.trim()) invalid.push([firstName, "Enter your first name."]);
    if (!phone.value.trim() && !email.value.trim()) {
      invalid.push([phone, "Enter a phone number or email address.", [phone, email]]);
    }
    if (!preferredContact.value) invalid.push([preferredContact, "Choose your preferred contact method."]);
    if (!treatmentInterest.value) invalid.push([treatmentInterest, "Choose a treatment interest."]);

    invalid.forEach(([field, message, relatedFields = [field]]) => {
      const errorId = `contact-error-${field.name}`;
      const inlineError = document.createElement("span");
      inlineError.id = errorId;
      inlineError.className = "contact-inline-error";
      inlineError.dataset.fieldError = "";
      inlineError.textContent = message;
      field.closest("label")?.append(inlineError);
      relatedFields.forEach((relatedField) => {
        relatedField.setAttribute("aria-invalid", "true");
        relatedField.setAttribute("aria-describedby", errorId);
      });
    });
    if (invalid.length) {
      errors.innerHTML = `<div class="contact-error-summary" role="alert"><strong>Please review your request.</strong><ul>${invalid.map(([, message]) => `<li>${message}</li>`).join("")}</ul></div>`;
      invalid[0][0].focus();
      return;
    }

    errors.innerHTML = "";
    shell.classList.add("hidden");
    confirmation.classList.remove("hidden");
    confirmation.focus();
  });

  document.querySelector("[data-contact-reset]")?.addEventListener("click", () => {
    form.reset();
    requestType.value = "general-question";
    form.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));
    form.querySelectorAll("[aria-describedby]").forEach((field) => field.removeAttribute("aria-describedby"));
    form.querySelectorAll("[data-field-error]").forEach((message) => message.remove());
    errors.innerHTML = "";
    confirmation.classList.add("hidden");
    shell.classList.remove("hidden");
    form.querySelector('[name="first_name"]').focus();
  });
}

function setupFaqCategoryNav() {
  document.querySelectorAll("[data-faq-target]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelector(`#${link.dataset.faqTarget}`)?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });
}

function setupMenu() {
  const button = document.querySelector("#menuButton");
  const menu = document.querySelector("#mobileMenu");
  button.addEventListener("click", () => {
    const open = menu.classList.toggle("hidden") === false;
    button.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.add("hidden");
      button.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll(".nav-group").forEach((group) => {
    const trigger = group.querySelector(".nav-trigger");
    let closeTimer;

    group.addEventListener("mouseenter", () => {
      clearTimeout(closeTimer);
      group.classList.remove("dismissed");
      document.querySelectorAll(".nav-group.open").forEach((openGroup) => {
        if (openGroup !== group) openGroup.classList.remove("open");
      });
      group.classList.add("open");
    });

    group.addEventListener("mouseleave", () => {
      closeTimer = setTimeout(() => {
        group.classList.remove("open");
        group.classList.remove("dismissed");
      }, 240);
    });

    trigger.addEventListener("click", () => {
      document.querySelectorAll(".nav-group").forEach((openGroup) => {
        openGroup.classList.remove("open");
        openGroup.classList.add("dismissed");
      });
      trigger.blur();
    });
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav-group")) {
      document.querySelectorAll(".nav-group.open").forEach((group) => group.classList.remove("open"));
    }
  });

  document.querySelectorAll(".mega-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-group").forEach((group) => {
        group.classList.remove("open");
        group.classList.add("dismissed");
      });
      link.blur();
    });
  });
}

window.addEventListener("hashchange", render);
setupMenu();
render();
