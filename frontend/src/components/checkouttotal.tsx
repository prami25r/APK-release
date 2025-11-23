import { View, Text, Pressable, StyleSheet } from "react-native";
import { useDispatch } from "react-redux";
import { clearCart } from "../redux/slices/cartslice";

export default function CheckoutTotal({ cart }: any) {
  const dispatch = useDispatch();

  const itemsArr = Object.values(cart.items ?? {});
  const addonsArr = Object.values(cart.addons ?? {});
  const grouped = itemsArr.map((item: any) => ({
    item,
    addons: addonsArr.filter((a: any) => a.subcategoryId === item.id),
  }));

  const total = grouped.reduce((sum: number, g: any) => {
    const itemTotal = (g.item.price || 0) * (g.item.qty || 0);

    const addonsTotal = g.addons.reduce(
      (s: number, a: any) => s + (a.price || 0) * (a.qty || 0),
      0
    );

    return sum + itemTotal + addonsTotal;
  }, 0);

  return (
    <View>
      <Text style={styles.totalText}>
        Total: ₹{total}
      </Text>
      <View style={styles.row}>
        <Pressable
          onPress={() => dispatch(clearCart())}
          style={styles.clearButton}
        >
          <Text style={styles.clearButtonText}>Clear Cart</Text>
        </Pressable>

        <Pressable style={styles.placeButton}>
          <Text style={styles.placeButtonText}>Place Order</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  totalText: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  clearButton: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingVertical: 14,
    borderRadius: 10,
  },
  clearButtonText: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
  },
  placeButton: {
    flex: 1,
    backgroundColor: "black",
    paddingVertical: 14,
    borderRadius: 10,
  },
  placeButtonText: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
    color: "white",
  },
});
