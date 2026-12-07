export interface ClockPort {
  now(): number;
  todayIso(): string;
}

export const systemClock: ClockPort = {
  now: () => Date.now(),
  todayIso: () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  },
};
