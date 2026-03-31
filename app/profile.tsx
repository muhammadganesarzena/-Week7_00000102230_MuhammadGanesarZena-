import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";
import styles from "../styles/AppStyles";

const images = {
  zena: require("../assets/images/zena.jpg"),
  rasya: require("../assets/images/rasya.jpg"),
  bagas: require("../assets/images/bagas.jpg"),
};

export default function Profile() {
  const { name, desc, image } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Title
          title={name as string}
          subtitle={desc as string}
          left={(props) => (
            <Avatar.Image
              {...props}
              source={images[image as keyof typeof images]}
            />
          )}
        />

        <Card.Content>
          <Text variant="bodyMedium">This is the profile page of {name}.</Text>
        </Card.Content>
      </Card>
    </View>
  );
}
