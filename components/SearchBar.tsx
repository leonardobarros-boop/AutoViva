import { StyleSheet, TextInput, View } from 'react-native';
import { colors, spacing, typography } from '../theme';

type SearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
};

export function SearchBar({ value, onChangeText }: SearchBarProps) {
  return (
    <View style={styles.box}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Pesquisar marca ou modelo"
        placeholderTextColor={colors.muted}
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderColor: colors.border,
    borderWidth: 1,
    marginBottom: spacing.md,
  },
  input: {
    color: colors.text,
    fontFamily: typography.regular,
    fontSize: 16,
    paddingHorizontal: spacing.md,
    paddingVertical: 13,
  },
});
