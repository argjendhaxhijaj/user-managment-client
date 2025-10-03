import { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Button, useTheme, Portal, Dialog, Text } from "react-native-paper";
import { useDispatch } from "react-redux";
import { addUser } from "../../redux/usersSlice";
import { spacing } from "../../theme";
import UserForm from "./form/UserForm";
import { ScrollView } from "react-native-gesture-handler";
 

const AddUserScreen = ({ navigation }) => {
  const theme = useTheme();
  const [successVisible, setSuccessVisible] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = (payload, { resetForm }) => {
    dispatch(addUser(payload));
    resetForm();
    setSuccessVisible(true);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <UserForm onSubmit={handleSubmit} submitLabel="Add User" />

      <Portal>
        <Dialog visible={successVisible} onDismiss={() => setSuccessVisible(false)}>
          <Dialog.Title>User added</Dialog.Title>
          <Dialog.Content>
            <Text>New user has been added successfully.</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => { setSuccessVisible(false); navigation.navigate("UsersTab"); }}>
              OK
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.l,
  },
  input: {
    marginBottom: spacing.s,
  },
});

export default AddUserScreen;
