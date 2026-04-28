import AsyncStorage from "@react-native-async-storage/async-storage";
import { DailyCheckIn } from "@/src/modules/checkins/types/checkin";

const CALM_DAYS_KEY = "calm_days";
const CHECKINS_KEY = "daily_checkins";

export const saveCalmDays = async (value: number) => {
  await AsyncStorage.setItem(CALM_DAYS_KEY, value.toString());
};

export const getCalmDays = async (): Promise<number> => {
  const value = await AsyncStorage.getItem(CALM_DAYS_KEY);
  return value ? parseInt(value, 10) : 0;
};

export const saveCheckIn = async (checkIn: DailyCheckIn) => {
  const current = await getCheckIns();

  const filtered = current.filter((item) => item.date !== checkIn.date);

  const updated = [checkIn, ...filtered];

  await AsyncStorage.setItem(CHECKINS_KEY, JSON.stringify(updated));
};

export const getCheckIns = async (): Promise<DailyCheckIn[]> => {
  const value = await AsyncStorage.getItem(CHECKINS_KEY);
  return value ? JSON.parse(value) : [];
};