import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import Avatar from '@/components/avatar';
import Tag from '@/components/tag';
import StatCard from '@/components/stat-card';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <ThemedView style={styles.section}>
        <ThemedText type="title">Lab 2</ThemedText>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Exercise 1: Avatar
        </ThemedText>
        <View style={styles.avatarRow}>
          
          
          <Avatar
            source={{ uri: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=100' }}
            size={60}
          />
        </View>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Exercise 2: Tag
        </ThemedText>
        <View style={styles.tags}>
          <Tag text="Default" variant="default" />
          <Tag text="Primary" variant="primary" />
          <Tag text="Success" variant="success" />
          <Tag text="Warning" variant="warning" />
          <Tag text="Danger" variant="danger" />
        </View>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Exercise 3: StatCard
        </ThemedText>
        <View style={styles.stats}>
          <StatCard value="2,847" label="Total Users" icon="👥" change={12.5} />
          <StatCard value="1,203" label="Active Now" icon="🟢" change={-8.3} />
          <StatCard value="94%" label="Satisfaction" icon="⭐" />
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { padding: 20, paddingBottom: 40 },
  section: { marginBottom: 28 },
  sectionTitle: { marginBottom: 12 },
  avatarRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});
