import React, { useState } from "react";
import {
  Image,
  ImageBackground,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function Bmi() {
  const [gender, setGender] = useState("male");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [bmr, setBmr] = useState(0);

  const calculateBMR = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseInt(age);

    if (w && h && a) {
      let result = 0;
      if (gender === "male") {
        // สูตรผู้ชาย: 66 + (13.7 x w) + (5 x h) – (6.8 x a)
        result = 66 + 13.7 * w + 5 * h - 6.8 * a;
      } else {
        // สูตรผู้หญิง: 665 + (9.6 x w) + (1.8 x h) – (4.7 x a)
        result = 665 + 9.6 * w + 1.8 * h - 4.7 * a;
      }
      setBmr(parseFloat(result.toFixed(2)));
      Keyboard.dismiss(); // ปิดคีย์บอร์ดหลังกดคำนวณ
    } else {
      alert("กรุณากรอกข้อมูลให้ครบถ้วนครับ");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
        <ImageBackground
          source={require("../assets/images/images.png")}
          style={styles.imgLogo}
        >
          <Text style={styles.textOnImage}>BMR Calculator</Text>
          <Text style={styles.subText}>อัตราการเผาผลาญพลังงานขั้นพื้นฐาน</Text>
        </ImageBackground>

        <View style={styles.container}>
          <Text style={styles.label}>เพศ (Gender)</Text>
          <View style={styles.genderRow}>
            <TouchableOpacity
              style={[
                styles.genderCard,
                gender === "male" && styles.selectedCard,
              ]}
              onPress={() => setGender("male")}
            >
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/512/4042/4042356.png",
                }}
                style={styles.avatar}
              />
              <Text
                style={[
                  styles.genderText,
                  gender === "male" && styles.selectedText,
                ]}
              >
                ชาย
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.genderCard,
                gender === "female" && styles.selectedCard,
              ]}
              onPress={() => setGender("female")}
            >
              <Image
                source={{
                  uri: "https://cdn-icons-png.flaticon.com/512/4140/4140047.png",
                }}
                style={styles.avatar}
              />
              <Text
                style={[
                  styles.genderText,
                  gender === "female" && styles.selectedText,
                ]}
              >
                หญิง
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.inputRow}>
            <View style={{ flex: 1, marginRight: 10 }}>
              <Text style={styles.labelSmall}>น้ำหนัก (kg)</Text>
              <TextInput
                style={styles.input}
                placeholder="เช่น 60"
                keyboardType="numeric"
                value={weight}
                onChangeText={setWeight}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.labelSmall}>ส่วนสูง (cm)</Text>
              <TextInput
                style={styles.input}
                placeholder="เช่น 170"
                keyboardType="numeric"
                value={height}
                onChangeText={setHeight}
              />
            </View>
          </View>

          <Text style={styles.labelSmall}>อายุ (ปี)</Text>
          <TextInput
            style={styles.input}
            placeholder="เช่น 25"
            keyboardType="numeric"
            value={age}
            onChangeText={setAge}
          />

          <TouchableOpacity style={styles.button} onPress={calculateBMR}>
            <Text style={styles.buttonText}>คำนวณหาค่า BMR</Text>
          </TouchableOpacity>

          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>BMR ของคุณคือ</Text>
            <Text style={styles.resultValue}>{bmr}</Text>
            <Text style={styles.resultUnit}>แคลอรี่ / วัน</Text>
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: -30,
    backgroundColor: "#f5f5f5",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  imgLogo: {
    width: "100%",
    height: 200,
    justifyContent: "flex-end",
    alignItems: "flex-start",
  },
  textOnImage: {
    fontSize: 26,
    fontWeight: "bold",
    color: "black",
    paddingHorizontal: 20,
    paddingBottom: 5,
  },
  subText: {
    fontSize: 14,
    color: "#333",
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  label: { fontSize: 18, fontWeight: "bold", marginBottom: 15 },
  labelSmall: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 5,
    marginTop: 15,
  },
  genderRow: { flexDirection: "row", justifyContent: "space-between" },
  genderCard: {
    flex: 0.48,
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    elevation: 2,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedCard: { borderColor: "blue" },
  avatar: { width: 50, height: 50, marginBottom: 10 },
  genderText: { fontSize: 16, fontWeight: "bold", color: "#888" },
  selectedText: { color: "blue" },
  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#eee",
  },
  inputRow: { flexDirection: "row", justifyContent: "space-between" },
  button: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 25,
  },
  buttonText: { color: "white", fontSize: 18, fontWeight: "bold" },
  resultCard: {
    backgroundColor: "white",
    marginTop: 20,
    padding: 20,
    borderRadius: 20,
    alignItems: "center",
    elevation: 3,
  },
  resultTitle: { fontSize: 16, fontWeight: "bold", color: "#333" },
  resultValue: {
    fontSize: 48,
    fontWeight: "bold",
    color: "blue",
    marginVertical: 5,
  },
  resultUnit: { fontSize: 14, color: "#888" },
});
