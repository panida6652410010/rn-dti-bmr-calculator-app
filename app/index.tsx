import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/bmr");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={[styles.container]}>
      <Image
        source={require("../assets/images/calculatoricon.png")}
        style={styles.imgLogo}
      />
      <Text style={styles.appName}>BMR Calculatorกก</Text>
      <ActivityIndicator size="large" color="lightgreen" />
      <ActivityIndicator size="large" color="white" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "blue",
  },
  imgLogo: {
    width: 100,
    height: 100,
  },
  appName: {
    marginTop: 50,
    fontSize: 30,
    fontWeight: "bold",
    color: "black",
  },
});
