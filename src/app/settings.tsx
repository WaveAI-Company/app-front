import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

export default function SettingsScreen() {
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
              Settings
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.subtitle}>
              Manage headset pairing, alerts, and privacy preferences.
            </ThemedText>
          </ThemedView>

          <SettingsSection title="Device">
            <SettingsRow label="Headset" value="Connected" />
            <SettingsRow label="Sampling rate" value="256 Hz" />
            <SettingsRow label="Battery" value="78%" />
          </SettingsSection>

          <SettingsSection title="Notifications">
            <SettingsRow label="Focus alerts" value="On" />
            <SettingsRow label="Session summary" value="Daily" />
            <SettingsRow label="Low signal warning" value="On" />
          </SettingsSection>

          <SettingsSection title="Privacy">
            <SettingsRow label="Encrypted sync" value="Enabled" />
            <SettingsRow label="Export data" value="Available" />
            <SettingsRow label="Auto-delete sessions" value="30 days" />
          </SettingsSection>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function SettingsSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.sectionBlock}>
      <ThemedText type="subtitle">{title}</ThemedText>
      <ThemedView type="backgroundElement" style={styles.sectionCard}>
        {children}
      </ThemedView>
    </View>
  );
}

function SettingsRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <ThemedText type="smallBold">{label}</ThemedText>
      <ThemedView type="backgroundSelected" style={styles.valuePill}>
        <ThemedText type="small">{value}</ThemedText>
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
  sectionBlock: {
    gap: Spacing.two,
  },
  sectionCard: {
    borderRadius: Spacing.five,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.two,
    paddingVertical: Spacing.one,
  },
  valuePill: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: 999,
  },
});
