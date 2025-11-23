import { Pressable, Text, View } from "react-native";
import VegIndicator from "./vegindicator";
import BestsellerTag from "./bestsellertag";
import Counter from "./counter";
import { SubCategory } from "../types/subcategory";

type Props = {
  item: SubCategory;
  quantity: number;
  onPress: () => void;
  
};

export default function SubcategoryCard({ item, quantity, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={{ padding: 14, backgroundColor: "#fff", borderRadius: 8, 
    marginBottom: 10, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
      <View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <VegIndicator isVeg={item.is_veg} />
          <Text style={{ fontSize: 16, marginLeft: 8 }}>{item.name}</Text>
          {item.is_bestseller && <BestsellerTag />}
        </View>
        <Text style={{ marginTop: 4 }}>₹{item.price}</Text>
      </View>
    </Pressable>
  );
}
