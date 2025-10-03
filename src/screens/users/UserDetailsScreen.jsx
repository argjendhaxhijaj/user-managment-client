import { useState } from "react";
import { StyleSheet, View, Alert } from "react-native";
import { Card, Text, useTheme, Divider, Button, Snackbar, Portal } from "react-native-paper";
import InfoText from "../../components/form/InfoText";
import { useDispatch, useSelector } from "react-redux";
import EditUserDialog from "../../components/users/EditUserDialog";
import { updateUser, deleteUser } from "../../redux/usersSlice";
import { spacing } from "../../theme";

const UserDetailsScreen = ({ route, navigation }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { userId } = route.params;
  const user = useSelector((state) => state.users.users.find((u) => u.id === userId));
  const [editing, setEditing] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const handleSave = (updated) => {
    dispatch(updateUser(updated));
    setEditing(false);
    setSnackbarVisible(true);
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete User",
      `Are you sure you want to delete ${user?.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => { dispatch(deleteUser(userId)); navigation.goBack(); } },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleLarge">{user?.name}</Text>
          <InfoText prefix="Email" value={user?.email} />
          <InfoText prefix="Phone" value={user?.phone} />
          <InfoText prefix="Website" value={user?.website} />
          <Divider style={{ marginVertical: spacing.s }} />
          <Text variant="bodyMedium">Address: {user?.address?.street || "N/A"}, {user?.address?.city || "N/A"}</Text>
          <Text variant="bodyMedium">ID: {userId}</Text>
        </Card.Content>
        <Card.Actions style={{ justifyContent: "flex-end", paddingHorizontal: spacing.l, paddingBottom: spacing.l }}>
          <Button onPress={() => setEditing(true)} mode="contained" style={{ marginRight: spacing.s }}>Edit</Button>
          <Button onPress={handleDelete} mode="outlined">Delete</Button>
        </Card.Actions>
      </Card>
      <Portal>
        <EditUserDialog visible={editing} initialUser={user} onDismiss={() => setEditing(false)} onSave={handleSave} />
        <Snackbar visible={snackbarVisible} onDismiss={() => setSnackbarVisible(false)} duration={2000}>
          User updated successfully
        </Snackbar>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.l,
  },
  card: {
    borderRadius: 5,
  },
});

export default UserDetailsScreen;
