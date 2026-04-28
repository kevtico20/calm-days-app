export type MessageCategory = "morning" | "night" | "emergency" | "after_bad_day";

export type EmotionalMessage = {
  id: string;
  category: MessageCategory;
  text: string;
};

export const emotionalMessages: EmotionalMessage[] = [
  {
    id: "1",
    category: "morning",
    text: "Kevin, hoy no tenés que ser perfecto. Solo tenés que pausar antes de reaccionar.",
  },
  {
    id: "2",
    category: "morning",
    text: "Tu meta de hoy es simple: no responder desde el enojo.",
  },
  {
    id: "3",
    category: "night",
    text: "Hoy cuenta, aunque haya sido difícil. Lo importante es aprender.",
  },
  {
    id: "4",
    category: "night",
    text: "Revisá tu día sin castigarte. Mejorar también es observarte.",
  },
  {
    id: "5",
    category: "emergency",
    text: "No respondás ahora. Respirá, alejate y volvé cuando estés tranquilo.",
  },
  {
    id: "6",
    category: "emergency",
    text: "Esto es ansiedad, no una emergencia real. Pausá antes de actuar.",
  },
  {
    id: "7",
    category: "after_bad_day",
    text: "Un mal día no borra tu progreso. Mañana podés volver a intentarlo.",
  },
  {
    id: "8",
    category: "after_bad_day",
    text: "No sos tu peor momento. Sos lo que decidís hacer después.",
  },
];