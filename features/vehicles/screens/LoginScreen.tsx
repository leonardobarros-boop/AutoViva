import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { RootStackParamList } from '../../../navigation/types';
import { colors, spacing, typography } from '../../../theme';
import { useAuth } from '../../auth/AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const enter = () => {
    if (!email.includes('@') || password.length < 4) {
      setMessage('Introduza um email válido e uma palavra-passe com pelo menos 4 caracteres.');
      return;
    }
    login(email, password);
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>AV</Text>
      </View>

      <Text style={styles.title}>Bem-vindo de volta</Text>
      <Text style={styles.subtitle}>Entre para gerir as viaturas do stand.</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          setMessage('');
        }}
        placeholder="nome@autoviva.pt"
        placeholderTextColor={colors.muted}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      <Text style={styles.label}>Palavra-passe</Text>
      <TextInput
        value={password}
        onChangeText={(value) => {
          setPassword(value);
          setMessage('');
        }}
        placeholder="••••••••"
        placeholderTextColor={colors.muted}
        secureTextEntry
        style={styles.input}
      />

      {message ? <Text style={styles.error}>{message}</Text> : null}

      <Pressable style={styles.button} onPress={enter}>
        <Text style={styles.buttonText}>Entrar</Text>
      </Pressable>

      <Text style={styles.note}>
        Login demonstrativo. Nenhuma conta ou dado é guardado.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: colors.background,
    justifyContent: 'center',
  },
  badge: {
    width: 58,
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.dark,
    marginBottom: spacing.lg,
  },
  badgeText: {
    color: colors.accent,
    fontFamily: typography.bold,
    fontSize: 20,
  },
  title: {
    color: colors.text,
    fontFamily: typography.bold,
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: colors.muted,
    fontFamily: typography.regular,
    lineHeight: 21,
    marginBottom: spacing.xl,
  },
  label: {
    color: colors.text,
    fontFamily: typography.semiBold,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 13,
    padding: 14,
    color: colors.text,
    fontFamily: typography.regular,
    fontSize: 16,
    marginBottom: spacing.md,
  },
  error: {
    color: colors.danger,
    fontFamily: typography.medium,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: spacing.sm,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  buttonText: {
    color: colors.surface,
    fontFamily: typography.bold,
    fontSize: 16,
  },
  note: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
