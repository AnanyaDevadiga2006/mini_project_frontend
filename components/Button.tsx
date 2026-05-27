// components/Button.tsx
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  Platform, 
  GestureResponderEvent 
} from "react-native";

// Define the types for the component's props
type ButtonVariant = "primary" | "outline";

interface ButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  variant?: ButtonVariant;
}

export default function Button({ 
  title, 
  onPress, 
  variant = "primary" 
}: ButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === "outline" && styles.outline,
        Platform.OS === "web" && styles.web,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.text,
          variant === "outline" && styles.textOutline,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#2E7D32",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 5,
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#2E7D32",
  },
  text: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  textOutline: {
    color: "#2E7D32",
  },
  web: { cursor: "pointer" },
});