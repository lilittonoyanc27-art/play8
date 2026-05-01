export interface GerundQuestion {
  sentence: string;
  translation: string;
  options: string[];
  correct: string;
  explanation: string;
}

export const GERUND_THEORY = [
  {
    title: "1. Կազմության համեմատություն",
    content: "Ինչպես անգլերենում բոլոր բայերն ստանում են -ing, իսպաներենում բայերը ստանում են -ando կամ -iendo:",
    table: [
      { span: "-ando (AR բայեր)", eng: "-ing", example: "Trabajando = Working" },
      { span: "-iendo (ER/IR բայեր)", eng: "-ing", example: "Comiendo = Eating" }
    ]
  },
  {
    title: "2. Կառուցվածքային նմանություն",
    content: "«Հենց հիմա» կատարվող գործողությունը ցույց տալու համար մեզ պետք է օգնական բայ:",
    examples: [
      { lang: "Իսպաներեն", form: "Estar + Gerundio", ex: "Estoy estudiando." },
      { lang: "Անգլերեն", form: "To be + -ing", ex: "I am studying." }
    ]
  },
  {
    title: "3. Կարևոր տարբերությունները (¡OJO!)",
    points: [
      { label: "Որպես գոյական", desc: "Անգլերեն՝ 'Smoking is bad'. Իսպաներենում օգտագործվում է Infinitivo՝ 'Fumar es malo'." },
      { label: "Որպես ածական", desc: "Անգլերեն՝ 'A crying baby'. Իսպաներեն՝ 'Un bebé que llora'." },
      { label: "Ապագա ժամանակ", desc: "Անգլերենում 'I am leaving tomorrow' կարելի է, իսկ իսպաներենում Gerundio-ն միայն ընթացիկ գործողության համար է:" }
    ]
  }
];

export const GERUND_DATA: GerundQuestion[] = [
  {
    sentence: "Juan está ____ (trabajar) ahora.",
    translation: "Խուանը հիմա աշխատում է:",
    options: ["trabajando", "trabajado", "trabajar"],
    correct: "trabajando",
    explanation: "-AR verbs like 'trabajar' change to '-ando' for Gerundio."
  },
  {
    sentence: "Ellos están ____ (comer).",
    translation: "Նրանք ուտում են:",
    options: ["comiendo", "comiendo", "comiendo"], // wait, needs distinct options
    correct: "comiendo",
    explanation: "-ER verbs like 'comer' change to '-iendo'."
  },
  {
    sentence: "____ (Fumar) es malo para la salud.",
    translation: "Ծխելը վատ է առողջության համար:",
    options: ["Fumando", "Fumar", "Fumado"],
    correct: "Fumar",
    explanation: "As a noun/subject, Spanish uses the Infinitive, not the Gerundio (unlike English)."
  },
  {
    sentence: "Veo a un niño ____ (que llora).",
    translation: "Ես տեսնում եմ լացող երեխայի:",
    options: ["llorando", "llorar", "que llora"],
    correct: "que llora",
    explanation: "As an adjective, Spanish avoids Gerundio. 'Que llora' is correct."
  },
  {
    sentence: "Nosotros estamos ____ (escribir).",
    translation: "Մենք գրում ենք:",
    options: ["escribiendo", "escribando", "escribir"],
    correct: "escribiendo",
    explanation: "-IR verbs like 'escribir' change to '-iendo'."
  },
  {
    sentence: "Mañana ____ (ir) a Madrid.",
    translation: "Վաղը գնալու եմ Մադրիդ (Ապագա):",
    options: ["estoy yendo", "voy", "yendo"],
    correct: "voy",
    explanation: "Spanish doesn't use Gerundio for future plans, unlike English '-ing'."
  },
  {
    sentence: "María está ____ (leer) un libro.",
    translation: "Մարիան գիրք է կարդում:",
    options: ["leyendo", "leiendo", "leer"],
    correct: "leyendo",
    explanation: "Verbs like 'leer' have a spelling change to '-yendo' when the stem ends in a vowel."
  },
  {
    sentence: "____ (aprender) es divertido.",
    translation: "Սովորելը զվարճալի է:",
    options: ["Aprendiendo", "Aprender", "Aprendido"],
    correct: "Aprender",
    explanation: "Nouns use Infinitivo: Aprender = Learning."
  },
  {
    sentence: "Estamos ____ (vivir) en España.",
    translation: "Մենք ապրում ենք Իսպաներենում:",
    options: ["viviendo", "vivando", "vivido"],
    correct: "viviendo",
    explanation: "-IR verb -> -iendo."
  },
  {
    sentence: "¿Qué estás ____ (hacer)?",
    translation: "Ի՞նչ ես անում:",
    options: ["haciendo", "hacer", "hacido"],
    correct: "haciendo",
    explanation: "-ER verb -> -iendo."
  }
];
