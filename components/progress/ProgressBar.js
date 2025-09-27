import React from "react";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/";
import { View, SafeAreaView } from "react-native";

const ProgressBar = (props) => {
  const { score } = props;
  const calcColor = (percent, start, end) => {
    let a = percent / 100,
      b = (end - start) * a,
      c = b + start;

    return "hsl(" + c + ",100%,50%)";
  };
  return (
    <SafeAreaView>
      <View>
        <CircularProgressbar
          value={score}
          circleRatio={0.75}
          styles={{
            trail: {
              strokeLinecap: "butt",
              transform: "rotate(-126deg)",
              transformOrigin: "center center",
            },
            path: {
              strokeLinecap: "butt",
              transform: "rotate(-126deg)",
              transformOrigin: "center center",
              stroke: calcColor(score, 0, 240),
            },
          }}
          strokeWidth={10}
        />
      </View>
    </SafeAreaView>
  );
};

export default ProgressBar;
