import { Modal, Pressable, Text, TextInput, View } from "react-native";
import { CheckInStatus } from "../types/checkin";
import { useState } from "react";
import { TriggerSelector } from "./TriggerSelector";
import { TriggerType } from "../types/checkin";

type Props = {
  visible: boolean;
  status: CheckInStatus | null;
  onClose: () => void;
  onSave: (note: string, trigger: TriggerType | null) => void;
};

const titleByStatus = {
  good: "Buen trabajo",
  medium: "Eso también cuenta",
  bad: "Respirá, no te castigues",
};

const placeholderByStatus = {
  good: "¿Qué hiciste bien hoy?",
  medium: "¿Qué te costó y qué intentaste hacer diferente?",
  bad: "¿Qué detonó tu reacción y qué podés aprender?",
};

export function CheckInNoteModal({ visible, status, onClose, onSave }: Props) {
  const [note, setNote] = useState("");
  const [selectedTrigger, setSelectedTrigger] = useState<TriggerType | null>(
    null,
  );
  const handleSave = () => {
    onSave(note.trim(), selectedTrigger);
    setNote("");
    setSelectedTrigger(null);
  };

  const handleClose = () => {
    setNote("");
    onClose();
  };

  if (!status) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/40 px-5">
        <View className="w-full rounded-3xl bg-white p-5">
          <Text className="text-2xl font-bold text-gray-900">
            {titleByStatus[status]}
          </Text>

          <Text className="mt-2 text-sm text-gray-500">
            Escribí una nota breve para entender mejor tu patrón.
          </Text>

          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder={placeholderByStatus[status]}
            multiline
            textAlignVertical="top"
            className="mt-5 min-h-[120px] rounded-2xl bg-gray-100 p-4 text-base text-gray-800"
          />
          <TriggerSelector
            selected={selectedTrigger}
            onSelect={setSelectedTrigger}
          />
          <Pressable
            onPress={handleSave}
            className="mt-5 rounded-2xl bg-emerald-600 px-5 py-4"
          >
            <Text className="text-center text-base font-bold text-white">
              Guardar registro
            </Text>
          </Pressable>

          <Pressable onPress={handleClose} className="mt-3 py-3">
            <Text className="text-center text-base font-semibold text-gray-500">
              Cancelar
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
