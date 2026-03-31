import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, FlatList, View } from "react-native";
import { Avatar, Button, Card, Text } from "react-native-paper";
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

const AnimatedItem = ({ item, index, isFollowed, handleFollow, router }) => {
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

        <Card.Actions>
          <Button
            mode="contained"
            onPress={() =>
              router.push({
                pathname: "/profile",
                params: {
                  name: item.title,
                  desc: item.desc,
                  image: item.image,
                },
              })
            }
          >
            Detail
          </Button>

          <Button
            mode={isFollowed ? "contained" : "outlined"}
            icon={isFollowed ? "check" : "account-plus"}
            disabled={isFollowed}
            onPress={() => handleFollow(item.id, item.title)}
          >
            {isFollowed ? "Followed" : "Follow"}
          </Button>
        </Card.Actions>
      </Card>
    </Animated.View>
  );
};

export default function UserList() {
  const router = useRouter();
  const [followedUsers, setFollowedUsers] = useState<number[]>([]);

  const handleFollow = (id: number, name: string) => {
    setFollowedUsers([...followedUsers, id]);
    Alert.alert("Success", `${name} sudah di-follow ✅`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header} variant="headlineMedium">
        User List
      </Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => {
          const isFollowed = followedUsers.includes(item.id);

          return (
            <AnimatedItem
              item={item}
              index={index}
              isFollowed={isFollowed}
              handleFollow={handleFollow}
              router={router}
            />
          );
        }}
      />
    </View>
  );
}
