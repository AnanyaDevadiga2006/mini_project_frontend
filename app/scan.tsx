// app/scan.native.tsx
import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TextComponent,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { CameraView, Camera } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { loadTensorflowModel, TensorflowModel } from "react-native-fast-tflite";
import { Skia, ColorType, AlphaType } from "@shopify/react-native-skia";

// -----------------------------------------------------------------
// CONFIG
// -----------------------------------------------------------------
const MODEL_INPUT_SIZE = 224;
const MODEL_CHANNELS = 3; // BGR (to match OpenCV)

const CLASSES = [
  "Healthy_Leaf",
  "Healthy_Nut",
  "Healthy_Trunk",
  "Mahali_Koleroga",
  "Stem_bleeding",
  "bud borer",
  "healthy_foot",
  "stem cracking",
  "yellow leaf disease",
];
// -----------------------------------------------------------------

export default function Scan() {
  const router = useRouter();

  const [hasCamPermission, setHasCamPermission] = useState<boolean | null>(null);
  const [hasGalleryPermission, setHasGalleryPermission] = useState<boolean | null>(
    null
  );

  const [model, setModel] = useState<TensorflowModel | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const cameraRef = useRef<CameraView | null>(null);

  // --- 1. Load Model and Request Permissions ---
  useEffect(() => {
    let isMounted = true;

    const loadApp = async () => {
      // Permissions
      const camStatus = await Camera.requestCameraPermissionsAsync();
      if (!isMounted) return;
      setHasCamPermission(camStatus.status === "granted");

      const galStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!isMounted) return;
      setHasGalleryPermission(galStatus.status === "granted");

      try {
        // react-native-fast-tflite: load model via require()
        const loadedModel = await loadTensorflowModel(
          require("../assets/model/model_cnn_int8.tflite")
        );

        if (!isMounted) return;
        setModel(loadedModel);
        console.log("Model loaded successfully (fast-tflite, model.run)!");
        console.log("Model inputs:", loadedModel.inputs);
        console.log("Model outputs:", loadedModel.outputs);
      } catch (err) {
        console.error("Failed to load model:", err);
        if (isMounted) {
          Alert.alert("Model Error", "Failed to load the AI model from assets.");
        }
      }
    };

    loadApp();

    return () => {
      isMounted = false;
      setModel(null);
    };
  }, []);

  // --- 2. Core Prediction Logic using model.run() ---
  const processImageAndPredict = async (imageUri: string) => {
    if (!model) {
      Alert.alert("Model not loaded", "The AI model is still loading, please wait.");
      return;
    }

    setIsProcessing(true);
    let diseaseName = "Unknown";

    try {
      // 1) Preprocess image -> Float32Array [1, 224, 224, 3] flattened, values in [0,1]
      const inputTensor = await getImageTensorFromUri(imageUri);

      // 2) Run inference
      const outputs = await model.run([inputTensor]);

      if (!outputs || outputs.length === 0) {
        throw new Error("Model returned no outputs.");
      }

      // Assume single output tensor
      const outputTensor = outputs[0] as
        | Float32Array
        | Int8Array
        | Uint8Array
        | number[];

      // Flatten to number[]
      let flatScores: number[] = Array.from(outputTensor as any);

      // If model outputs [1, numClasses], some runtimes already flatten to [numClasses]
      const numModelClasses = CLASSES.length; // 9
      let scores: number[];

      if (flatScores.length === numModelClasses) {
        scores = flatScores;
      } else if (flatScores.length > numModelClasses && flatScores.length % numModelClasses === 0) {
        // e.g. [1, 9] flattened to 9 anyway, or some weird leading dim
        scores = flatScores.slice(0, numModelClasses);
      } else {
        throw new Error(
          `Unexpected output length ${flatScores.length}, expected multiple of ${numModelClasses}.`
        );
      }

      // 3) Argmax over scores -> class index
      let bestIdx = 0;
      let bestScore = scores[0];
      for (let i = 1; i < scores.length; i++) {
        if (scores[i] > bestScore) {
          bestScore = scores[i];
          bestIdx = i;
        }
      }

      // 4) Optional softmax just for confidence display
      const exps = scores.map((s) => Math.exp(s - bestScore));
      const sumExp = exps.reduce((acc, v) => acc + v, 0);
      const confidence = sumExp > 0 ? exps[bestIdx] / sumExp : 0;

      // 5) Map to class name
      diseaseName = CLASSES[bestIdx];

      console.log(
        `Prediction: ${diseaseName} (idx=${bestIdx}, rawScore=${bestScore}, conf=${confidence.toFixed(
          3
        )})`
      );
    } catch (err) {
      console.error("Error during prediction:", err);
      Alert.alert("Prediction Failed", (err as Error).message);
    } finally {
      setIsProcessing(false);
      router.push({
        pathname: "/result",
        params: { disease: diseaseName },
      });
    }
  };

  // --- 3. Handle Taking a Picture ---
  const handleTakePicture = async () => {
    if (!cameraRef.current || !model || isProcessing) return;

    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.7,
      });
      if (!photo) return;
      await processImageAndPredict(photo.uri);
    } catch (err) {
      console.error("Failed to take picture:", err);
    }
  };

  // --- 4. Handle Picking an Image ---
  const handleImagePick = async () => {
    if (isProcessing || !hasGalleryPermission) {
      Alert.alert("Permission needed", "Please grant gallery access in your settings.");
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.7,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        await processImageAndPredict(result.assets[0].uri);
      }
    } catch (err) {
      console.error("Failed to pick image:", err);
    }
  };

  // --- 5. Render the UI ---
  const renderUI = () => {
    if (hasCamPermission === null || hasGalleryPermission === null) {
      return <Text style={styles.previewText}>Requesting permissions...</Text>;
    }
    if (hasCamPermission === false) {
      return (
        <Text style={styles.previewText}>
          Camera access is required to use the scanner.
        </Text>
      );
    }
    if (!model) {
      return (
        <View style={styles.previewBox}>
          <ActivityIndicator size="large" />
          <Text style={styles.previewText}>Loading AI model...</Text>
        </View>
      );
    }
    return (
      <>
        <CameraView ref={cameraRef} style={styles.previewBox} facing="back" />
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.openBtn} onPress={handleTakePicture}>
            <Ionicons name="camera" size={24} color="white" />
            <Text style={styles.openText}>Take Picture</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.openBtn} onPress={handleImagePick}>
            <Ionicons name="image" size={24} color="white" />
            <Text style={styles.openText}>Upload</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.infoText}>-Please take a close up picture of the defect if existing or take a close up of the trunk or as close as possible of the leaf,
           {"\n"}- please take picture of an arecanut tree only if not it will give a random diagnosis as a result</Text>
      </>
    );
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backCircle} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={28} color="white" />
      </TouchableOpacity>
      <Text style={styles.title}>Scan for Disease</Text>
      {renderUI()}
      {isProcessing && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text style={styles.loadingText}>Processing...</Text>
        </View>
      )}
    </View>
  );
}

// -----------------------------------------------------------------
// IMAGE → TENSOR (Skia)  |  Matches Python: cv2 + /255 + BGR
// -----------------------------------------------------------------
async function getImageTensorFromUri(uri: string): Promise<Float32Array> {
  try {
    // 1) Load and decode image from URI
    const imageData = await Skia.Data.fromURI(uri);
    if (!imageData) throw new Error("Failed to load image data from URI");

    const image = Skia.Image.MakeImageFromEncoded(imageData);
    if (!image) throw new Error("Failed to decode image");

    // 2) Create a surface/canvas sized 224×224
    const surface = Skia.Surface.MakeOffscreen(MODEL_INPUT_SIZE, MODEL_INPUT_SIZE);
    if (!surface) throw new Error("Failed to create Skia Surface");

    const canvas = surface.getCanvas();
    canvas.clear(Skia.Color("white")); // background

    const paint = Skia.Paint();

    // 3) Draw the original image scaled to 224×224
    canvas.drawImageRect(
      image,
      {
        x: 0,
        y: 0,
        width: image.width(),
        height: image.height(),
      },
      {
        x: 0,
        y: 0,
        width: MODEL_INPUT_SIZE,
        height: MODEL_INPUT_SIZE,
      },
      paint
    );

    // 4) Read raw RGBA pixels
    const snapshot = surface.makeImageSnapshot();

    const imageInfo = {
      width: MODEL_INPUT_SIZE,
      height: MODEL_INPUT_SIZE,
      colorType: ColorType.RGBA_8888,
      alphaType: AlphaType.Premul,
    };

    const pixelData = snapshot.readPixels(0, 0, imageInfo);
    if (!pixelData) throw new Error("Failed to read pixel data");

    // 5) Convert RGBA → BGR float32 normalized [0,1]
    //    (to match OpenCV BGR that was used in Python)
    const totalPixels = MODEL_INPUT_SIZE * MODEL_INPUT_SIZE;
    const floatArray = new Float32Array(totalPixels * MODEL_CHANNELS);

    let j = 0;
    for (let i = 0; i < pixelData.length; i += 4) {
      const r = pixelData[i];     // R
      const g = pixelData[i + 1]; // G
      const b = pixelData[i + 2]; // B
      // alpha at i+3 ignored

      // BGR order, each /255.0 to match Python
      floatArray[j++] = b / 255.0;
      floatArray[j++] = g / 255.0;
      floatArray[j++] = r / 255.0;
    }

    return floatArray; // flattened [1,224,224,3] in BGR
  } catch (err) {
    console.error("Preprocessing Error:", err);
    throw err;
  }
}

// --- STYLES (unchanged) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    padding: 20,
    alignItems: "center",
  },
  backCircle: {
    position: "absolute",
    top: 40,
    left: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2E7D32",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    zIndex: 10,
  },
  infoText: {
    marginTop: 20,
    fontSize: 16,
    color: "#1B5E20",
    textAlign: "center",
  },
  title: {
    marginTop: 80,
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1B5E20",
  },
  previewBox: {
    marginTop: 40,
    borderWidth: 2,
    borderColor: "#9CCC65",
    borderStyle: "dashed",
    borderRadius: 20,
    width: "100%",
    height: 350,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffffaa",
    overflow: "hidden",
  },
  previewText: {
    color: "#666",
    fontSize: 16,
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 30,
  },
  openBtn: {
    backgroundColor: "#2E7D32",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 30,
    elevation: 4,
    flexDirection: "row",
    alignItems: "center",
  },
  openText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },
  loadingText: {
    color: "white",
    fontSize: 18,
    marginTop: 12,
  },
  arrow: { fontSize: 20, color: "#1B5E20" },
});
