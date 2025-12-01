import TransactionItem from "@/components/TransactionItem";
import { useStorage } from "@/store/storage";
import React, { useState } from "react";
import {
  FlatList,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const StorageOverviewScreen = () => {
  //const { id } = useLocalSearchParams();
  const {
    currentStorage,
    currentTransactions,
    currentTransactionTotal,
    currentTransactionTotalByCategory,
    setTransactionsTotalByCategory,
    currentCategories,
  } = useStorage();
  const [currentCategory, setCurrentCategory] = useState("All");

  return (
    <SafeAreaView className="bg-slate-200 flex-1">
      {/* Header */}
      <View className="items-end">
        <Text className="font-Lalezar text-3xl p-5">{currentStorage.name}</Text>
      </View>
      {/* Detail Cards */}
      <View className="flex-row-reverse justify-around items-center pb-2">
        {/* Sum of Total Transactions Card */}
        <View className="items-center gap-2 p-5 bg-white rounded-md">
          <Text className="font-RubikBold text-2xl">موجودی کل</Text>
          <Text className="font-Rubik text-lg">
            {currentTransactionTotal}
            {" T"}
          </Text>
        </View>
        {/* Card 2 ? */}

        {currentCategory !== "All" ? (
          <View className="items-center gap-2 p-5 bg-white rounded-md">
            <Text className="font-RubikBold text-xl">موجودی دسته بندی</Text>
            <Text className="font-Rubik text-lg">
              {currentTransactionTotalByCategory}
              {" T"}
            </Text>
          </View>
        ) : null}
      </View>
      {/* Categories Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="flex-1 justify-center items-center"
        className="max-h-10 my-5"
      >
        <TouchableOpacity
          key={Math.random()}
          onPress={() => {
            setCurrentCategory("All");
            setTransactionsTotalByCategory();
          }}
        >
          <Text className="bg-slate-500 p-2 mx-2 rounded-2xl text-white font-Rubik min-w-20 text-center">
            All
          </Text>
        </TouchableOpacity>
        {currentCategories.map((c) => {
          return (
            <TouchableOpacity
              key={Math.random()}
              onPress={() => {
                setCurrentCategory(c.category);
                setTransactionsTotalByCategory(c.category);
              }}
            >
              <Text className="bg-slate-500 p-2 mx-2 rounded-2xl text-white font-Rubik min-w-20 text-center">
                {c.category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      {/* Transactions */}
      <FlatList
        data={currentTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TransactionItem
            id={item.id}
            name={item.name}
            category={item.category}
            totalPrice={item.totalPrice}
            qty={item.qty}
            unit={item.unit}
            date={item.date}
            currentCategory={currentCategory}
          />
        )}
        contentContainerClassName="p-1 bg-slate-200"
        ListEmptyComponent={() => (
          <View className="justify-center items-center pt-16">
            <Text className="font-Lalezar text-4xl p-5">
              لیست تراکنش ها خالی است !
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default StorageOverviewScreen;
