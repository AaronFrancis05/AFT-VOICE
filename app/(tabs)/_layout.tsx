import {Tabs} from "expo-router";
import {View,Text} from "react-native";

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    width: '100%',
                    height: '100%',
                    justifyContent: "center",
                    alignItems: "center"
                },
                tabBarStyle: {
                    backgroundColor: '#0f0D23',
                    borderRadius: 50,
                    marginHorizontal: 20,
                    marginBottom: 36,
                    height: 60,
                    position: "absolute",
                    overflow: "hidden",
                    borderColor: "#0f0D23",

                }
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "index",
                    tabBarIcon: ({focused}) => (
                        <View>
                            <Text className={"text-white"}> Home</Text>
                        </View>
                    )
                }}
            />
            <Tabs.Screen
                name="detect"
                options={{
                    title: "Detect",
                    tabBarIcon: ({focused}) => (
                        <View>
                            <Text className={"text-white"}> Detect</Text>
                        </View>
                    )
                }}
            />
        </Tabs>
    );
}
