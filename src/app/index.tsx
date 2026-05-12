import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <ThemedView type="backgroundSelected" style={styles.heroCard}>
            <View style={styles.heroTopRow}>
              <ThemedView type="backgroundElement" style={styles.brandPill}>
                <ThemedText type="smallBold">Wave AI</ThemedText>
              </ThemedView>
              <ThemedView type="backgroundElement" style={styles.livePill}>
                <View style={styles.liveDot} />
                <ThemedText type="small">Live session</ThemedText>
              </ThemedView>
            </View>

            <ThemedText type="title" style={styles.title}>
              Dashboard
            </ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.subtitle}>
              Monitor your brainwave stream, session quality, and focus patterns
              in one place.
            </ThemedText>

            <View style={styles.chipRow}>
              <ThemedView type="backgroundElement" style={styles.infoChip}>
                <ThemedText type="smallBold">EEG connected</ThemedText>
              </ThemedView>
              <ThemedView type="backgroundElement" style={styles.infoChip}>
                <ThemedText type="smallBold">Signal 96%</ThemedText>
              </ThemedView>
            </View>
          </ThemedView>

          <View style={styles.metricsGrid}>
            <MetricCard label="Focus" value="84%" detail="Steady for 18 min" />
            <MetricCard
              label="Calm"
              value="71%"
              detail="Improving since morning"
            />
            <MetricCard
              label="Signal"
              value="96%"
              detail="Low noise detected"
            />
          </View>

          <ThemedView type="backgroundElement" style={styles.waveCard}>
            <View style={styles.sectionHeader}>
              <ThemedView type="backgroundSelected" style={styles.sectionBadge}>
                <ThemedText type="smallBold">Live wave</ThemedText>
              </ThemedView>
              <ThemedText type="small" themeColor="textSecondary">
                Streaming now
              </ThemedText>
            </View>

            <View style={styles.waveBars}>
              {[44, 64, 32, 76, 50, 82, 38, 58].map((height, index) => (
                <View
                  key={`${height}-${index}`}
                  style={[styles.waveBar, { height }]}
                />
              ))}
            </View>

            <View style={styles.waveFooter}>
              <ThemedText type="smallBold">Brain activity stable</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                Session latency 120 ms
              </ThemedText>
            </View>
          </ThemedView>

          <View style={styles.sectionHeadingRow}>
            <ThemedText type="subtitle">Today</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">
              Recent insights
            </ThemedText>
          </View>

          <View style={styles.insightList}>
            <InsightRow
              title="Morning focus peak"
              detail="Highest concentration at 9:40 AM"
            />
            <InsightRow
              title="Recovery window"
              detail="Short pause improved calm by 12%"
            />
            <InsightRow
              title="Pattern match"
              detail="Wave AI detected a stable alpha rhythm"
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <ThemedView type="backgroundElement" style={styles.metricCard}>
      <ThemedText type="small" themeColor="textSecondary">
        {label}
      </ThemedText>
      <ThemedText type="subtitle" style={styles.metricValue}>
        {value}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {detail}
      </ThemedText>
    </ThemedView>
  );
}

function InsightRow({ title, detail }: { title: string; detail: string }) {
  return (
    <ThemedView type="backgroundElement" style={styles.insightCard}>
      <View style={styles.insightDot} />
      <View style={styles.insightTextBlock}>
        <ThemedText type="smallBold">{title}</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {detail}
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.six + Spacing.five,
    alignSelf: "center",
    maxWidth: MaxContentWidth,
  },
  heroCard: {
    padding: Spacing.four,
    borderRadius: Spacing.five,
    gap: Spacing.four,
    marginBottom: Spacing.four,
  },
  title: {
    lineHeight: 50,
  },
  subtitle: {
    maxWidth: 620,
  },
  heroTopRow: {
    flexDirection: "row",
    gap: Spacing.two,
    alignItems: "center",
    flexWrap: "wrap",
  },
  brandPill: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: 999,
  },
  livePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: 999,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: "#26C281",
  },
  chipRow: {
    flexDirection: "row",
    gap: Spacing.two,
    flexWrap: "wrap",
  },
  infoChip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: 999,
  },
  metricsGrid: {
    flexDirection: "row",
    gap: Spacing.two,
    flexWrap: "wrap",
    marginBottom: Spacing.four,
  },
  metricCard: {
    flexGrow: 1,
    flexBasis: 180,
    minHeight: 122,
    padding: Spacing.three,
    gap: Spacing.three,
    borderRadius: Spacing.four,
  },
  metricValue: {
    marginTop: -6,
  },
  waveCard: {
    padding: Spacing.four,
    borderRadius: Spacing.five,
    gap: Spacing.four,
    marginBottom: Spacing.four,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.two,
  },
  sectionBadge: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: 999,
  },
  waveBars: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    height: 96,
  },
  waveBar: {
    flex: 1,
    borderRadius: 999,
    backgroundColor: "#4C8BF5",
  },
  waveFooter: {
    gap: 4,
  },
  sectionHeadingRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: Spacing.two,
  },
  insightList: {
    gap: Spacing.two,
  },
  insightCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: Spacing.four,
  },
  insightDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    marginTop: 6,
    backgroundColor: "#4C8BF5",
  },
  insightTextBlock: {
    flex: 1,
    gap: 2,
  },
});
