import { Text } from "react-native-paper";

const InfoText = ({ prefix, value }) => {
  return (
    <Text variant="bodyMedium">
      {prefix}: {value ?? '-'}
    </Text>
  );
};

export default InfoText;