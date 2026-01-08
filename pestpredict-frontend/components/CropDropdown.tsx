import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import colors from "../constants/colors";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function CropDropdown({ value, onChange }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Crop</Text>
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={value}
          onValueChange={(itemValue) => onChange(itemValue)}
        >
          <Picker.Item label="Select crop" value="" />
          <Picker.Item label="Wheat" value="wheat" />
          <Picker.Item label="Rice" value="rice" />
          <Picker.Item label="Maize" value="maize" />
          <Picker.Item label="Onion" value="onion" />
          <Picker.Item label="Tomato" value="tomato" />
          <Picker.Item label="Potato" value="potato" />
        </Picker>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 6,
  },
  pickerWrapper: {
    backgroundColor: colors.white,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#ccc",
  },
});
