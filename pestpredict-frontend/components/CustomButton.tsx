import { Pressable, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import colors from '../constants/colors';

type Props = {
  title: string;
  icon?: keyof typeof MaterialIcons.glyphMap;
  onPress: () => void;
};

export default function CustomButton({ title, icon, onPress }: Props) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      {icon && (
        <MaterialIcons name={icon} size={22} color={colors.white} />
      )}
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 10,
    marginVertical: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
});
