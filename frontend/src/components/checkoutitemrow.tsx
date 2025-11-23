import { View, Text, StyleSheet } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { useDispatch } from "react-redux";
import { removeItem, addItem } from "../redux/slices/cartslice";
import CheckoutAddonRow from "./checkoutaddonrow";
import Counter from "../components/counter";

export default function CheckoutItemRow({ row }: any) {
  const item = row?.item ?? {};
  const addons = Array.isArray(row?.addons) ? row.addons : [];
  const dispatch = useDispatch();
  const price = Number(item?.price || 0);
  const qty = Number(item?.qty || 0);

  return (
    <Swipeable
      renderRightActions={() => (
        <View style={styles.deleteContainer}>
          <Text style={styles.deleteText}>Delete</Text>
        </View>
      )}
      onSwipeableOpen={() => dispatch(removeItem({ id: item.id }))}
    >
      <View style={styles.container}>
        <View style={styles.row}>
          <Text style={styles.itemName}>{item?.name}</Text>
          <Text style={styles.itemPrice}>₹{price * qty}</Text>
        </View>

        <Counter
          value={qty}
          onIncrement={() => dispatch(addItem({ item }))}
          onDecrement={() => dispatch(removeItem({ id: item.id }))}
        />

        {addons.length > 0 && (
          <View style={styles.addonsContainer}>
            {addons.map((addon: any) => (
              <CheckoutAddonRow key={addon.id} addon={addon} />
            ))}
          </View>
        )}
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  deleteContainer: {
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    backgroundColor: "red",
  },
  deleteText: {
    color: "white",
  },
  container: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: "white",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "600",
  },
  addonsContainer: {
    marginTop: 10,
  },
});
