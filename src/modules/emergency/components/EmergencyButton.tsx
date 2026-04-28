import { Alert, Pressable, Text, View } from "react-native";

const emergencySteps = [
  "1. No respondás en caliente.",
  "2. Alejate 20 minutos.",
  "3. Respirá lento: inhalá 4, sostené 4, exhalá 8.",
  "4. No tomés decisiones importantes ahora.",
  "5. Volvé a hablar solo cuando estés tranquilo.",
];

export function EmergencyButton() {
  const handlePress = () => {
    Alert.alert(
      "Pausa de emergencia",
      emergencySteps.join("\n\n"),
      [{ text: "Entendido" }]
    );
  };

  return (
    <View className="mt-6 w-full rounded-3xl bg-red-50 p-5">
      <Text className="text-lg font-bold text-red-800">
        ¿Sentís que estás por explotar?
      </Text>

      <Text className="mt-2 text-sm text-red-700">
        Usá este botón antes de responder, discutir o tomar una decisión.
      </Text>

      <Pressable
        onPress={handlePress}
        className="mt-4 rounded-2xl bg-red-600 px-5 py-4"
      >
        <Text className="text-center text-base font-bold text-white">
          Botón de emergencia
        </Text>
      </Pressable>
    </View>
  );
}