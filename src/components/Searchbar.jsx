
import { Searchbar } from "react-native-paper";

const SearchBar = ({ query, setQuery, placeholder }) => {
  return (
    <Searchbar
      placeholder={placeholder}
      onChangeText={setQuery}
      value={query}
      style={{ marginBottom: 10, borderRadius: 8 }}
    />
  );
};

export default SearchBar;
