import {
  emotionalMessages,
  MessageCategory,
} from "../data/messages";

export function getRandomMessage(category: MessageCategory) {
  const filtered = emotionalMessages.filter(
    (message) => message.category === category
  );

  const randomIndex = Math.floor(Math.random() * filtered.length);

  return filtered[randomIndex];
}

export function getMessageCategoryByHour(): MessageCategory {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 18) {
    return "morning";
  }

  return "night";
}