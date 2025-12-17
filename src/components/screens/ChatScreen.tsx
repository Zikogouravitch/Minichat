import {
  View,
  FlatList,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import MessageItem from "../MessageItem";
import { Message } from "./types";
import { useEffect, useState ,useRef} from "react";
export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Bonjour, comment ça va ?", sender: "other" },
    { id: 2, text: "Très bien, merci ! Et toi ?", sender: "user" }
  ]);

  const [inputText, setInputText] = useState("");

  const flatListRef = useRef<FlatList<Message>>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text: inputText, sender: "user" }
    ]);

    setInputText("");
  };
  useEffect(() => {
    const last = messages[messages.length - 1];
    if (last?.sender === "user") {
      const t = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            text: "D'accord 🙂",
            sender: "other"
          }
        ]);
      }, 1000);
      return () => clearTimeout(t);
    }
  }, [messages]);

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MessageItem message={item} />
        )}
        contentContainerStyle={styles.list}
      />

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleSend}
          placeholder="Écrivez un message..."
          returnKeyType="send"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 55,
    backgroundColor: "#fff"
  },
  list: {
    paddingBottom: 10
  },
  inputContainer: {
    paddingVertical: 8
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15
  }
});