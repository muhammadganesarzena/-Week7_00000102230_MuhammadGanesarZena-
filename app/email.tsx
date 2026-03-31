import React, { useEffect } from "react";
import { FlatList, View } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

import styles from "../styles/AppStyles";
import data from "./data.json";

const images = {
  zena: require("../assets/images/zena.jpg"),
  rasya: require("../assets/images/rasya.jpg"),
  bagas: require("../assets/images/bagas.jpg"),
};

const AnimatedItem = ({ item, index }) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);
  const scale = useSharedValue(0.9);

  useEffect(() => {
    opacity.value = withDelay(index * 300, withTiming(1, { duration: 500 }));
    translateY.value = withDelay(index * 300, withTiming(0, { duration: 500 }));
    scale.value = withDelay(index * 300, withTiming(1, { duration: 500 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Card style={styles.card} mode="elevated">
        <Card.Title
          title={item.title}
          subtitle={item.desc}
          left={(props) => (
            <Avatar.Image
              {...props}
              source={images[item.image as keyof typeof images]}
            />
          )}
        />

        <Card.Content>
          <Text variant="bodyMedium">Email: {item.email}</Text>
        </Card.Content>
      </Card>
    </Animated.View>
  );
};

export default function Email() {
  return (
    <View style={styles.container}>
      <Text style={styles.header} variant="headlineMedium">
        Email List
      </Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <AnimatedItem item={item} index={index} />
        )}
      />
    </View>
  );
}
