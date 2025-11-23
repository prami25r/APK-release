import { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import { getCategories } from "../api/api";
import CategoryCard from "../components/categorycard";
import { Category } from "../types/category";
import { useNavigation } from "@react-navigation/native";
import Cart from "../components/cart";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [data, setData] = useState<Category[]>([]);
  const navigation = useNavigation<any>();

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => <Cart />,
    });
  }, []);

  useEffect(() => { getCategories().then(r => setData(r.data));
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <View
      style={{
        flex: 1,paddingHorizontal: 16,paddingTop: 45,
        backgroundColor: "#e9e4e4ff",
      }}
    >
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <CategoryCard
            name={item.name}
            onPress={() => navigation.navigate("Subcategory", { id: item.category_id })}
          />
        )}
        contentContainerStyle={{ paddingBottom: 45 }}
      />
    </View>
    </SafeAreaView>
  );
}
