import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import RecipeCard from '@/components/recipe-card';
import { RECIPES } from '@/constants/recipes';

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Recipes</ThemedText>
        <ThemedText type="default" style={styles.subtitle}>
          Tap a card to view details
        </ThemedText>
      </ThemedView>
      {RECIPES.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onPress={() => router.push({ pathname: '/recipe-modal', params: { id: recipe.id } })}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  container: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 20 },
  subtitle: { marginTop: 4, opacity: 0.8 },
});
