import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SearchBar } from '../../../components/SearchBar';
import { VehicleCard } from '../../../components/VehicleCard';
import { RootStackParamList } from '../../../navigation/types';
import { colors, spacing, typography } from '../../../theme';
import { useVehicles } from '../VehicleContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Vehicles'>;

export function VehicleListScreen({ navigation }: Props) {
  const { vehicles } = useVehicles();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return vehicles.filter((v) =>
      `${v.brand} ${v.model}`.toLowerCase().includes(cleanQuery)
    );
  }, [vehicles, query]);

  useEffect(() => {
    navigation.setOptions({
      title: `Viaturas (${results.length})`,
    });
  }, [navigation, results.length]);

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChangeText={setQuery} />

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <VehicleCard
            vehicle={item}
            onPress={() => navigation.navigate('VehicleDetail', { vehicleId: item.id })}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Não encontrámos nenhuma viatura.</Text>
        }
      />

      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate('VehicleForm')}
      >
        <Text style={styles.fabText}>＋ Adicionar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.md,
    backgroundColor: colors.background,
  },
  list: {
    paddingBottom: 76,
  },
  empty: {
    color: colors.muted,
    fontFamily: typography.regular,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    backgroundColor: colors.primary,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    elevation: 3,
  },
  fabText: {
    color: colors.surface,
    fontFamily: typography.bold,
    fontSize: 15,
  },
});
