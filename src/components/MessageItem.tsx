import { View, Text, StyleSheet } from "react-native";
import { Message } from "./screens/types";

interface Props {
  message: Message;
}

export default function MessageItem({ message }: Props) {
  const isUser = message.sender === "user";

  return (
    <View
      style={[
        styles.container,
        isUser ? styles.alignRight : styles.alignLeft
      ]}
    >
      <View
        style={[
          styles.bubble,
          isUser ? styles.userBubble : styles.otherBubble
        ]}
      >
        <Text style={isUser ? styles.userText : styles.otherText}>
          {message.text}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginVertical: 4
  },
  alignLeft: {
    alignItems: "flex-start"
  },
  alignRight: {
    alignItems: "flex-end"
  },
  bubble: {
    maxWidth: "75%",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16
  },
  userBubble: {
    backgroundColor: "#007aff",
    borderTopRightRadius: 4
  },
  otherBubble: {
    backgroundColor: "#e5e5ea",
    borderTopLeftRadius: 4
  },
  userText: {
    color: "#fff",
    fontSize: 15
  },
  otherText: {
    color: "#000",
    fontSize: 15
  }
});