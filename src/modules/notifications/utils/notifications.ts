import * as Notifications from "expo-notifications";
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});
export async function requestNotificationPermission() {
  const { status } = await Notifications.requestPermissionsAsync();

  if (status !== "granted") {
    console.log("Permiso de notificaciones denegado");
  }
}
export async function testNotificationNow() {
  console.log("Programando notificación de prueba...");

  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: "TEST",
      body: "Si ves esto, funciona 🔥",
      sound: "default",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      repeats: false,
    },
  });

  console.log("Notificación programada con id:", id);
}

export async function scheduleDailyReminder() {
  await Notifications.cancelAllScheduledNotificationsAsync();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Días en calma",
      body: "Kevin, hoy tu meta es pausar antes de reaccionar.",
      sound: "default",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
      hour: 8,
      minute: 0,
      repeats: true,
    },
  });

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Reflexión del día",
      body: "¿Hoy pausaste antes de reaccionar? Registralo en la app.",
      sound: "default",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
      hour: 21,
      minute: 30,
      repeats: true,
    },
  });
}
