import type {
  CooldownStretch,
  SafetyCheckItem,
  WarmupMovement,
} from "@/modules/routine/domain/types";

export const SAFETY_PRECAUTIONS: readonly SafetyCheckItem[] = [
  {
    id: "medical-clearance",
    title: "Visto bueno médico confirmado",
    summary:
      "Confirmar con su médico que puede realizar ejercicios de fuerza, descartando hipertensión no controlada o retinopatía diabética.",
    whyItMatters:
      "Los esfuerzos bruscos están contraindicados si existe presión arterial sin control o retinopatía activa.",
    mandatoryForStart: false,
  },
  {
    id: "footwear-and-feet",
    title: "Calzado deportivo, medias sin costuras y revisión de pies",
    summary:
      "Usar zapatos deportivos cómodos con buena amortiguación y revisar los pies antes y después de entrenar.",
    whyItMatters:
      "La neuropatía reduce la sensibilidad en los pies y puede ocultar roces o pequeñas heridas. Nunca entrenar descalzo.",
    mandatoryForStart: true,
  },
  {
    id: "seated-support",
    title: "Silla firme contra la pared o apoyo estable preparado",
    summary:
      "Colocar una silla firme sin ruedas apoyada contra la pared o contar con una superficie fija para sujetarse.",
    whyItMatters:
      "La neuropatía suele afectar el equilibrio; entrenar sentado o con soporte reduce casi por completo el riesgo de caídas.",
    mandatoryForStart: true,
  },
  {
    id: "glucose-and-snack",
    title: "Agua y carbohidrato rápido a la mano",
    summary:
      "Tener cerca una botella de agua y un jugo pequeño o caramelo por si aparece mareo o bajón de azúcar.",
    whyItMatters:
      "El músculo absorbe glucosa durante el esfuerzo. Medir la glucosa antes y después ayuda a conocer la respuesta del cuerpo.",
    mandatoryForStart: true,
  },
  {
    id: "fluid-breathing",
    title: "Respiración fluida sin aguantar el aire",
    summary:
      "Exhalar suavemente al empujar o levantar la mancuerna, e inhalar al bajar de forma controlada.",
    whyItMatters:
      "Contener la respiración mientras se hace fuerza eleva bruscamente la presión arterial.",
    mandatoryForStart: false,
  },
  {
    id: "secure-grip",
    title: "Mancuernas livianas y agarre seguro",
    summary:
      "Comenzar con 2 a 3 kg (o 5 lb), idealmente recubiertas de neopreno o goma para evitar que se resbalen.",
    whyItMatters:
      "Si hay hormigueo o menor sensibilidad en las manos, un peso ligero y antideslizante protege muñecas y pies.",
    mandatoryForStart: false,
  },
];

export const WARMUP_MOVEMENTS: readonly WarmupMovement[] = [
  {
    id: "neck-shoulders",
    title: "Círculos suaves con los hombros",
    posture: "Sentado en silla firme o de pie apoyado en el respaldo",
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
    instructions:
      "Sentado en el borde de la silla, estira una pierna al frente apoyando el talón en el suelo e inclina el torso apenas hacia adelante sin forzar ni rebotar.",
    durationLabel: "20 a 30 segundos por pierna",
  },
  {
    id: "cross-body-shoulder",
    title: "Estiramiento de hombro cruzado",
    instructions:
      "Sentado con la espalda cómoda, cruza un brazo suavemente frente al pecho y sostén el codo con la otra mano sin presionar la articulación.",
    durationLabel: "20 segundos por brazo",
  },
  {
    id: "deep-breathing",
    title: "Respiraciones profundas de cierre",
    instructions:
      "Apoya las manos sobre las piernas, inhala lento por la nariz en 4 segundos y exhala largo por la boca en 6 segundos durante 3 a 4 ciclos.",
    durationLabel: "3 a 4 respiraciones lentas",
  },
];
