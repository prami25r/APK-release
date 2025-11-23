import { View, Text, StyleSheet } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { useDispatch } from "react-redux";
import { removeAddon } from "../redux/slices/cartslice";

export default function CheckoutAddonRow(props: any) {
  const addon = props?.addon ?? {};
  const dispatch = useDispatch();
  const safePrice = (v: any) => Number(v?.price || 0);
  const safeQty = (v: any) => Number(v?.qty || 0);

  return (
    <Swipeable
      renderRightActions={() => (
        <View style={styles.deleteContainer}>
          <Text style={styles.deleteText}>Delete</Text>
        </View>
      )}
      onSwipeableOpen={() =>
        addon?.id && dispatch(removeAddon({ id: addon.id }))
      }
    >
      <View style={styles.row}>
        <Text style={styles.text}>
          + {addon?.name ?? ""} x {safeQty(addon)}
        </Text>
        <Text style={styles.text}>
          ₹{safePrice(addon) * safeQty(addon)}
        </Text>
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
  row: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginLeft: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  text: {
    fontSize: 14,
  },
});
