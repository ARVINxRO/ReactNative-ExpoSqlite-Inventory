import { useStorage } from "@/store/storage";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EditStorageScreen = () => {
  const db = useSQLiteContext();

  const { id, name, storageType } = useLocalSearchParams();
  const router = useRouter();
  const { updateStorage } = useStorage();
  const [input, setInput] = useState(name);
  const [type, setType] = useState(storageType);

  const handleSave = () => {
    if (input.trim() !== "") {
      updateStorage(db, id, input.trim(), type);
      setInput("");
      //   router.replace("/");
      router.dismissAll();
    }
  };
  const handleCancel = () => {};
  return (
    <SafeAreaView>
      <View className="items-end p-5">
        <Text className="p-5 font-Lalezar text-4xl ">ویرایش انبار </Text>
        <Text className="font-RubikMedium text-2xl mt-10 mb-4 mr-8">
          {" "}
          نام انبار
        </Text>
        <TextInput
          className="h-14 w-5/6 bg-slate-300  text-end mr-11 font-Rubik text-xl rounded-lg"
          placeholder=""
          value={input}
          onChangeText={setInput}
        />
        <Text className="font-RubikMedium text-2xl mt-10 mb-4 mr-8">
          {" "}
          نوع انبار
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
        {/* Buttons */}
        <View className="flex-row items-center justify-center w-full mt-40">
          <TouchableOpacity
            className="bg-green-500 p-4 rounded-lg mx-4"
            onPress={handleSave}
          >
            <Text className="text-lg font-RubikMedium">Update</Text>
          </TouchableOpacity>
          <Link href={"/"} asChild>
            <TouchableOpacity
              className="bg-red-500 p-4 rounded-lg "
              onPress={handleCancel}
            >
              <Text className="text-lg font-RubikMedium">Cancel</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default EditStorageScreen;
