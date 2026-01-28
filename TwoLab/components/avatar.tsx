import { Image, StyleSheet, View } from 'react-native';

type AvatarProps = {
  source: { uri: string } | number;
  size?: number;
};

export default function Avatar({ source, size = 50 }: AvatarProps) {
  return (
    <View style={[styles.border, { width: size + 4, height: size + 4, borderRadius: (size + 4) / 2 }]}>
      <Image
        source={source}
        style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  border: {
    borderWidth: 2,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    backgroundColor: '#f0f0f0',
  },
});
