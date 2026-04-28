export type CheckInStatus = "good" | "medium" | "bad";

export type TriggerType =
  | "discusion"
  | "celos"
  | "estres"
  | "cansancio"
  | "inseguridad"
  | "otro";

export type DailyCheckIn = {
  id: string;
  date: string;
  time: string;
  status: CheckInStatus;
  note?: string;
  trigger?: TriggerType;
};
