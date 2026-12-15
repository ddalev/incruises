(function () {
  "use strict";
  var cfg = window.FUNNEL_CONFIG || {};

  // Година във футъра
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Плавно появяване на секциите
  var targets = document.querySelectorAll(".section__head, .mini, .step, .plan, .about__photo, .about__copy, .guide__copy, .form, .faq details");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { el.classList.add("reveal"); io.observe(el); });
  }

  // Скриване на мобилния бутон, когато формата е видима
  var sticky = document.querySelector(".sticky-cta");
  var guide = document.getElementById("guide");
  var hero = document.querySelector(".hero");
  if (sticky && guide && "IntersectionObserver" in window) {
    var vis = { guide: false, hero: true };
    var upd = function () { sticky.classList.toggle("hide", vis.guide || vis.hero); };
    new IntersectionObserver(function (en) { vis.guide = en[0].isIntersecting; upd(); }, { threshold: 0.1 }).observe(guide);
    new IntersectionObserver(function (en) { vis.hero = en[0].isIntersecting; upd(); }, { threshold: 0.3 }).observe(hero);
  }

  // Форма за абонамент
  var form = document.getElementById("lead-form");
  if (!form) return;
  var body = form.querySelector(".form__body");
  var done = form.querySelector(".form__done");

  function showDone() {
    body.hidden = true;
    done.hidden = false;
    if (window.gtag) window.gtag("event", "generate_lead");
    if (window.fbq) window.fbq("track", "Lead");
  }

  var dl = form.querySelector("[data-download]");
  if (dl) dl.addEventListener("click", function () {
    if (window.gtag) window.gtag("event", "file_download", { file_name: "naruchnik-za-kruizite.pdf" });
  });

  // Телефон в международен формат: 0888 123 456 -> +359888123456
  function normalizePhone(v) {
    var p = String(v || "").replace(/[^\d+]/g, "");
    if (p.indexOf("00") === 0) p = "+" + p.slice(2);
    else if (p.charAt(0) === "0") p = "+359" + p.slice(1);
    else if (p && p.charAt(0) !== "+") p = "+" + p;
    return p;
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = form.firstName.value.trim();
    var email = form.email.value.trim();
    var city = form.city.value.trim();
    var phone = normalizePhone(form.phone.value);
    var checks = [
      ["firstName", name.length >= 2],
      ["phone", /^\+\d{8,15}$/.test(phone)],
      ["city", city.length >= 2],
      ["email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)]
    ];
    var firstBad = null;
    checks.forEach(function (c) {
      form[c[0]].closest(".field").classList.toggle("invalid", !c[1]);
      if (!c[1] && !firstBad) firstBad = form[c[0]];
    });
    var okConsent = form.consent.checked;
    form.querySelector('.err[data-for="consent"]').classList.toggle("show", !okConsent);
    if (firstBad) { firstBad.focus(); return; }
    if (!okConsent) { form.consent.focus(); return; }
    if (form.website.value) { showDone(); return; } // бот

    if (!cfg.BREVO_FORM_ACTION) {
      console.info("[funnel] Демо режим: BREVO_FORM_ACTION не е зададен, данните не са изпратени.", { name: name, phone: phone, city: city, email: email });
      showDone();
      return;
    }

    var data = new FormData();
    data.append(cfg.FIELD_EMAIL, email);
    data.append(cfg.FIELD_NAME, name);
    data.append(cfg.FIELD_PHONE, phone);
    data.append(cfg.FIELD_CITY, city);
    data.append("OPT_IN", "1");
    data.append("email_address_check", "");
    data.append("locale", "bg");

    var btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.textContent = "Изпращане…";

    fetch(cfg.BREVO_FORM_ACTION, { method: "POST", mode: "no-cors", body: data })
      .then(showDone)
      .catch(function () {
        btn.disabled = false;
        btn.textContent = "Изпрати ми наръчника";
        alert("Нещо се обърка. Опитай отново след малко.");
      });
  });
})();
