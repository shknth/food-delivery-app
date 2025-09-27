import { View, Text, ScrollView } from "react-native";
import React from "react";
import Categorycard from "./Categorycard";

const Categories = () => {
  return (
    <ScrollView
      contentContainerStyle={{
        paddingHorizontal: 15,
        paddingTop: 10,
      }}
      horizontal
      showsHorizontalScrollIndicator={false}
    >
      {/* Categorycard */}
      <Categorycard
        imgUrl="https://links.papareact.com/gn7"
        title="Testing 1"
      />
      <Categorycard
        imgUrl="https://links.papareact.com/gn7"
        title="Testing 2"
      />
      <Categorycard
        imgUrl="https://links.papareact.com/gn7"
        title="Testing 3"
      />
      <Categorycard
        imgUrl="https://links.papareact.com/gn7"
        title="Testing 4"
      />
      <Categorycard
        imgUrl="https://links.papareact.com/gn7"
        title="Testing 5"
      />
    </ScrollView>
  );
};

export default Categories;
