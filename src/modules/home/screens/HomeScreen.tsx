import { useEffect, useState } from "react";
import { Alert, ScrollView, Text, View } from "react-native";
import { CalmCounterCard } from "../components/CalmCounterCard";
import { DailyCheckButtons } from "../components/DailyCheckButtons";
import {
  getCalmDays,
  getCheckIns,
  saveCalmDays,
  saveCheckIn,
} from "@/src/shared/utils/storage";
import {
  CheckInStatus,
  DailyCheckIn,
} from "@/src/modules/checkins/types/checkin";
import { CheckInHistory } from "@/src/modules/checkins/components/CheckInHistory";
import { EmergencyButton } from "@/src/modules/emergency/components/EmergencyButton";
import { DailyMessageCard } from "@/src/modules/messages/components/DailyMessageCard";
import { EmotionalMessage } from "@/src/modules/messages/data/messages";
import {
  getMessageCategoryByHour,
  getRandomMessage,
} from "@/src/modules/messages/utils/getRandomMessage";
import { CheckInNoteModal } from "@/src/modules/checkins/components/CheckInNoteModal";
import {
  requestNotificationPermission,
  scheduleDailyReminder,
} from "@/src/modules/notifications/utils/notifications";
import { testNotificationNow } from "@/src/modules/notifications/utils/notifications";
import { ProgressChart } from "@/src/modules/checkins/components/ProgressChart";
import { TriggerType } from "@/src/modules/checkins/types/checkin";

export function HomeScreen() {
  const [calmDays, setCalmDays] = useState(0);
  const [checkIns, setCheckIns] = useState<DailyCheckIn[]>([]);
  const [dailyMessage, setDailyMessage] = useState<EmotionalMessage | null>(
    null,
  );
  const [selectedStatus, setSelectedStatus] = useState<CheckInStatus | null>(
    null,
  );
  const [isNoteModalVisible, setIsNoteModalVisible] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const savedDays = await getCalmDays();
      const savedCheckIns = await getCheckIns();
      const category = getMessageCategoryByHour();

      setCalmDays(savedDays);
      setCheckIns(savedCheckIns);
      setDailyMessage(getRandomMessage(category));

      await requestNotificationPermission();
      await scheduleDailyReminder();

      // Solo para probar notificación:
      //   await testNotificationNow();
    };

    loadData();
  }, []);

  const handleCheck = (status: CheckInStatus) => {
    setSelectedStatus(status);
    setIsNoteModalVisible(true);
  };

  const handleSaveCheckIn = async (
    note: string,
    trigger: TriggerType | null,
  ) => {
    if (!selectedStatus) return;

    const today = new Date().toISOString().split("T")[0];

    const now = new Date();
    const time = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const checkIn: DailyCheckIn = {
      id: Date.now().toString(),
      date: today,
      time,
      status: selectedStatus,
      note,
      trigger: trigger || undefined,
    };

    await saveCheckIn(checkIn);

    const updatedCheckIns = await getCheckIns();
    setCheckIns(updatedCheckIns);

    if (selectedStatus === "good") {
      const newValue = calmDays + 1;
      setCalmDays(newValue);
      await saveCalmDays(newValue);
      Alert.alert("Bien hecho", "Hoy elegiste pausar antes de reaccionar.");
    }

    if (selectedStatus === "medium") {
      Alert.alert("Eso también cuenta", "Intentarlo ya es parte del cambio.");
    }

    if (selectedStatus === "bad") {
      setCalmDays(0);
      await saveCalmDays(0);
      Alert.alert(
        "Respirá",
        "Un mal día no borra tu progreso. Mañana volvés a empezar.",
      );
    }

    setIsNoteModalVisible(false);
    setSelectedStatus(null);
  };

  return (
    <ScrollView className="flex-1 bg-[#F6F1EA]">
      <View className="px-5 pb-10 pt-20">
        <Text className="text-3xl font-bold text-gray-900">Días en calma</Text>

        <Text className="mt-2 text-base text-gray-600">
          Kevin, hoy tu meta no es no sentir enojo. Tu meta es no reaccionar
          desde el enojo.
        </Text>
        {dailyMessage && <DailyMessageCard message={dailyMessage} />}
        <View className="mt-8">
          <CalmCounterCard calmDays={calmDays} />
          <DailyCheckButtons onCheck={handleCheck} />
          <EmergencyButton />
          <CheckInHistory checkIns={checkIns} />
          <ProgressChart checkIns={checkIns} />
        </View>
      </View>
      <CheckInNoteModal
        visible={isNoteModalVisible}
        status={selectedStatus}
        onClose={() => {
          setIsNoteModalVisible(false);
          setSelectedStatus(null);
        }}
        onSave={handleSaveCheckIn}
      />
    </ScrollView>
  );
}
