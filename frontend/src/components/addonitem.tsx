import { Text, View } from "react-native";
import Counter from "../components/counter";
import { AddOn } from "../types/addon";

type Props = {
  item: AddOn;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
};

export default function AddonItem({ item, quantity, onIncrement, onDecrement }: Props) {
  return (
    <View style={{ padding: 12, backgroundColor: "#fff", borderRadius: 8, marginBottom: 10, 
    flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      <View>
        <Text style={{ fontSize: 15 }}>{item.name}</Text>
        <Text style={{ marginTop: 4 }}>₹{item.price}</Text>
      </View>
      <Counter value={quantity} onIncrement={onIncrement} onDecrement={onDecrement} />
    </View>
  );
}
