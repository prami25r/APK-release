import React, { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { getSubcategories } from "../api/api";
import { SubCategory } from "../types/subcategory";
import SubcategoryCard from "../components/subcategorycard";
import { useNavigation, useRoute } from "@react-navigation/native";
import Cart from "../components/cart";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SubcategoryScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { id: categoryId } = route.params;
  const [data, setData] = useState<SubCategory[]>([]);
  const cart = useSelector((s: any) => s.cart.items);

  useEffect(() => {
    getSubcategories(categoryId).then(r => setData(r.data));
  }, []);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <Cart />,
    });
  }, []);

  const getQty = (id: number) => cart[id]?.qty || 0;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View
        style={{
          flex: 1, paddingHorizontal: 16, paddingTop: 45, backgroundColor: "transparent",
        }}
      >
        <FlatList
          data={data}
          contentContainerStyle={{ paddingTop: 30 }}
          renderItem={({ item }) => (
            <SubcategoryCard
              item={item}
              quantity={getQty(item.subcategory_id)}
              onPress={() =>
                navigation.navigate("AddOnPopup", { item })
              }
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
}
