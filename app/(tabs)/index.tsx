import { Text, View } from "react-native";
import '@/global.css'
import {SafeAreaView} from "react-native-safe-area-context";

export default function Index() {
  return (
      <SafeAreaView
          className={""}
      >
        <Text className={"text-orange-500"}>Home</Text>
      </SafeAreaView>
  );
}
