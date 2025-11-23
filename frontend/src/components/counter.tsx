import { Pressable, Text, View } from "react-native";

type Props = {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
};

export default function Counter({ value, onIncrement, onDecrement }: Props) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Pressable onPress={onDecrement} style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: "#ffdddd", 
        alignItems: "center", justifyContent: "center" }}>
        <Text>-</Text>
      </Pressable>
      <Text style={{ marginHorizontal: 10 }}>{value}</Text>
      <Pressable onPress={onIncrement} style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: "#ddffdd", 
        alignItems: "center", justifyContent: "center" }}>
        <Text>+</Text>
      </Pressable>
    </View>
  );
}
