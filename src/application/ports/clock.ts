// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export interface Clock {
  now(): Date;
}

export const systemClock: Clock = { now: () => new Date() };
