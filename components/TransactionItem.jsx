import { useStorage } from "@/store/storage";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useSQLiteContext } from "expo-sqlite";
import { toJalaali } from "jalaali-js";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
const TransactionItem = ({
  id,
  name,
  category,
  totalPrice,
  qty,
  unit,
  date,
  currentCategory,
}) => {
  const db = useSQLiteContext();
  const { removeTransaction } = useStorage();
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const persian = toJalaali(
      date.getFullYear(),
      date.getMonth() + 1,
      date.getDate()
    );
    return `${persian.jy}/${persian.jm}/${persian.jd}`;
  };
  //Only show current category items
  if (currentCategory !== "All" && category !== currentCategory) {
    return;
  }
  return (
    <View className="bg-slate-400 my-3 mx-4 rounded-xl p-5">
      <View className="flex-row-reverse justify-between items-center">
        {/* Details name , category */}
        <View className="justify-center items-end">
          <Text className="font-RubikMedium">{name}</Text>
          <Text className="font-RubikLight text-sm bg-cyan-400 rounded-3xl px-1 ">
            {category}
          </Text>
        </View>
        {/* Total Price  [qty,amount] */}
        <View className="justify-center items-center">
          <Text
            className={`font-RubikBold text-xl  ${totalPrice > 0 ? "text-green-400" : "text-red-500"}`}
          >
            {totalPrice} T
          </Text>
          {qty && unit ? (
            <View className="flex-row">
              <Text className="mr-1 font-RubikLight">{qty}</Text>
              <Text className="font-RubikLight"> {unit}</Text>
            </View>
          ) : null}
          <Text className="font-RubikLight">{formatDate(parseInt(date))}</Text>
        </View>

        {/* Delete Button */}
        <TouchableOpacity onPress={() => removeTransaction(db, id)}>
          <MaterialCommunityIcons
            name="delete-forever"
            size={24}
            color="black"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TransactionItem;

// TODOS :
// Empty List Render
// Category colors
