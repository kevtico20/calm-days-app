import { Pressable, Text, View } from "react-native";

type Props = {
  onCheck: (status: "good" | "medium" | "bad") => void;
};

export function DailyCheckButtons({ onCheck }: Props) {
  return (
    <View className="mt-6 w-full gap-3">
      <Pressable
        onPress={() => onCheck("good")}
        className="rounded-2xl bg-emerald-600 px-5 py-4"
      >
        <Text className="text-center text-base font-semibold text-white">
          Hoy pausé antes de reaccionar
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onCheck("medium")}
        className="rounded-2xl bg-yellow-100 px-5 py-4"
      >
        <Text className="text-center text-base font-semibold text-yellow-800">
          Me costó, pero lo intenté
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onCheck("bad")}
        className="rounded-2xl bg-red-100 px-5 py-4"
      >
        <Text className="text-center text-base font-semibold text-red-700">
          Hoy me alteré
        </Text>
      </Pressable>
    </View>
  );
}