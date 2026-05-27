// data/historyStorage.ts
import AsyncStorage from "@react-native-async-storage/async-storage";
// Import the ScanHistory type you defined in types.ts
import { ScanHistory } from "../types";

const KEY = "arecanut_history";

/**
 * Adds a new scan result to the top of the history list.
 * @param entry The ScanHistory object to add.
 */
export async function addHistory(entry: ScanHistory): Promise<void> {
  try {
    const old = await AsyncStorage.getItem(KEY);
    // Define the type of the list to ensure type safety
    const list: ScanHistory[] = old ? JSON.parse(old) : [];
    
    list.unshift(entry);
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    console.log("Error saving history:", e);
  }
}

/**
 * Retrieves the full list of scan history.
 * @returns A promise that resolves to an array of ScanHistory objects.
 */
export async function getHistory(): Promise<ScanHistory[]> {
  try {
    const old = await AsyncStorage.getItem(KEY);
    // Parse and cast the stored JSON to the correct array type
    return old ? JSON.parse(old) as ScanHistory[] : [];
  } catch (e) {
    console.log("Error reading history:", e);
    return [];
  }
}