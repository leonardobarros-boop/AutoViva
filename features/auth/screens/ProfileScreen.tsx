import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { RootStackParamList } from '../../../navigation/types';
import { colors, spacing, typography } from '../../../theme';
import { useAuth } from '../AuthContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export function ProfileScreen({ navigation }: Props) {
  const { user, updatePassword, logout } = useAuth();
  const [newPassword, setNewPassword] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!user) return null;

  const save = () => {
    if (newPassword.length < 4) { setFeedback('A palavra-passe deve ter pelo menos 4 caracteres.'); setIsSuccess(false); return; }
    updatePassword(newPassword);
    setNewPassword('');
    setFeedback('Palavra-passe alterada com sucesso.');
    setIsSuccess(true);
  };

  const exit = () => { logout(); navigation.navigate('Home'); };

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{user.email[0].toUpperCase()}</Text>
      </View>
      <Text style={styles.email}>{user.email}</Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Alterar palavra-passe</Text>
        <TextInput value={newPassword} onChangeText={(v) => { setNewPassword(v); setFeedback(''); }} placeholder="Nova palavra-passe" placeholderTextColor={colors.muted} secureTextEntry style={styles.input} />
        {feedback ? <Text style={[styles.feedback, isSuccess && styles.success]}>{feedback}</Text> : null}
        <Pressable style={styles.saveButton} onPress={save}>
          <Text style={styles.saveText}>Guardar</Text>
        </Pressable>
      </View>
      <Pressable style={styles.logoutButton} onPress={exit}>
        <Text style={styles.logoutText}>Terminar sessão</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, backgroundColor: colors.background, alignItems: 'center', paddingTop: 48 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.md },
  avatarText: { color: colors.surface, fontFamily: typography.bold, fontSize: 30 },
  email: { color: colors.text, fontFamily: typography.semiBold, fontSize: 17, marginBottom: spacing.xl },
  section: { width: '100%', backgroundColor: colors.surface, borderRadius: 18, padding: spacing.lg, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.xl },
  sectionTitle: { color: colors.text, fontFamily: typography.bold, fontSize: 17, marginBottom: spacing.md },
  input: { backgroundColor: colors.background, borderColor: colors.border, borderWidth: 1, borderRadius: 13, padding: 14, color: colors.text, fontFamily: typography.regular, fontSize: 16, marginBottom: spacing.sm },
  feedback: { color: colors.danger, fontFamily: typography.medium, fontSize: 13, marginBottom: spacing.sm },
  success: { color: '#12B76A' },
  saveButton: { backgroundColor: colors.primary, borderRadius: 14, padding: 15, alignItems: 'center', marginTop: spacing.xs },
  saveText: { color: colors.surface, fontFamily: typography.bold, fontSize: 15 },
  logoutButton: { width: '100%', borderRadius: 14, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.danger },
  logoutText: { color: colors.danger, fontFamily: typography.bold, fontSize: 16 },
});
