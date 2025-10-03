import { ScrollView } from "react-native";
import { Dialog, Button } from "react-native-paper";
import UserForm from "../../screens/users/form/UserForm";

const EditUserDialog = ({ initialUser, visible, onDismiss, onSave }) => {
  return (
    <Dialog visible={visible} onDismiss={onDismiss}>
      <Dialog.Title>Edit User</Dialog.Title>
      <Dialog.ScrollArea>
        <ScrollView contentContainerStyle={{ paddingHorizontal: 24 }}>
          <UserForm initialUser={initialUser} onSubmit={(payload) => onSave(payload)} submitLabel="Save" />
        </ScrollView>
      </Dialog.ScrollArea>
      <Dialog.Actions>
        <Button onPress={onDismiss} mode="text">Cancel</Button>
      </Dialog.Actions>
    </Dialog>
  );
};

export default EditUserDialog;