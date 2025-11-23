import { Pressable, Text, View } from "react-native";

type Props = {
  name: string;
  onPress: () => void;
};

export default function CategoryCard({ name, onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={{ 
        padding: 16, 
        backgroundColor: "#f2f2f2", 
        marginBottom:12,borderRadius: 8 }}>
      <Text style={{ fontSize: 18 }}>{name}</Text>
    </Pressable>
  );
}
