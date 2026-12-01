import type { Locale } from "./config";

export type AppVideoId = "rotina" | "memorias" | "gestacao";

export type AppVideosMessages = {
  eyebrow: string;
  title: string;
  lead: string;
  /** Read by screen readers on each video; `{title}` is the clip's title. */
  videoLabel: string;
  clips: Record<AppVideoId, { title: string; sub: string }>;
};

/** Order the clips appear on the page. */
export const APP_VIDEO_IDS: AppVideoId[] = ["rotina", "memorias", "gestacao"];

const MESSAGES: Record<Locale, AppVideosMessages> = {
  "pt-BR": {
    eyebrow: "O app por dentro",
    title: "Veja o Buppi funcionando",
    lead: "Três gravações de tela do aplicativo.",
    videoLabel: "Gravação de tela do Buppi Baby: {title}",
    clips: {
      rotina: { title: "Rotina do bebê", sub: "Previsão da próxima soneca, último lado da mamada, vitaminas e o resumo do dia." },
      memorias: { title: "Memórias e livro", sub: "Fotos, perguntas respondidas aos poucos e o livro do bebê tomando forma." },
      gestacao: { title: "Gestação", sub: "Semana a semana, contador de chutes e contrações, peso, pressão e pré-natal." },
    },
  },
  en: {
    eyebrow: "Inside the app",
    title: "See Buppi in action",
    lead: "Three screen recordings of the app.",
    videoLabel: "Buppi Baby screen recording: {title}",
    clips: {
      rotina: { title: "Baby's routine", sub: "Next nap prediction, last nursing side, vitamins and the day's summary." },
      memorias: { title: "Memories and book", sub: "Photos, questions answered little by little and the baby book taking shape." },
      gestacao: { title: "Pregnancy", sub: "Week by week, kick and contraction counters, weight, blood pressure and prenatal care." },
    },
  },
  es: {
    eyebrow: "La app por dentro",
    title: "Mira Buppi funcionando",
    lead: "Tres grabaciones de pantalla de la aplicación.",
    videoLabel: "Grabación de pantalla de Buppi Baby: {title}",
    clips: {
      rotina: { title: "Rutina del bebé", sub: "Previsión de la próxima siesta, último lado de la toma, vitaminas y el resumen del día." },
      memorias: { title: "Recuerdos y libro", sub: "Fotos, preguntas respondidas poco a poco y el libro del bebé tomando forma." },
      gestacao: { title: "Embarazo", sub: "Semana a semana, contador de patadas y contracciones, peso, presión y control prenatal." },
    },
  },
  fr: {
    eyebrow: "L'appli de l'intérieur",
    title: "Voyez Buppi en action",
    lead: "Trois enregistrements d'écran de l'application.",
    videoLabel: "Enregistrement d'écran de Buppi Baby : {title}",
    clips: {
      rotina: { title: "Routine de bébé", sub: "Prévision de la prochaine sieste, dernier sein donné, vitamines et résumé de la journée." },
      memorias: { title: "Souvenirs et livre", sub: "Photos, questions répondues peu à peu et le livre de bébé qui prend forme." },
      gestacao: { title: "Grossesse", sub: "Semaine après semaine, compteur de coups et de contractions, poids, tension et suivi prénatal." },
    },
  },
};

export function getAppVideosMessages(locale: Locale): AppVideosMessages {
  return MESSAGES[locale];
}
