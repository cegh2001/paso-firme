import type {
  CooldownStretch,
  WarmupMovement,
} from "@/modules/routine/domain/types";

export const WARMUP_MOVEMENTS: readonly WarmupMovement[] = [
  {
    id: "neck-shoulders",
    title: "Círculos suaves con los hombros",
    posture: "Sentado en silla firme o de pie apoyado en el respaldo",
    shortCue: "Gira ambos hombros en círculos suaves, sin encoger el cuello.",
    instructions:
      "Gira ambos hombros en círculos amplios y suaves: 10 veces hacia atrás y 10 veces hacia adelante, sin encoger el cuello.",
    durationSeconds: 75,
    repetitionHint: "10 hacia atrás + 10 hacia adelante",
    benefit: "Lubrica la articulación del hombro y libera tensión superior.",
  },
  {
    id: "hands-wrists",
    title: "Abrir y cerrar manos y rotar muñecas",
    posture: "Sentado con antebrazos cómodos al frente",
    shortCue: "Abre bien los dedos, cierra suave y rota las muñecas.",
    instructions:
      "Abre por completo los dedos y cierra suavemente el puño sin apretar; luego rota las muñecas en círculos lentos.",
    durationSeconds: 45,
    repetitionHint: "15 a 30 segundos continuos",
    benefit: "Prepara el agarre y la sensibilidad de manos antes de tomar las mancuernas.",
  },
  {
    id: "ankles-circulation",
    title: "Movilidad de tobillos arriba, abajo y en círculos",
    posture: "Sentado en el borde de la silla, espalda recta",
    shortCue: "Eleva un pie y mueve el tobillo arriba, abajo y en círculos.",
    instructions:
      "Eleva un pie unos centímetros del suelo, mueve la punta arriba y abajo 8 veces y haz círculos lentos; repite con el otro pie.",
    durationSeconds: 60,
    repetitionHint: "8 flexiones + círculos por pie",
    benefit: "Activa el retorno venoso y mejora la circulación en los pies.",
  },
  {
    id: "gentle-march",
    title: "Marcha suave en el sitio o elevando rodillas sentado",
    posture: "Sentado o de pie sujetándose del respaldo de la silla",
    shortCue: "Sube una rodilla y luego la otra a paso cómodo.",
    instructions:
      "Alterna elevando una rodilla y luego la otra a ritmo cómodo, acompañando con respiración tranquila durante 2 minutos.",
    durationSeconds: 120,
    repetitionHint: "2 minutos a ritmo conversacional",
    benefit: "Eleva suavemente la temperatura muscular y prepara piernas y corazón.",
  },
];

export const COOLDOWN_STRETCHES: readonly CooldownStretch[] = [
  {
    id: "seated-hamstring",
    title: "Estiramiento suave de pierna al frente (sentado)",
    shortCue: "Estira una pierna al frente e inclínate apenas sin forzar.",
    instructions:
      "Sentado en el borde de la silla, estira una pierna al frente apoyando el talón en el suelo e inclina el torso apenas hacia adelante sin forzar ni rebotar.",
    durationLabel: "20 a 30 segundos por pierna",
    durationSeconds: 45,
  },
  {
    id: "cross-body-shoulder",
    title: "Estiramiento de hombro cruzado",
    shortCue: "Cruza un brazo frente al pecho y sostén suave el codo.",
    instructions:
      "Sentado con la espalda cómoda, cruza un brazo suavemente frente al pecho y sostén el codo con la otra mano sin presionar la articulación.",
    durationLabel: "20 segundos por brazo",
    durationSeconds: 40,
  },
  {
    id: "deep-breathing",
    title: "Respiraciones profundas de cierre",
    shortCue: "Inhala lento en 4 segundos y exhala largo en 6 segundos.",
    instructions:
      "Apoya las manos sobre las piernas, inhala lento por la nariz en 4 segundos y exhala largo por la boca en 6 segundos durante 3 a 4 ciclos.",
    durationLabel: "3 a 4 respiraciones lentas",
    durationSeconds: 40,
  },
];
