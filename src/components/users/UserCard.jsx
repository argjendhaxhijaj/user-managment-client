import  { useState } from "react";
import { StyleSheet, View, Alert } from "react-native";
import { Card, Text, IconButton, Portal, Snackbar, useTheme, Divider } from "react-native-paper";
import { useDispatch } from "react-redux";
import { deleteUser, updateUser } from "../../redux/usersSlice";

import EditUserDialog from "./EditUserDialog";
import { spacing } from "../../theme";
 

const UserCard = ({ user, navigation }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const handleDelete = () => {
    Alert.alert(
      "Delete User",
      `Are you sure you want to delete ${user.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => dispatch(deleteUser(user.id)) },
      ]
    );
  };

  const handleUpdate = (updatedUser) => {
    dispatch(updateUser(updatedUser));
    setEditing(false);
    setSnackbarVisible(true);
  };

  return (
    <>
      <Card style={styles.card} onPress={() => navigation.navigate("UserDetails", { userId: user.id })}>
        <Card.Content>
          <View style={styles.headerRow}>
            <Text variant="titleLarge" style={styles.name} numberOfLines={1}>{user.name}</Text>
            <View style={styles.inlineActions}>
              <IconButton icon="pencil" size={20} iconColor={theme.colors.primary} onPress={() => setEditing(true)} />
              <IconButton icon="delete" size={20} iconColor={theme.colors.error} onPress={handleDelete} />
            </View>
          </View>
          <Text variant="bodyMedium">{user.email}</Text>
          <Divider style={styles.divider} />
          <Text variant="bodyMedium">{user.company?.name}</Text>
        </Card.Content>
      </Card>

      <Portal>
        <EditUserDialog
          visible={editing}
          initialUser={user}
          onDismiss={() => setEditing(false)}
          onSave={handleUpdate}
        />
        <Snackbar
          visible={snackbarVisible}
          onDismiss={() => setSnackbarVisible(false)}
          duration={2000}
        >
          User updated successfully
        </Snackbar>
      </Portal>
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    borderRadius: 5,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    flex: 1,
    marginRight: 8,
  },
  inlineActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  divider: {
    marginVertical: spacing.s,
  },
});

export default UserCard;
