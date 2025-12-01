import { useStorage } from "@/store/storage";
import Entypo from "@expo/vector-icons/Entypo";
import { Link } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { Storages, removeStorage, updateCurrentStorage } = useStorage();
  const db = useSQLiteContext();

  return (
    <SafeAreaView className="bg-salte-100 flex-1 relative">
      <View className="items-end ">
        <Text className="font-Lalezar text-4xl p-5">انبار های من</Text>
      </View>

      <ScrollView className="bg-slate-200">
        {Storages.length > 0 ? (
          Storages.map((storage) => (
            <View
              key={storage.id}
              className="bg-slate-400 my-3 mx-4 rounded-xl"
            >
              <Link href={"/" + storage.id} asChild>
                <TouchableOpacity
                  className="flex-row-reverse justify-between items-center p-5"
                  onPress={() => updateCurrentStorage(db, storage.id)}
                >
                  {/* Storage Info */}
                  <View className="flex-row justify-end items-center">
                    <Text
                      className={`font-RubikLight text-sm p-1 ${storage.type === "Personal" ? "bg-blue-500" : "bg-yellow-500"} rounded-3xl mr-2 `}
                    >
                      {storage.type}
                    </Text>
                    <Text className="font-RubikBold text-2xl">
                      {storage.name}
                    </Text>
                  </View>
                  {/* Edits */}
                  <View className="flex-row items-center justify-between">
                    <Link
                      href={{
                        pathname: "/editStorage",
                        params: {
                          id: storage.id,
                          name: storage.name,
                          storageType: storage.type,
                        },
                      }}
                      asChild
                    >
                      <TouchableOpacity
                        className="bg-slate-500 rounded-full mr-2 py-1 px-3"
                        onPress={() => {}}
                      >
                        <Entypo name="edit" size={18} color="cyan" />
                      </TouchableOpacity>
                    </Link>
                    <TouchableOpacity
                      className="bg-slate-500 rounded-full py-1 px-4"
                      onPress={() => removeStorage(db, storage.id)}
                    >
                      <Entypo name="trash" size={18} color="red" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              </Link>
            </View>
          ))
        ) : (
          // EMPTY LIST RENDER
          <View className="items-center justify-center pt-16 ">
            <Text className="font-Lalezar text-4xl p-5">
              لیست انبار ها خالی است !
            </Text>
            <Text className="font-RubikMedium text-2xl p-5">
              لطفا انبار جدید اضافه کنید
            </Text>
          </View>
        )}
      </ScrollView>
      <Link href={"/storageModal"} asChild>
        <TouchableOpacity className="bg-slate-600 absolute left-safe-offset-12 bottom-12 rounded-xl">
          <Entypo className="p-5" name="add-to-list" size={22} color="yellow" />
        </TouchableOpacity>
      </Link>
    </SafeAreaView>
  );
}
