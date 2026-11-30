import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../../../navigation/types';
import { colors, spacing, typography } from '../../../theme';
import { useVehicles } from '../VehicleContext';

type Props = NativeStackScreenProps<RootStackParamList, 'VehicleDetail'>;

export function VehicleDetailScreen({ navigation, route }: Props) {
  const { getVehicle, deleteVehicle } = useVehicles();
  const vehicle = getVehicle(route.params.vehicleId);

  if (!vehicle) {
    return (
      <View style={styles.center}>
        <Text>Esta viatura já não existe.</Text>
      </View>
    );
  }

  const remove = () => {
    Alert.alert(
      'Eliminar viatura',
      `Pretende eliminar o ${vehicle.brand} ${vehicle.model}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => {
            deleteVehicle(vehicle.id);
            navigation.navigate('Vehicles');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.car}>🚗</Text>
      </View>

      <Text style={styles.brand}>{vehicle.brand}</Text>
      <Text style={styles.model}>{vehicle.model}</Text>
      <Text style={styles.price}>
        {vehicle.price.toLocaleString('pt-PT', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
        })}
      </Text>

      <View style={styles.details}>
        <Detail label="Ano" value={String(vehicle.year)} />
        <Detail
          label="Quilómetros"
          value={`${vehicle.mileage.toLocaleString('pt-PT')} km`}
        />
        <Detail label="Combustível" value={vehicle.fuel} />
      </View>

      <Pressable
        style={styles.edit}
        onPress={() => navigation.navigate('VehicleForm', { vehicleId: vehicle.id })}
      >
        <Text style={styles.editText}>Editar viatura</Text>
      </Pressable>

      <Pressable style={styles.delete} onPress={remove}>
        <Text style={styles.deleteText}>Eliminar</Text>
      </Pressable>
    </View>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detail}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  banner: {
    height: 145,
    borderRadius: 24,
    backgroundColor: colors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  car: {
    fontSize: 68,
  },
  brand: {
    color: colors.muted,
    fontFamily: typography.semiBold,
    fontSize: 15,
  },
  model: {
    color: colors.text,
    fontFamily: typography.bold,
    fontSize: 28,
    marginTop: 2,
  },
  price: {
    color: colors.primary,
    fontFamily: typography.bold,
    fontSize: 24,
    marginTop: spacing.sm,
  },
  details: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    marginTop: spacing.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  detail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  detailLabel: {
    color: colors.muted,
    fontFamily: typography.regular,
  },
  detailValue: {
    color: colors.text,
    fontFamily: typography.semiBold,
  },
  edit: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    padding: 15,
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  editText: {
    color: colors.surface,
    fontFamily: typography.bold,
  },
  delete: {
    padding: 15,
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  deleteText: {
    color: colors.danger,
    fontFamily: typography.semiBold,
  },
});
