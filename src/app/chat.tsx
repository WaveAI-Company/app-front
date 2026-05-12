import { ScrollView, StyleSheet, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export default function ChatScreen() {
  const theme = useTheme();

  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <ThemedView type="backgroundSelected" style={styles.headerCard}>
            <ThemedText type="smallBold" themeColor="textSecondary">
              Wave AI
            </ThemedText>
            <ThemedText type="title" style={styles.title}>
              Chat
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.subtitle}>
              Ask about your brainwave session, focus trends, or meditation
              patterns.
            </ThemedText>
          </ThemedView>

          <View style={styles.chatStack}>
            <MessageBubble
              side="assistant"
              title="Wave AI"
              text="Your alpha rhythm stayed stable for the last 12 minutes."
            />
            <MessageBubble
              side="user"
              title="You"
              text="Can you tell me when I was most focused today?"
            />
            <MessageBubble
              side="assistant"
              title="Wave AI"
              text="You peaked around 9:40 AM, with a short calm rebound after the break."
            />
          </View>

          <ThemedView type="backgroundElement" style={styles.composerCard}>
            <TextInput
              placeholder="Ask something about your session"
              placeholderTextColor={theme.textSecondary}
              style={[styles.input, { color: theme.text }]}
            />
            <ThemedView type="backgroundSelected" style={styles.sendButton}>
              <ThemedText type="smallBold">Send</ThemedText>
            </ThemedView>
          </ThemedView>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function MessageBubble({
  side,
  title,
  text,
}: {
  side: "assistant" | "user";
  title: string;
  text: string;
}) {
  return (
    <View
      style={[styles.messageRow, side === "user" && styles.messageRowRight]}
    >
      <ThemedView
        type={side === "assistant" ? "backgroundElement" : "backgroundSelected"}
        style={[styles.messageCard, side === "user" && styles.userMessageCard]}
      >
        <ThemedText type="smallBold">{title}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {text}
        </ThemedText>
      </ThemedView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    maxWidth: MaxContentWidth,
    alignSelf: "center",
    width: "100%",
    padding: Spacing.four,
    gap: Spacing.four,
    flexGrow: 1,
    paddingBottom: BottomTabInset + Spacing.six + Spacing.five,
  },
  headerCard: {
    padding: Spacing.four,
    borderRadius: Spacing.five,
    gap: Spacing.two,
  },
  title: {
    lineHeight: 50,
  },
  subtitle: {
    maxWidth: 620,
  },
  chatStack: {
    minHeight: 420,
    gap: Spacing.three,
    justifyContent: "center",
  },
  messageRow: {
    flexDirection: "row",
  },
  messageRowRight: {
    justifyContent: "flex-end",
  },
  messageCard: {
    maxWidth: "82%",
    padding: Spacing.three,
    borderRadius: Spacing.four,
    gap: 4,
  },
  userMessageCard: {
    alignItems: "flex-end",
  },
  composerCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
    padding: Spacing.two,
    borderRadius: Spacing.five,
  },
  input: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: Spacing.three,
  },
  sendButton: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: 999,
  },
});
