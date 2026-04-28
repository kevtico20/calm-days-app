import { Text, View } from "react-native";
import { DailyCheckIn } from "../types/checkin";

type Props = {
  checkIns: DailyCheckIn[];
};

const statusConfig = {
  good: {
    label: "Bien",
    height: "h-24",
    color: "bg-emerald-500",
  },
  medium: {
    label: "Medio",
    height: "h-16",
    color: "bg-yellow-400",
  },
  bad: {
    label: "Mal",
    height: "h-8",
    color: "bg-red-400",
  },
};

export function ProgressChart({ checkIns }: Props) {
  if (checkIns.length === 0) return null;

  const last7 = checkIns.slice(0, 7).reverse();

  return (
    <View className="mt-6 rounded-3xl bg-white p-5 shadow-sm">
      <Text className="text-lg font-bold text-gray-900">
        Tu progreso
      </Text>

      <Text className="mt-1 text-sm text-gray-500">
        Últimos 7 registros
      </Text>

      <View className="mt-6 flex-row items-end justify-between">
        {last7.map((item) => {
          const config = statusConfig[item.status];

          return (
            <View key={item.id} className="items-center">
              <View
                className={`w-8 rounded-t-xl ${config.height} ${config.color}`}
              />

              <Text className="mt-2 text-xs text-gray-500">
                {item.date.slice(5)}
              </Text>
            </View>
          );
        })}
      </View>

      <View className="mt-5 flex-row justify-around">
        <Text className="text-xs text-emerald-600">Bien</Text>
        <Text className="text-xs text-yellow-600">Medio</Text>
        <Text className="text-xs text-red-500">Mal</Text>
      </View>
    </View>
  );
}