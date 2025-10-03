import { View, StyleSheet } from "react-native";
import { Text, Button, useTheme } from "react-native-paper";

const Error = ({ message = "Something went wrong", onRetry }) => {
  const theme = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text
        variant="bodyLarge"
        style={{ marginBottom: 16, color: theme.colors.error }}
      >
        {message}
      </Text>
      {onRetry && (
        <Button mode="contained" onPress={onRetry}>
          Retry
        </Button>
      )}
    </View>
  );
};

export default Error;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
});
