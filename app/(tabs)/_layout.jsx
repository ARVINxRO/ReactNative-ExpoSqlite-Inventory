import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";

export default function StorageTabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="[id]"
        options={{
          headerShown: false,
          title: "Storage",
          tabBarIcon: ({ size, focused }) => (
            <MaterialIcons
              name={focused ? "bookmark" : "bookmark-outline"}
              size={size}
              color="black"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="newItem"
        options={{
          headerShown: false,
          title: "Add",
          tabBarIcon: ({ size, focused }) => (
            <MaterialIcons
              name={focused ? "add-circle" : "add-circle-outline"}
              size={size}
              color="black"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="chart"
        options={{
          headerShown: false,
          tabBarIcon: ({ size, focused }) => (
            <MaterialIcons
              name={focused ? "insert-chart" : "insert-chart-outlined"}
              size={size}
              color="black"
            />
          ),
        }}
      />
    </Tabs>
  );
}
