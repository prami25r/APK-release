import { View, Text, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { ShoppingCart } from "lucide-react-native";
export default function Cart() {
  const navigation = useNavigation<any>();

  const cartItems = useSelector((s: any) => s.cart.items || {});
  const addonItems = useSelector((s: any) => s.cart.addons || {});

   const getTotalQty = (obj: any) => Object.values(obj).reduce((sum: number, item: any) => sum + (item.qty ?? 0), 0);
   const totalCount = getTotalQty(cartItems) + getTotalQty(addonItems);

  return (
    <Pressable onPress={() => navigation.navigate("Checkout")} style={{ marginRight: 16 }}>
      <View style={{ position: "relative" }}>
        <ShoppingCart size={24} color="black" />
      </View>
    </Pressable>
  );
}
