import {SplashScreen, Stack} from "expo-router";
import "@/global.css"
import {useFonts} from "expo-font";
import {useEffect} from "react";

export default function RootLayout() {

  const [fontsLoaded]= useFonts(
      {
        "Ubuntu-Regular":require("../assets/fonts/Ubuntu-Regular.ttf"),
        "Ubuntu-Bold":require("../assets/fonts/Ubuntu-Bold.ttf"),
        "Ubuntu-BoldItalic":require("../assets/fonts/Ubuntu-BoldItalic.ttf"),
        "Ubuntu-Light":require("../assets/fonts/Ubuntu-Light.ttf"),
        "Ubuntu-LightItalic":require("../assets/fonts/Ubuntu-Light.ttf"),
        "Ubuntu-Medium":require("../assets/fonts/Ubuntu-Medium.ttf"),
        "Ubuntu-MediumItalic":require("../assets/fonts/Ubuntu-MediumItalic.ttf")
        });

  useEffect(()=>{
    if(fontsLoaded){
      SplashScreen.hideAsync();
    }
  },[fontsLoaded])
  if(!fontsLoaded) return null;
  return <Stack>
    <Stack.Screen name="(auth)" options={{headerShown:false}} />
    <Stack.Screen name="(tabs)" options={{headerShown:false}} />
    <Stack.Screen name="analytics/[id]" options={{headerShown:false}} />
  </Stack>;
}
