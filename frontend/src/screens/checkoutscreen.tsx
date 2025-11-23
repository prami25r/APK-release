import { View, Text } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import CheckoutList from "../components/checkoutlist";
import CheckoutTotal from "../components/checkouttotal";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CheckoutScreen() {
  const cart = useSelector((s: any) => s.cart);

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 16, paddingTop: 16, backgroundColor: "#e9e4e4ff" }}>
        <CheckoutList cart={cart} />
        <CheckoutTotal cart={cart} />
      </View>
    </GestureHandlerRootView>
    </SafeAreaView>
  );
}
