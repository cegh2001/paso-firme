import {
  COOLDOWN_STRETCHES,
  WARMUP_MOVEMENTS,
} from "@/modules/routine/domain/safety-and-mobility-catalog";
import type { ExerciseDefinition, ExerciseId } from "@/modules/routine/domain/types";

export { COOLDOWN_STRETCHES, WARMUP_MOVEMENTS };

export const MAIN_EXERCISES: readonly ExerciseDefinition[] = [
  {
    id: "chair-squat",
    order: 1,
    title: "Sentarse y levantarse de una silla (Sentadilla asistida)",
    shortTitle: "Sentadilla en silla",
    shortLabel: "1. Sentadilla en silla",
    startCue: "Inhala y siéntate despacio en la silla",
    effortCue: "Exhala y ponte de pie con los talones",
    targetZone: "Piernas y glúteos",
    supportType: "Silla firme apoyada contra la pared",
    tempoNote: "Baja en 2 a 3 segundos sin dejarte caer; sube empujando con los talones.",
    safetyTip:
      "Verifica antes que el respaldo de la silla toque la pared para que no pueda deslizarse hacia atrás.",
    progressionNote:
      "Las primeras semanas hazlo sin peso. Cuando domines el control, puedes sostener una mancuerna pegada al pecho.",
    breathing: {
      inhale: "Inhala al sentarte despacio hacia la silla",
      exhale: "Exhala al ponerte de pie empujando con los talones",
      reminder: "Mantén la vista al frente y la espalda recta.",
    },
    defaultVariantId: "bodyweight",
    variants: [
      {
        id: "bodyweight",
        label: "Sin peso (inicial)",
        postureBadge: "Silla contra la pared",
        whenToUse: "Semanas iniciales o cuando buscas máxima estabilidad.",
        steps: [
          "Colócate de pie justo frente a una silla firme apoyada contra la pared, con los pies al ancho de los hombros.",
          "Lleva la cadera hacia atrás y siéntate despacio controlando toda la bajada hasta apoyar los glúteos suavemente.",
          "Empuja el suelo con los talones, exhala y vuelve a ponerte de pie con la espalda erguida.",
        ],
        youtubeSearchUrl:
          "https://www.youtube.com/results?search_query=sentadilla+en+silla+adultos+mayores+como+hacer",
      },
      {
        id: "goblet-progression",
        label: "Con 1 mancuerna",
        postureBadge: "Silla contra la pared + 1 mancuerna",
        whenToUse: "Solo cuando ya domines 3 series de 12 sin peso ni molestias en rodillas.",
        steps: [
          "Sostén una sola mancuerna en vertical pegada al pecho con ambas manos.",
          "Siéntate despacio en la silla firme manteniendo los codos apuntando hacia abajo.",
          "Presiona los talones contra el piso y ponte de pie exhalando sin inclinarte de golpe.",
        ],
        youtubeSearchUrl:
          "https://www.youtube.com/results?search_query=sentadilla+en+silla+adultos+mayores+como+hacer",
      },
    ],
  },
  {
    id: "seated-shoulder-press",
    order: 2,
    title: "Press de hombros sentado",
    shortTitle: "Press de hombros",
    shortLabel: "2. Press hombros",
    startCue: "Inhala al bajar las mancuernas",
    effortCue: "Exhala al empujar suave hacia arriba",
    targetZone: "Hombros y brazos",
    supportType: "Sentado con espalda apoyada en el respaldo",
    tempoNote: "Empuja en 1 a 2 segundos sin bloquear los codos; baja en 2 segundos.",
    safetyTip:
      "Usa agarre neutro (palmas mirándose entre sí): cuida la articulación del hombro y reduce tensión en el cuello.",
    progressionNote:
      "Mantén los pies firmes en el suelo durante toda la serie para dar estabilidad al tronco.",
    breathing: {
      inhale: "Inhala al bajar las mancuernas hacia los hombros",
      exhale: "Exhala de forma fluida al empujar hacia arriba",
      reminder: "Evita arquear la zona lumbar separando la espalda del respaldo.",
    },
    defaultVariantId: "neutral-grip",
    variants: [
      {
        id: "neutral-grip",
        label: "Sentado con agarre neutro",
        postureBadge: "Espalda apoyada · pies firmes",
        whenToUse: "Movimiento estándar seguro para hombros.",
        steps: [
          "Siéntate en la silla con toda la espalda bien apoyada en el respaldo y los pies firmes en el piso.",
          "Sostén una mancuerna en cada mano a la altura de los hombros, con las palmas mirándose entre sí.",
          "Empuja hacia arriba de forma controlada hasta casi extender los brazos (sin trabar los codos) y baja despacio.",
        ],
        youtubeSearchUrl:
          "https://www.youtube.com/results?search_query=press+de+hombros+sentado+con+mancuernas+agarre+neutro",
      },
    ],
  },
  {
    id: "supported-one-arm-row",
    order: 3,
    title: "Remo a un brazo con apoyo",
    shortTitle: "Remo con apoyo",
    shortLabel: "3. Remo con apoyo",
    startCue: "Inhala al extender el brazo abajo",
    effortCue: "Exhala al llevar el codo a la cadera",
    targetZone: "Espalda alta y postura",
    supportType: "Una mano apoyada firmemente en silla resistente o mesa",
    tempoNote: "Sube llevando el codo hacia la cadera, aprieta 1 segundo y baja lento.",
    safetyTip:
      "Apoya todo el peso del brazo libre sobre una silla pesada o mesa estable; nunca redondees la espalda baja.",
    progressionNote:
      "Completa todas las repeticiones de un brazo antes de cambiar al otro lado.",
    breathing: {
      inhale: "Inhala al extender el brazo hacia abajo",
      exhale: "Exhala al llevar la mancuerna hacia la cadera",
      reminder: "Mantén el codo pegado al costado del cuerpo, no abierto hacia afuera.",
    },
    defaultVariantId: "chair-supported",
    variants: [
      {
        id: "chair-supported",
        label: "Apoyado en silla o mesa",
        postureBadge: "3 puntos de apoyo",
        whenToUse: "Postura segura para fortalecer la espalda sin cargar la columna.",
        steps: [
          "De pie frente o al costado de una silla resistente o mesa, inclina ligeramente el torso con la espalda recta.",
          "Apoya firmemente una mano sobre el asiento o respaldo y sostén una mancuerna con el otro brazo extendido hacia abajo.",
          "Lleva la mancuerna hacia tu cadera doblando el codo pegado al cuerpo, aprieta la espalda 1 segundo y baja despacio. Cambia de brazo.",
        ],
        youtubeSearchUrl:
          "https://www.youtube.com/results?search_query=remo+a+un+brazo+con+mancuerna+apoyado+en+silla",
      },
    ],
  },
  {
    id: "chest-press",
    order: 4,
    title: "Flexiones en pared o Press de pecho en el piso",
    shortTitle: "Pecho y brazos",
    shortLabel: "4. Pecho y tríceps",
    startCue: "Inhala al acercar el pecho despacio",
    effortCue: "Exhala al empujar suavemente",
    targetZone: "Pecho y tríceps",
    supportType: "Pared firme (Opción B) o colchoneta en el suelo (Opción A)",
    tempoNote: "Controla el descenso en 2 segundos y empuja sin golpear los codos.",
    safetyTip:
      "Si acostarse o levantarse del piso resulta incómodo o marea, elige siempre las flexiones en pared.",
    progressionNote:
      "En el piso, el suelo frena naturalmente los codos y protege los hombros. En pared, dar medio paso más atrás aumenta el esfuerzo.",
    breathing: {
      inhale: "Inhala al acercar el pecho a la pared o bajar los codos al piso",
      exhale: "Exhala al empujar con los brazos",
      reminder: "Mantén muñecas alineadas y abdomen firme.",
    },
    defaultVariantId: "wall-pushup",
    variants: [
      {
        id: "wall-pushup",
        label: "Opción B: En pared",
        postureBadge: "De pie · sin ir al piso",
        whenToUse: "Recomendada si acostarse y levantarse del suelo resulta incómodo.",
        steps: [
          "Ponte de pie frente a una pared despejada a un paso corto de distancia, con calzado antideslizante.",
          "Apoya ambas palmas firmemente en la pared a la altura y ancho del pecho.",
          "Flexiona los codos acercando el torso en bloque hacia la pared y empuja suavemente para volver.",
        ],
        youtubeSearchUrl:
          "https://www.youtube.com/results?search_query=flexiones+de+pecho+en+pared+principiantes",
      },
      {
        id: "floor-press",
        label: "Opción A: En piso",
        postureBadge: "Colchoneta · codos frenan en el suelo",
        whenToUse: "Solo si puedes acostarte y levantarte del piso con facilidad y sin mareos.",
        steps: [
          "Acuéstate boca arriba sobre una colchoneta con las rodillas flexionadas y los pies bien apoyados.",
          "Sostén las mancuernas a los lados del pecho con la parte trasera de los codos tocando el suelo.",
          "Empuja hacia el techo hasta extender los brazos sin bloquearlos y baja suave hasta que los codos vuelvan a tocar el piso.",
        ],
        youtubeSearchUrl:
          "https://www.youtube.com/results?search_query=press+de+pecho+en+el+suelo+con+mancuernas",
      },
    ],
  },
  {
    id: "seated-biceps-curl",
    order: 5,
    title: "Curl de bíceps sentado",
    shortTitle: "Curl de bíceps",
    shortLabel: "5. Curl de bíceps",
    startCue: "Inhala al bajar lento en 2 segundos",
    effortCue: "Exhala al subir hacia los hombros",
    targetZone: "Brazos y fuerza de agarre",
    supportType: "Sentado con espalda recta",
    tempoNote: "Sube controlado y tarda 2 a 3 segundos en bajar las mancuernas.",
    safetyTip:
      "Si notas fatiga en las manos por la neuropatía, sujeta con firmeza moderada sin apretar de más y descansa los dedos entre series.",
    progressionNote:
      "Evita balancear el tronco hacia atrás para ayudar al brazo; los codos quedan pegados a los costados.",
    breathing: {
      inhale: "Inhala durante la bajada lenta de 2 a 3 segundos",
      exhale: "Exhala al subir las mancuernas hacia los hombros",
      reminder: "Muñecas firmes y rectas, sin doblarlas hacia atrás.",
    },
    defaultVariantId: "seated-curl",
    variants: [
      {
        id: "seated-curl",
        label: "Sentado bilateral",
        postureBadge: "Sentado · codos fijos",
        whenToUse: "Fortalece brazos y capacidad de agarre diario.",
        steps: [
          "Siéntate con la espalda recta, los pies firmes en el suelo y los brazos extendidos a los lados sosteniendo las mancuernas.",
          "Manteniendo los codos pegados a los costados, sube las mancuernas hacia los hombros.",
          "Baja lentamente contando 2 a 3 segundos hasta estirar casi por completo los brazos.",
        ],
        youtubeSearchUrl:
          "https://www.youtube.com/results?search_query=curl+de+biceps+sentado+con+mancuernas+tecnica",
      },
    ],
  },
  {
    id: "supported-calf-raise",
    order: 6,
    title: "Elevación de talones con apoyo",
    shortTitle: "Elevación de talones",
    shortLabel: "6. Talones y circulación",
    startCue: "Inhala al bajar los talones despacio",
    effortCue: "Exhala al subir en puntas 1 segundo",
    targetZone: "Pantorrillas, circulación y equilibrio",
    supportType: "Respaldo de silla con ambas manos o variante sentado",
    tempoNote: "Sube lento en puntas, sostén 1 segundo arriba y baja controlado.",
    safetyTip:
      "Si sientes inestabilidad en los pies o menor sensibilidad plantar, usa la variante sentado apoyando las mancuernas sobre las rodillas.",
    progressionNote:
      "Este ejercicio bombea sangre desde las piernas y mejora el equilibrio al caminar.",
    breathing: {
      inhale: "Inhala al descender los talones suavemente al suelo",
      exhale: "Exhala al elevarte y sostener 1 segundo arriba",
      reminder: "Usa siempre calzado deportivo cerrado, nunca descalzo.",
    },
    defaultVariantId: "standing-chair",
    variants: [
      {
        id: "standing-chair",
        label: "De pie con silla",
        postureBadge: "Ambas manos en el respaldo",
        whenToUse: "Cuando el equilibrio es estable y puedes sujetarte con firmeza.",
        steps: [
          "Ponte de pie detrás de una silla firme y sujétate con ambas manos del respaldo.",
          "Eleva lentamente los talones hasta quedar apoyado en la parte delantera de los pies y sostén 1 segundo.",
          "Baja de forma controlada hasta apoyar todo el pie sin dejarte caer de golpe.",
        ],
        youtubeSearchUrl:
          "https://www.youtube.com/results?search_query=elevacion+de+talones+con+apoyo+en+silla",
      },
      {
        id: "seated-dumbbells",
        label: "Sentado con mancuernas",
        postureBadge: "Sentado · máximo equilibrio",
        whenToUse: "Ideal si cuesta mantener el equilibrio de pie o hay hormigueo marcado.",
        steps: [
          "Siéntate con la espalda recta y apoya los pies firmes en el suelo.",
          "Coloca las mancuernas en posición horizontal sobre tus muslos, cerca de las rodillas.",
          "Levanta los talones todo lo posible, sostén 1 segundo y baja lentamente.",
        ],
        youtubeSearchUrl:
          "https://www.youtube.com/results?search_query=elevacion+de+talones+sentado+con+mancuernas",
      },
    ],
  },
];

export function getExerciseById(id: ExerciseId): ExerciseDefinition {
  const found = MAIN_EXERCISES.find((exercise) => exercise.id === id);
  if (!found) {
    throw new Error(`Unknown exercise id: ${id}`);
  }
  return found;
}
