import React, { useState } from "react";
import { View, Text, Image, StyleSheet, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import Button from "../components/Button";

export default function HomeScreen({ navigation }) {
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const uploadToAPI = async () => {
    if (!image) {
      Alert.alert("Please take a photo first");
      return;
    }

    let data = new FormData();
    data.append("file", {
      uri: image,
      name: "image.jpg",
      type: "image/jpg",
    });

    let response = await fetch("http://YOUR_BACKEND_IP/predict", {
      method: "POST",
      body: data,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    let result = await response.json();

    navigation.navigate("Result", { disease: result.disease });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌴 Arecanut Disease Detector</Text>

      <Button title="Take Photo" onPress={pickImage} />

      {image && <Image source={{ uri: image }} style={styles.img} />}

      <Button title="Detect Disease" onPress={uploadToAPI} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  img: { width: "100%", height: 300, marginVertical: 20, borderRadius: 10 },
});
