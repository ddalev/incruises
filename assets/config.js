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
 *   LASTNAME  - вграден (Име; така е в Brevo формата)
 *   PHONE   - създай като Text (Телефон, напр. +359888123456)
 *   CITY      - създай като Text (Град)
 * PHONE и CITY трябва да са добавени и като полета в самата Brevo форма,
 * иначе Brevo ги игнорира. Списъкът, в който влизат контактите, се избира
 * в настройките на формата в Brevo.
 *
 * Докато BREVO_FORM_ACTION е празно, формата работи в демо режим:
 * показва съобщението за успех, но не изпраща данни никъде.
 */
window.FUNNEL_CONFIG = {
  BREVO_FORM_ACTION: "https://7bdda062.sibforms.com/v2/serve/MUIFAPJRYdH7oMRU7SP0DhicTxEvU9LvmX2vak-yfsR80CUn2CYMLrxTFEbK52zL8jAPVD1Bgid_uN42ngJ2TtXrKfFfdGUEcmRNT26PZk5P719hCvGyAN2j9W4njl0kjXo0xmp4Rrvgcv7aMn1FcNvDa06dniZrvm1lKCnODR48XBdJ5sW9BQ9FEoJUd29XCOf6PaSrwkL66qQUJg==",
  // Имена на атрибутите в Brevo
  FIELD_EMAIL: "EMAIL",
  FIELD_NAME: "LASTNAME",
  FIELD_PHONE: "PHONE",
  FIELD_CITY: "CITY",
  SIGNUP_URL: "https://vania963.incruises.com/signup"
};
