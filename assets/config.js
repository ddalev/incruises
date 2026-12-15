/*
 * Настройки на формата за абонамент.
 *
 * Brevo (препоръчително): в Brevo > Contacts > Forms създай форма за абонамент
 * (с double opt-in), отвори "Share" > "HTML code" и копирай URL-а от атрибута
 * action на <form> (изглежда като https://xxxx.sibforms.com/serve/XXXXXXXX).
 * Постави го в BREVO_FORM_ACTION по-долу.
 *
 * Атрибути в Brevo (Contacts > Settings > Contact attributes):
 *   EMAIL     - вграден
 *   FIRSTNAME - вграден (Име)
 *   TELEFON   - създай като Text (Телефон, напр. +359888123456)
 *   GRAD      - създай като Text (Град)
 * TELEFON и GRAD трябва да са добавени и като полета в самата Brevo форма,
 * иначе Brevo ги игнорира. Списъкът, в който влизат контактите, се избира
 * в настройките на формата в Brevo.
 *
 * Докато BREVO_FORM_ACTION е празно, формата работи в демо режим:
 * показва съобщението за успех, но не изпраща данни никъде.
 */
window.FUNNEL_CONFIG = {
  BREVO_FORM_ACTION: "",
  // Имена на атрибутите в Brevo
  FIELD_EMAIL: "EMAIL",
  FIELD_NAME: "FIRSTNAME",
  FIELD_PHONE: "TELEFON",
  FIELD_CITY: "GRAD",
  SIGNUP_URL: "https://vania963.incruises.com/signup"
};
