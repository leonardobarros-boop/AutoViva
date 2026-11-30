import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { RootStackParamList } from '../../../navigation/types';
import { colors, spacing, typography } from '../../../theme';
import { useVehicles } from '../VehicleContext';
import { useAuth } from '../../auth/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { vehicles } = useVehicles();
  const { user } = useAuth();

  const highlighted = vehicles.filter((v) => v.featured).length;

  return (
    <View style={styles.container}>
      {/* Barra superior com logo e autenticação/perfil */}
      <View style={styles.topbar}>
        <Text style={styles.logo}>AUTOVIVA</Text>
        {user ? (
          <Pressable
            style={styles.avatar}
            onPress={() => navigation.navigate('Profile')}
          >
            <Text style={styles.avatarText}>{user.email[0].toUpperCase()}</Text>
          </Pressable>
        ) : (
          <Pressable
            style={styles.loginButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.loginText}>Entrar</Text>
          </Pressable>
        )}
      </View>

      {/* Cartão principal / Apresentação do stand */}
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>STAND DIGITAL</Text>
        <Text style={styles.title}>O seu próximo carro{'\n'}começa aqui.</Text>
        <Text style={styles.subtitle}>Um pequeno stand, uma escolha segura.</Text>
        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('Vehicles')}
        >
          <Text style={styles.buttonText}>Ver viaturas</Text>
        </Pressable>
      </View>

      {/* Indicadores / Estatísticas */}
      <View style={styles.stats}>
        <View>
          <Text style={styles.number}>{vehicles.length}</Text>
          <Text style={styles.label}>viaturas</Text>
        </View>
        <View style={styles.line} />
        <View>
          <Text style={styles.number}>{highlighted}</Text>
          <Text style={styles.label}>destaques</Text>
        </View>
      </View>

      <Text style={styles.note}>
        Os dados são apenas de demonstração e desaparecem ao fechar a aplicação.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  topbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  logo: {
    color: colors.text,
    fontFamily: typography.bold,
    letterSpacing: 1.4,
    fontSize: 15,
  },
  loginButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  loginText: {
    color: colors.primary,
    fontFamily: typography.bold,
    fontSize: 14,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: colors.surface,
    fontFamily: typography.bold,
    fontSize: 17,
  },
  hero: {
    backgroundColor: colors.dark,
    borderRadius: 28,
    padding: spacing.lg,
  },
  eyebrow: {
    color: '#9CC2FF',
    fontFamily: typography.bold,
    fontSize: 12,
    letterSpacing: 1.6,
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.surface,
    fontFamily: typography.bold,
    fontSize: 32,
    lineHeight: 39,
    marginBottom: spacing.sm,
  },
  subtitle: {
    color: '#D0D5DD',
    fontFamily: typography.regular,
    fontSize: 16,
    marginBottom: spacing.lg,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accent,
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 14,
  },
  buttonText: {
    color: colors.dark,
    fontFamily: typography.bold,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: spacing.lg,
    marginTop: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: 20,
  },
  number: {
    color: colors.primary,
    fontFamily: typography.bold,
    fontSize: 25,
    textAlign: 'center',
  },
  label: {
    color: colors.muted,
    fontFamily: typography.regular,
    marginTop: 3,
  },
  line: {
    height: 36,
    width: 1,
    backgroundColor: colors.border,
  },
  note: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: spacing.lg,
    paddingHorizontal: spacing.sm,
  },
});
