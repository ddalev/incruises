/*
 * Настройки на формата за абонамент.
 *
 * Brevo (препоръчително): в Brevo > Contacts > Forms създай форма за абонамент
 * (с double opt-in), отвори "Share" > "HTML code" и копирай URL-а от атрибута
 * action на <form> (изглежда като https://xxxx.sibforms.com/serve/XXXXXXXX).
 * Постави го в BREVO_FORM_ACTION по-долу. Полетата EMAIL, FIRSTNAME и SMS/WHATSAPP
 * трябва да съществуват като атрибути в Brevo.
 *
 * Докато BREVO_FORM_ACTION е празно, формата работи в демо режим:
 * показва съобщението за успех, но не изпраща данни никъде.
 */
window.FUNNEL_CONFIG = {
  BREVO_FORM_ACTION: "",
  // Имена на атрибутите в Brevo
  FIELD_EMAIL: "EMAIL",
  FIELD_NAME: "FIRSTNAME",
  FIELD_PHONE: "SMS",
  SIGNUP_URL: "https://vania963.incruises.com/signup"
};
