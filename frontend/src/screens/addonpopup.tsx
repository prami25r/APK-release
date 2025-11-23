import { useEffect, useState } from "react";
import { View, FlatList, Pressable, Text, StyleSheet } from "react-native";
import { getAddons } from "../api/api";
import AddonItem from "../components/addonitem";
import { AddOn } from "../types/addon";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { addAddon, removeAddon, addItem, removeItem } from "../redux/slices/cartslice";
import Counter from "../components/counter";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AddOnPopup() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { item } = route.params;
  const subcategoryId = item.subcategory_id;
  const [data, setData] = useState<AddOn[]>([]);
  const cartItems = useSelector((s: any) => s.cart.items);
  const cartAddons = useSelector((s: any) => s.cart.addons);
  const dispatch = useDispatch();

  useEffect(() => {
    getAddons(subcategoryId).then(r => setData(r.data));
  }, []);

  const getItemQty = () => cartItems[subcategoryId]?.qty || 0;
  const getAddonQty = (id: number) => cartAddons[id]?.qty || 0;

  const convertMainItem = () => ({
    id: item.subcategory_id,
    name: item.name,
    price: Number(item.price),
    qty: 1,
  });

  const convertToAddonItem = (addon: AddOn) => ({
    id: addon.addon_id,
    name: addon.name,
    price: Number(addon.price),
    qty: 1,
    subcategoryId,
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          
          <Pressable onPress={() => navigation.goBack()} style={styles.closeBtn}>
            <Text style={styles.closeText}>×</Text>
          </Pressable>

          <View style={styles.quantitySection}>
            <Text style={styles.quantityTitle}>Quantity</Text>

            <Counter
              value={getItemQty()}
              onIncrement={() => dispatch(addItem({ item: convertMainItem() }))}
              onDecrement={() => dispatch(removeItem({ id: subcategoryId }))}
            />
          </View>

          <FlatList
            data={data}
            renderItem={({ item }) => (
              <AddonItem
                item={item}
                quantity={getAddonQty(item.addon_id)}
                onIncrement={() => dispatch(addAddon({ item: convertToAddonItem(item) }))}
                onDecrement={() => dispatch(removeAddon({ id: item.addon_id }))}
              />
            )}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    padding: 20,
  },
  container: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    maxHeight: "75%",
  },
  closeBtn: {
    position: "absolute",
    right: 15,
    top: 4,
    zIndex: 20,
  },
  closeText: {
    fontSize: 24,
  },
  quantitySection: {
    marginBottom: 20,
    alignItems: "center",
  },
  quantityTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
});
