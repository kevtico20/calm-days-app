import { Text, View } from "react-native";
import { EmotionalMessage } from "../data/messages";

type Props = {
  message: EmotionalMessage;
};

export function DailyMessageCard({ message }: Props) {
  return (
    <View className="mt-6 w-full rounded-3xl bg-white p-5 shadow-sm">
      <Text className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
        Mensaje para vos
      </Text>

      <Text className="mt-3 text-base leading-6 text-gray-700">
        {message.text}
      </Text>
    </View>
  );
}