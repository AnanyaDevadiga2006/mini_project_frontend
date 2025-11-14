// data/historyStorage.js
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "arecanut_history";

export async function addHistory(entry) {
  try {
    const old = await AsyncStorage.getItem(KEY);
    const list = old ? JSON.parse(old) : [];
    list.unshift(entry);
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    console.log("Error saving history:", e);
  }
}

export async function getHistory() {
  try {
    const old = await AsyncStorage.getItem(KEY);
    return old ? JSON.parse(old) : [];
  } catch (e) {
    console.log("Error reading history:", e);
    return [];
  }
}
