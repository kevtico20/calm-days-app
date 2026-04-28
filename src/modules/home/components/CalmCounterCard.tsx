import { Text, View } from "react-native";

type Props = {
  calmDays: number;
};

export function CalmCounterCard({ calmDays }: Props) {
  return (
    <View className="w-full rounded-3xl bg-white p-6 shadow-sm">
      <Text className="text-center text-base text-gray-500">
        Llevás
      </Text>

      <Text className="mt-2 text-center text-6xl font-bold text-emerald-700">
        {calmDays}
      </Text>

      <Text className="mt-2 text-center text-xl font-semibold text-gray-800">
        días en calma
      </Text>

      <Text className="mt-4 text-center text-sm text-gray-500">
        No se trata de ser perfecto. Se trata de pausar antes de reaccionar.
      </Text>
    </View>
  );
}