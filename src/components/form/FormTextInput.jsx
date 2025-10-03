import { TextInput, HelperText } from "react-native-paper";
import { StyleSheet } from "react-native";
import { spacing } from "../../theme";

const FormTextInput = ({
  label,
  value,
  onChangeText,
  onBlur,
  error,
  helperText,
  ...rest
}) => {
  return (
    <>
      <TextInput
        label={label}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        mode="outlined"
        style={styles.input}
        error={!!error}
        {...rest}
      />
      {error ? <HelperText type="error">{helperText}</HelperText> : null}
    </>
  );
};

const styles = StyleSheet.create({
  input: {
    marginBottom: spacing.s,
  },
});

export default FormTextInput;


