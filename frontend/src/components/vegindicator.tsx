import { View, StyleSheet } from "react-native";

type Props = {
  isVeg: boolean;
};

export default function VegIndicator({ isVeg }: Props) {
  return (
    <View
      style={[
        styles.dot,
        { backgroundColor: isVeg ? "green" : "red" }
      ]}
    />
  );
}

const styles = StyleSheet.create({
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
