import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";

export default function App() {
  const [score, setScore] = useState(0);
  const [stacker, setStacker] = useState(0);
  const [upgrade, setUpgrade] = useState("");
  const [lastUpgradeMilestone, setLastUpgradeMilestone] = useState(0);
  const [clickMultiplier, setClickMultiplier] = useState(1);

  const getNextMilestone = () => {
    if (score >= 1000) return null;
    if (lastUpgradeMilestone < 10) return 10;
    if (lastUpgradeMilestone < 50) return 50;
    if (lastUpgradeMilestone < 100) return 100;
    if (lastUpgradeMilestone < 150) return 150;
    if (lastUpgradeMilestone < 200) return 200;
    if (lastUpgradeMilestone < 250) return 250;
    if (lastUpgradeMilestone < 300) return 300;
    if (lastUpgradeMilestone < 350) return 350;
    if (lastUpgradeMilestone < 400) return 400;
    if (lastUpgradeMilestone < 450) return 450;
    if (lastUpgradeMilestone < 500) return 500;
    if (lastUpgradeMilestone < 550) return 550;
    if (lastUpgradeMilestone < 600) return 600;
    if (lastUpgradeMilestone < 650) return 650;
    if (lastUpgradeMilestone < 700) return 700;
    if (lastUpgradeMilestone < 750) return 750;
    if (lastUpgradeMilestone < 800) return 800;
    if (lastUpgradeMilestone < 850) return 850;
    if (lastUpgradeMilestone < 900) return 900;
    if (lastUpgradeMilestone < 950) return 950;
    if (lastUpgradeMilestone < 1000) return 1000;
    return null;
  };

  const calculateBonus = () => {
    if (lastUpgradeMilestone < 10) return 2;
    if (lastUpgradeMilestone < 50) return 2;
    if (lastUpgradeMilestone < 100) return 3;
    return Math.floor((lastUpgradeMilestone - 50) / 50) + 3;
  };

  return (
    <View style={styles.container}>
      <View>
        <View style={styles.header}>
          <Image
            source={require("./assets/Logo.png")}
            style={{ marginTop: 50, height: 150, width: 300 }}
          />
          <Text
            style={{
              marginTop: 105,
              fontSize: 35,
              fontWeight: "bold",
              color: "white",
              marginLeft: 20,
            }}
          >
            <Text
              style={{
                fontSize: 20,
              }}
            >
              X
            </Text>{" "}
            {stacker}
          </Text>
          <Image
            source={require("./assets/image.png")}
            style={{
              marginTop: 85,
              marginRight: 10,
            }}
          />
        </View>
        <View
          style={{
            alignItems: "center",
            marginTop: 150,
          }}
        >
          <Text
            style={{
              fontSize: 120,
              color: "white",
              justifyContent: "center",
              fontWeight: "bold",
            }}
          >
            {score}
          </Text>
          <Text
            style={{
              fontSize: 30,
              color: "white",
            }}
          >
            Planets Destroyed
          </Text>
        </View>

        <Text></Text>
      </View>
      <View style={styles.clickingContainer}>
        <TouchableOpacity
          style={styles.btnShading}
          onPress={() => {
            setScore(score + clickMultiplier);
            setStacker(stacker + clickMultiplier);
          }}
        >
          <View style={styles.btn}>
            <Text
              style={{
                textAlign: "center",
                color: "white",
                lineHeight: 50,
                fontWeight: "bold",
                fontSize: 18,
              }}
            >
              Destroy Planet
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {(() => {
        const nextMilestone = getNextMilestone();
        const isButtonVisible = nextMilestone && score >= nextMilestone;

        if (isButtonVisible) {
          const bonus = calculateBonus();
          return (
            <View style={styles.upgradeContainer}>
              <TouchableOpacity
                style={styles.upgradeBtnShading}
                onPress={() => {
                  const newScore = score + bonus;
                  setScore(newScore);
                  setStacker(0);
                  setLastUpgradeMilestone(nextMilestone);
                  setClickMultiplier(clickMultiplier + 1);

                  if (newScore >= 1000) {
                    Alert.alert(
                      "Congratulations!",
                      "You've reached 1000 planets destroyed!"
                    );
                  }
                }}
              >
                <View style={styles.upgradeBtn}>
                  <Text
                    style={{
                      textAlign: "center",
                      color: "white",
                      fontWeight: "bold",
                      fontSize: 18,
                    }}
                  >
                    Upgrade (+{bonus})
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          );
        }
        return null;
      })()}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(7, 12, 28)",
  },
  btn: {
    backgroundColor: "rgb(167, 32, 32)",
    width: 175,
    height: 45,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  clickingContainer: {
    marginTop: 25,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  btnShading: {
    backgroundColor: "#5e1314",
    width: 175,
    height: 52,
    borderRadius: 10,
    justifyContent: "flex-start",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  upgradeContainer: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  upgradeBtn: {
    backgroundColor: "#0067c5",
    width: 175,
    height: 45,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  upgradeBtnShading: {
    backgroundColor: "#1b4292",
    width: 175,
    height: 52,
    borderRadius: 10,
    justifyContent: "flex-start",
  },
});
