import { useBottomSheetSpringConfigs } from "@gorhom/bottom-sheet";
import { Service } from "./app/data/models";
import * as SecureStore from "expo-secure-store";
import { Alert, Linking } from "react-native";
import moment from "moment";
import "dayjs/locale/en";
import { router } from "expo-router";

// Save token and expiration date
export async function saveToken(token: string, expirationDate: string) {
  await SecureStore.setItemAsync("accessToken", token);
  await SecureStore.setItemAsync("expirationDate", expirationDate);
}

// Retrieve token and expiration date
export async function getToken() {
  const token = await SecureStore.getItemAsync("accessToken");
  const expirationDate = await SecureStore.getItemAsync("expirationDate");
  return { token, expirationDate };
}

// Remove token and expiration date
export async function removeToken() {
  await SecureStore.deleteItemAsync("accessToken");
  await SecureStore.deleteItemAsync("expirationDate");
}

export const handleBack = () => {
  router.back();
};

/////////////////////////////////////////////////////////

export const capitalizeTitle: any = (str: string, fallback = "") => {
  if (typeof str !== "string" || str.length === 0) return capitalizeTitle(fallback); // Use fallback if invalid
  return str
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

// Normalize services into a structured format
export const normalizeServices = (data: Service[]) => {
  const servicesByCategory: { [key: string]: Service[] } = {};
  const allServices: Service[] = [];

  data.forEach((service) => {
    // Group services by their category
    if (!servicesByCategory[service.category.name]) {
      servicesByCategory[service.category.name] = [];
    }
    servicesByCategory[service.category.name].push(service);

    // Add the service to the allServices array
    allServices.push(service);
  });

  return { servicesByCategory, allServices };
};

/////////////////////////////////////////////////////////
// Format date from 'YYYY-MM-DD' to 'DD.MM.YYYY'
const dayNames = [
  "Sunday",
  "Monday",
  "Tueseday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const formatDate = (dateString: string | undefined | null) => {
  if (!dateString) {
    return "Unavailable date";
  }

  const [year, month, day] = dateString.split("-");

  if (!year || !month || !day) {
    return "Unavailable date";
  }

  return `${day}.${month}.${year}`;
};

export const getDayOfWeek = (dateString: string) => {
  const date = new Date(dateString);
  const dayIndex = date.getDay();
  return dayNames[dayIndex];
};

/////////////////////////////////////////////////////////////

export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? "min" : "min"}`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  const hoursText = hours === 1 ? "h" : "hrs";
  const minutesText = remainingMinutes === 1 ? "min" : "min";

  if (remainingMinutes === 0) {
    return `${hours} ${hoursText}`;
  }

  return `${hours} ${hoursText} ${remainingMinutes} ${minutesText}`;
};
/////////////////////////////////////////////////////////////

///////////////////////////////////////////////////////////

export const now = moment().format("MMMM Do YYYY");

//////////////////////////////////////////////////////////

// Make a phone call
export const makeCall = (phoneNumber: string) => {
  if (!phoneNumber) {
    Alert.alert("No phone number found.");
    return;
  } else {
    Linking.openURL(`tel:${phoneNumber}`);
  }
};

/////////////////////////////////////////////////////////
export const colors = [
  // Purples
  "#9B59B6", // Amethyst (Retained)
  "#8E44AD", // Dark Purple (Retained)
  "#6C3483", // Darker Pastel Purple (Adjusted)
  "#D2B4DE", // Light Lavender (Retained for highlights)

  // Whites and Light Grays
  "#FFFFFF", // Pure White (Replaced Pure Black)
  "#E5E5E5", // Very Light Gray (Replaced Very Dark Gray)
  "#C3C3C3", // Light Gray (Replaced Dark Gray)
  "#D0D0D0", // Lightest Gray (Adjusted for dark mode)

  // Oranges
  "#FFA07A", // Light Salmon (Adjusted for dark mode)
  "#FF8C00", // Dark Orange (Retained)
  "#E67E22", // Carrot Orange (Retained)
  "#E87D23", // Burnt Orange (New shade replacing duplicate)

  // Greens
  "#A3D8B6", // Light Mint Green (Adjusted for dark mode)
  "#27AE60", // Emerald Green (Retained)
  "#2ECC71", // Bright Green (Retained)
  "#3DBB65", // Vibrant Green (New shade replacing duplicate)

  // Blues
  "#5DADE2", // Soft Blue (Retained)
  "#2980B9", // Dark Blue (Retained)
  "#85C1E9", // Light Sky Blue (Adjusted for dark mode)
  "#2A679A", // Midnight Blue (New shade replacing duplicate)

  // Pinks
  "#F1948A", // Muted Pink (Adjusted for dark mode)
  "#E84393", // Deep Rose (Retained)
  "#F8C8DC", // Light Pink (Retained for highlights)
  "#B03A66", // Vintage Rose (New shade replacing duplicate)

  // Yellows
  "#F7DC6F", // Warm Yellow (Retained)
  "#F1C40F", // Bright Yellow (Retained)
  "#FFB84C", // Bright Orange (Adjusted for dark mode)
  "#E4A10E", // Mustard Yellow (New shade replacing duplicate)

  // Teals and Aquas
  "#16A085", // Dark Teal (Retained)
  "#1ABC9C", // Turquoise (Retained)
  "#48C9B0", // Teal Green (Adjusted for dark mode)
  "#63D3C6", // Seafoam (New shade replacing duplicate)

  // Reds
  "#FF6F61", // Pastel Red (Adjusted for dark mode)
  "#E74C3C", // Bright Red (Retained)
  "#C0392B", // Dark Red (Retained)
  "#D35400", // Burnt Red (New shade replacing duplicate)

  // Mint Greens
  "#8E7F60", // Taupe
  "#BDAE7D", // Sandstone
  "#7B8C3A", // Olive Green
  "#D1BAA3", // Beige
];

////////////////////////////////////////
const useAnimationConfigs = () => {
  return useBottomSheetSpringConfigs({
    damping: 20,
    dampingRatio: 0.8,
    overshootClamping: true,
    restDisplacementThreshold: 0.1,
    restSpeedThreshold: 0.1,
    stiffness: 300,
  });
};

export default useAnimationConfigs;

/////////////////////////////////////////
