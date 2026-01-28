import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { RECIPES } from '@/constants/recipes';
import Tag from '@/components/tag';

export default function RecipeModalScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const recipe = RECIPES.find((r) => r.id === id);

  if (!recipe) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Recipe not found.</Text>
        <Text style={styles.link} onPress={() => router.back()}>
          Go back
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image source={{ uri: recipe.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.body}>
        <Text style={styles.title}>{recipe.title}</Text>
        <View style={styles.row}>
          <Text style={styles.meta}>⏱️ {recipe.cookTime} min</Text>
          <Text style={styles.meta}>Difficulty: {recipe.difficulty}</Text>
        </View>
        <View style={styles.rating}>
          <Text style={styles.stars}>{'★'.repeat(Math.floor(recipe.rating))}☆</Text>
          <Text style={styles.ratingText}>{recipe.rating.toFixed(1)}</Text>
        </View>
        <View style={styles.tags}>
          {recipe.tags.map((tag) => (
            <Tag key={tag} text={tag} variant="primary" />
          ))}
        </View>
        <Text style={styles.link} onPress={() => router.back()}>
          Close
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  image: {
    height: 220,
    width: '100%',
    backgroundColor: '#f0f0f0',
  },
  body: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 10,
  },
  meta: {
    fontSize: 16,
    color: '#666',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  stars: {
    fontSize: 20,
    color: '#FF9500',
  },
  ratingText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  link: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  error: {
    fontSize: 16,
    color: '#666',
    marginBottom: 12,
  },
});
