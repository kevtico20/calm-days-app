import { Pressable, Text, View } from "react-native";
import { TriggerType } from "../types/checkin";

type Props = {
  selected: TriggerType | null;
  onSelect: (trigger: TriggerType) => void;
};

const triggers: { label: string; value: TriggerType }[] = [
  { label: "Discusión", value: "discusion" },
  { label: "Celos", value: "celos" },
  { label: "Estrés", value: "estres" },
  { label: "Cansancio", value: "cansancio" },
  { label: "Inseguridad", value: "inseguridad" },
  { label: "Otro", value: "otro" },
];

export function TriggerSelector({ selected, onSelect }: Props) {
  return (
    <View className="mt-4 flex-row flex-wrap gap-2">
      {triggers.map((item) => {
        const isSelected = selected === item.value;

        return (
          <Pressable
            key={item.value}
            onPress={() => onSelect(item.value)}
            className={`rounded-xl px-3 py-2 ${
              isSelected ? "bg-emerald-600" : "bg-gray-200"
            }`}
          >
            <Text
              className={`text-sm ${
                isSelected ? "text-white" : "text-gray-700"
              }`}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}