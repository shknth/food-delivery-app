import { View, Text, ScrollView } from "react-native";
import React from "react";
import { ArrowRightIcon } from "react-native-heroicons/outline";
import RestaurantCard from "./RestaurantCard";

const FeaturedRow = ({ id, title, description }) => {
  return (
    <View>
      <View className="flex-row mt-4 items-center justify-between px-4">
        <Text className="font-bold text-lg">{title}</Text>
        <ArrowRightIcon color="#00CCBB" />
      </View>
      <Text className="text-xs text-gray-500 px-4">{description}</Text>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 15,
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
        className="pt-4"
      >
        {/* restrauntcards */}
        <RestaurantCard
          id={123}
          imgUrl="https://links.papareact.com/gn7"
          title="Yo! sushi"
          rating="4.5"
          genre="Japanese"
          address="123 Main st"
          short_description="this is the short description"
          dishes={[]}
          long={20}
          lat={30}
        />
        <RestaurantCard
          id={123}
          imgUrl="https://links.papareact.com/gn7"
          title="Yo! sushi"
          rating="4.5"
          genre="Japanese"
          address="123 Main st"
          short_description="this is the short description"
          dishes={[]}
          long={20}
          lat={30}
        />
        <RestaurantCard
          id={123}
          imgUrl="https://links.papareact.com/gn7"
          title="Yo! sushi"
          rating="4.5"
          genre="Japanese"
          address="123 Main st"
          short_description="this is the short description"
          dishes={[]}
          long={20}
          lat={30}
        />
        <RestaurantCard
          id={123}
          imgUrl="https://links.papareact.com/gn7"
          title="Yo! sushi"
          rating="4.5"
          genre="Japanese"
          address="123 Main st"
          short_description="this is the short description"
          dishes={[]}
          long={20}
          lat={30}
        />
      </ScrollView>
    </View>
  );
};

export default FeaturedRow;
