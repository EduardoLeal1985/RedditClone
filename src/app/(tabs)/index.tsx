import { View, Text, Image } from "react-native";
import posts from "../../../assets/data/posts.json";
export default function HomeScreen() {
  const post = posts[0];
  return (
    <View>
      <View style={{ flexDirection: "row", gap: 10 }}>
        <Image
          source={{ uri: post.group.image }}
          style={{ width: 20, height: 20, borderRadius: 10 }}
        />
        <Text>{post.group.name}</Text>
        <Text>{post.created_at}</Text>
      </View>
    </View>
  );
}
