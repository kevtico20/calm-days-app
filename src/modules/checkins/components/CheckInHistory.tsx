import { Text, View } from "react-native";
import { DailyCheckIn } from "../types/checkin";

type Props = {
  checkIns: DailyCheckIn[];
};

const statusLabel = {
  good: "Pausé antes de reaccionar",
  medium: "Me costó, pero lo intenté",
  bad: "Me alteré",
};
const triggerLabel = {
  discusion: "Discusión",
  celos: "Celos",
  estres: "Estrés",
  cansancio: "Cansancio",
  inseguridad: "Inseguridad",
  otro: "Otro",
};

export function CheckInHistory({ checkIns }: Props) {
  if (checkIns.length === 0) {
    return (
      <Text className="mt-6 text-center text-sm text-gray-500">
        Aún no tenés registros.
      </Text>
    );
  }

  return (
    <View className="mt-6 w-full">
      <Text className="mb-3 text-lg font-bold text-gray-900">
        Historial reciente
      </Text>

      {checkIns.slice(0, 5).map((item) => (
        <View key={item.id} className="mb-3 rounded-2xl bg-white p-4 shadow-sm">
          <Text className="text-sm font-semibold text-gray-800">
            {item.date} - {item.time}
          </Text>

          <Text className="mt-1 text-sm text-gray-600">
            {statusLabel[item.status]}
          </Text>

          {item.note ? (
            <Text className="mt-2 text-sm italic text-gray-500">
              “{item.note}”
            </Text>
          ) : null}

          {item.trigger ? (
            <Text className="mt-2 text-sm text-gray-500">
              {triggerLabel[item.trigger]}
            </Text>
          ) : null}
        </View>
      ))}
    </View>
  );
}
