import { useEffect, useState, useMemo } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useTheme, Text, ActivityIndicator, Button } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";
import api from "../../api/axios";
import UserCard from "../../components/users/UserCard";
import { setUsers } from "../../redux/usersSlice";
import SearchBar from "../../components/Searchbar";
import Loading from "../../components/core/Loading";
import Error from "../../components/core/Error";


const UsersScreen = ({ navigation }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.users);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get("/users");
      dispatch(setUsers(res.data));
    } catch (err) {
      setError("Failed to load users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (users.length === 0) {
      fetchUsers();
    }
  }, []);

  const filteredUsers = useMemo(() => {
    if (!query) return users;
    const searchQuery = query.toLowerCase();
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchQuery) ||
        (user.email || "").toLowerCase().includes(searchQuery)
    );
  }, [users, query]);

if (loading) {
  return <Loading message="Loading users..." />;
}

if (error && users.length === 0) {
  return <Error message={error} onRetry={fetchUsers} />;
}


  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <SearchBar query={query} setQuery={setQuery} placeholder="Search by name or email" />
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UserCard user={item} navigation={navigation} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          query ? (
            <View style={styles.empty}>
              <Text variant="bodyMedium">Sorry, no results found.</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default UsersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  centered: {
    justifyContent: "center",
    alignItems: "center"
  },
  listContent: {
    paddingBottom: 16
  },
  empty: {
    paddingTop: 48,
    alignItems: "center"
  }
});