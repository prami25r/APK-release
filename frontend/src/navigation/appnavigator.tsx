import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from "../screens/splashscreen";
import HomeScreen from "../screens/homescreen";
import SubcategoryScreen from "../screens/subcategoryscreen";
import AddOnPopup from "../screens/addonpopup";
import CheckoutScreen from "../screens/checkoutscreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: true, title: "Category" }} />
        <Stack.Screen name="Subcategory" component={SubcategoryScreen} options={{ title: "Menu" }} />
        <Stack.Screen name="AddOnPopup" component={AddOnPopup}  options={{presentation: "transparentModal", headerShown: false,
            contentStyle: { backgroundColor: "transparent" },}}/>
        <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: "Checkout" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
