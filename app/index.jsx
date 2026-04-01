import { Link } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.heading}>Edit app/index.tsx to edit this screen13.</Text>
      <Link href={"/about"}>About</Link>

      {/* <Image
        source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMQxe24KRCrogzd0Q-wo3r30xLBwiVwqO4GA&s", }}
        style={{ width: 200, height: 100 }}
      /> */}

      {/* <Image
        source={require("@/assets/images/react-logo.png")}
        style={{ width: 100, height: 100 }}
      /> */}

    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // backgroundColor: "",
  },

  heading: {
    fontSize: 18,
    color: "blue"
  }
});