import { View, Text, TouchableOpacity, StyleSheet, type GestureResponderEvent } from 'react-native';

const colors: Record<string, { bg: string; text: string }> = {
  default: { bg: '#e0e0e0', text: '#666' },
  primary: { bg: '#007AFF', text: '#fff' },
  success: { bg: '#34C759', text: '#fff' },
  warning: { bg: '#FF9500', text: '#fff' },
  danger: { bg: '#FF3B30', text: '#fff' },
};

type TagVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';

type TagProps = {
  text: string;
  variant?: TagVariant;
  onPress?: (event: GestureResponderEvent) => void;
};

export default function Tag({ text, variant = 'default', onPress }: TagProps) {
  const { bg, text: textColor } = colors[variant] ?? colors.default;

  const content = (
    <View style={[styles.tag, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: textColor }]}>{text}</Text>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
  },
});
