import { useStorage } from "@/store/storage";
import { useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const NewItemScreen = () => {
  const db = useSQLiteContext();

  const router = useRouter();
  const { addTransaction } = useStorage();
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [unit, setUnit] = useState("");
  const [total, setTotal] = useState("");
  const [type, setType] = useState("Personal");

  const handleSave = (sign) => {
    console.log("clicked");
    const convertedTotal = parseInt(conv2EnNum(total));
    if (name.trim() !== "" && type.trim() !== "" && total.trim() !== "") {
      addTransaction(db, {
        name: name.trim(),
        category: type,
        qty: parseInt(qty),
        unit: unit.trim(),
        totalPrice: convertedTotal * sign,
        // totalPrice: parseInt(total) * sign,
        date: Date.now(),
      });
      setName("");
      setQty("");
      setUnit("");
      setType("");
      setTotal("");

      router.back();
    } else {
      Alert.alert("Empty Fields", "please fill the Bordered fields.", [
        {
          text: "Cancel",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        { text: "OK", onPress: () => console.log("OK Pressed") },
      ]);
    }
  };
  const handleCancel = () => {
    setName("");
    setQty("");
    setUnit("");
    setType("");
    setTotal("");
    router.back();
  };
  // Convert Persian Numbers to ENG
  function conv2EnNum(str) {
    return (
      parseFloat(
        str
          .replace(/[٠١٢٣٤٥٦٧٨٩]/g, function (d) {
            return d.charCodeAt(0) - 1632;
          }) // Convert Arabic numbers
          .replace(/[۰۱۲۳۴۵۶۷۸۹]/g, function (d) {
            return d.charCodeAt(0) - 1776;
          }) // Convert Persian numbers
      ) * 1
    );
  }
  return (
    <SafeAreaView>
      <KeyboardAvoidingView behavior="height">
        <ScrollView>
          <View className="items-end p-5">
            <Text className="p-5 font-Lalezar text-4xl ">
              ایجاد تراکنش جدید
            </Text>
            {/* Name */}
            <Text className="font-RubikMedium text-2xl mt-8 mb-4 mr-8">
              نام تراکنش / کالا
            </Text>
            <TextInput
              className="h-14 w-5/6 bg-slate-300  text-end mr-11 font-Rubik text-xl rounded-lg border-2 border-slate-600"
              placeholder=""
              value={name}
              onChangeText={setName}
            />
            {/* Category */}
            <Text className="font-RubikMedium text-2xl mt-5 mb-4 mr-8">
              دسته بندی
            </Text>
            {/* Select Type */}
            <View className="flex-row items-center justify-center w-full">
              <TouchableOpacity
                className={`${type === "Personal" ? "bg-slate-500" : "bg-slate-300"}  p-4 rounded-lg mx-4`}
                onPress={() => setType("Personal")}
              >
                <Text className="text-lg font-RubikMedium">شخصی</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className={`${type === "Bussines" ? "bg-slate-500" : "bg-slate-300"}  p-4 rounded-lg `}
                onPress={() => setType("Bussines")}
              >
                <Text className="text-lg font-RubikMedium">اداری</Text>
              </TouchableOpacity>
            </View>
            {/* Qty */}
            <Text className="font-RubikMedium text-2xl mt-5 mb-4 mr-8">
              تعداد
            </Text>
            <TextInput
              className="h-14 w-5/6 bg-slate-300  text-end mr-11 font-Rubik text-xl rounded-lg"
              placeholder=""
              value={qty}
              onChangeText={setQty}
            />
            {/* Unit */}
            <Text className="font-RubikMedium text-2xl mt-5 mb-4 mr-8">
              واحد شمارش
            </Text>
            <TextInput
              className="h-14 w-5/6 bg-slate-300  text-end mr-11 font-Rubik text-xl rounded-lg"
              placeholder=""
              value={unit}
              onChangeText={setUnit}
            />
            {/* Total Price */}
            <Text className="font-RubikMedium text-2xl mt-5 mb-4 mr-8">
              مبلغ کل
            </Text>
            <TextInput
              className="h-14 w-5/6 bg-slate-300  text-end mr-11 font-Rubik text-xl rounded-lg border-2 border-slate-600"
              placeholder=""
              value={total}
              onChangeText={setTotal}
            />
            {/* Buttons */}
            <View className="flex-row items-center justify-center w-full mt-8 gap-4">
              <TouchableOpacity
                className="bg-red-500 p-4 rounded-lg "
                onPress={() => handleSave(-1)}
              >
                <Text className="text-lg font-RubikMedium">پرداخت</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="bg-green-500 p-4 rounded-lg "
                onPress={() => handleSave(1)}
              >
                <Text className="text-lg font-RubikMedium">دریافت</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="bg-orange-500 p-4 rounded-lg "
                onPress={handleCancel}
              >
                <Text className="text-lg font-RubikMedium">Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default NewItemScreen;
