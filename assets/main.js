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

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var email = form.email.value.trim();
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    var okConsent = form.consent.checked;

    form.email.closest(".field").classList.toggle("invalid", !okEmail);
    form.querySelector('.err[data-for="consent"]').classList.toggle("show", !okConsent);
    if (!okEmail) { form.email.focus(); return; }
    if (!okConsent) { form.consent.focus(); return; }
    if (form.website.value) { showDone(); return; } // бот

    if (!cfg.BREVO_FORM_ACTION) {
      console.info("[funnel] Демо режим: BREVO_FORM_ACTION не е зададен, данните не са изпратени.");
      showDone();
      return;
    }

    var data = new FormData();
    data.append(cfg.FIELD_EMAIL, email);
    if (form.firstName.value.trim()) data.append(cfg.FIELD_NAME, form.firstName.value.trim());
    var phone = form.phone.value.replace(/[^\d+]/g, "");
    if (phone) data.append(cfg.FIELD_PHONE, phone);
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
