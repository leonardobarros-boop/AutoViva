import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Vehicle } from '../features/vehicles/types';
import { colors, spacing, typography } from '../theme';

type VehicleCardProps = {
  vehicle: Vehicle;
  onPress: () => void;
};

export function VehicleCard({ vehicle, onPress }: VehicleCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.icon}>
        <Text>🚗</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>
          {vehicle.brand} {vehicle.model}
        </Text>
        <Text style={styles.meta}>
          {vehicle.year} · {vehicle.mileage.toLocaleString('pt-PT')} km · {vehicle.fuel}
        </Text>
      </View>

      <Text style={styles.price}>
        {vehicle.price.toLocaleString('pt-PT', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
        })}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.72,
  },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    marginRight: spacing.sm,
  },
  content: {
    flex: 1,
    marginRight: spacing.sm,
  },
  name: {
    color: colors.text,
    fontFamily: typography.bold,
    fontSize: 16,
    marginBottom: 4,
  },
  meta: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 12,
  },
  price: {
    color: colors.primary,
    fontFamily: typography.bold,
    fontSize: 15,
  },
});
