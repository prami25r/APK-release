import { FlatList, Text } from "react-native";
import CheckoutItemRow from "./checkoutitemrow";

export default function CheckoutList({ cart }: any) {
  const itemsArr = Object.values(cart.items ?? {});
  const addonsArr = Object.values(cart.addons ?? {});

  const grouped = itemsArr.map((item: any) => ({
    item,
    addons: addonsArr.filter((a: any) => a.subcategoryId === item.id),
  }));

  return (
    <FlatList
      data={grouped}
      renderItem={({ item }) => <CheckoutItemRow row={item} />}
      contentContainerStyle={{ paddingBottom: 20 }}
      ListEmptyComponent={
        <Text style={{ textAlign: "center", marginTop: 40, fontSize: 16 }}>
          Your cart is empty.
        </Text>
      }
    />
  );
}
