import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import type { Recipe } from '@/constants/recipes';
import Tag from './tag';

type RecipeCardProps = {
  recipe: Recipe;
  onPress?: () => void;
};

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <View style={styles.ratingRow}>
      <Text style={styles.stars}>
        {'★'.repeat(full)}
        {half ? '½' : ''}
        {'☆'.repeat(empty)}
      </Text>
      <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
    </View>
  );
}

function DifficultyBadge({ difficulty }: { difficulty: Recipe['difficulty'] }) {
  const color =
    difficulty === 'Easy' ? '#34C759' : difficulty === 'Medium' ? '#FF9500' : '#FF3B30';
  return (
    <View style={[styles.difficultyBadge, { backgroundColor: color }]}>
      <Text style={styles.difficultyText}>{difficulty}</Text>
    </View>
  );
}

export default function RecipeCard({ recipe, onPress }: RecipeCardProps) {
  const content = (
    <>
      <Image source={{ uri: recipe.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {recipe.title}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.cookTime}>⏱️ {recipe.cookTime} min</Text>
          <DifficultyBadge difficulty={recipe.difficulty} />
        </View>
        <StarRating rating={recipe.rating} />
        <View style={styles.tags}>
          {recipe.tags.map((tag) => (
            <Tag key={tag} text={tag} variant="default" />
          ))}
        </View>
      </View>
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={styles.card}>{content}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  image: {
    height: 200,
    width: '100%',
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  cookTime: {
    fontSize: 14,
    color: '#666',
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 10,
  },
  stars: {
    fontSize: 16,
    color: '#FF9500',
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
