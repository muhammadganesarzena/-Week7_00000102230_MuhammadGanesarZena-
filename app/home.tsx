import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Home Page</Text>

      <View style={{ marginBottom: 10 }}>
        <Button
          title="Go to Email Page"
          onPress={() => router.push("/email")}
        />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button
          title="Go to User List Page"
          onPress={() => router.push("/userList")}
        />
      </View>
    </View>
  );
}
