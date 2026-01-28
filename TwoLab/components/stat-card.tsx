import { View, Text, StyleSheet } from 'react-native';

type StatCardProps = {
  value: string;
  label: string;
  icon?: string;
  change?: number;
};

export default function StatCard({ value, label, icon, change }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;
  const changeText = change !== undefined ? `${isPositive ? '+' : ''}${change}%` : null;

  return (
    <View style={styles.card}>
      {icon != null && <Text style={styles.icon}>{icon}</Text>}
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {changeText != null && (
        <Text style={[styles.change, isPositive ? styles.changePositive : styles.changeNegative]}>
          {changeText}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    minWidth: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  icon: {
    fontSize: 24,
    marginBottom: 8,
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  change: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 6,
  },
  changePositive: {
    color: '#34C759',
  },
  changeNegative: {
    color: '#FF3B30',
  },
});
