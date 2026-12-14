import React from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Svg, {
  Circle,
  Defs,
  FeGaussianBlur,
  FeMerge,
  FeMergeNode,
  Filter,
  G,
  LinearGradient,
  Path,
  Polygon,
  Rect,
  Stop,
} from 'react-native-svg';

const AnimatedView = Animated.View;
const AnimatedText = Animated.Text;

const MESSAGES = [
  'Preparando seu jogo',
  'Conectando à nuvem Xbox',
  'Quase lá',
];

const SPEED_LINES = Array.from({length: 16}, (_, index) => ({
  top: 5 + ((index * 37) % 90),
  width: 35 + ((index * 29) % 85),
  duration: 850 + ((index * 173) % 1300),
  delay: -((index * 137) % 2000),
}));

function ShipIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 380 100">
      <Defs>
        <LinearGradient id="greenTrail" x1="0%" y1="50%" x2="100%" y2="50%">
          <Stop offset="0%" stopColor="#107C10" stopOpacity="0" />
          <Stop offset="35%" stopColor="#107C10" stopOpacity="0.35" />
          <Stop offset="78%" stopColor="#2ECC40" stopOpacity="0.88" />
          <Stop offset="100%" stopColor="#B8FFAE" stopOpacity="1" />
        </LinearGradient>
        <LinearGradient id="coreTrail" x1="15%" y1="50%" x2="100%" y2="50%">
          <Stop offset="0%" stopColor="#2ECC40" stopOpacity="0" />
          <Stop offset="70%" stopColor="#7CFF70" stopOpacity="0.65" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
        </LinearGradient>
        <Filter id="softGlow" x="-20%" y="-40%" width="140%" height="180%">
          <FeGaussianBlur stdDeviation="4" result="blur" />
          <FeMerge>
            <FeMergeNode in="blur" />
            <FeMergeNode in="SourceGraphic" />
          </FeMerge>
        </Filter>
      </Defs>
      <G>
        <Polygon points="10,49 258,34 258,66 10,51" fill="url(#greenTrail)" />
        <Polygon points="65,49.5 258,42 258,58 65,50.5" fill="url(#coreTrail)" />
      </G>
      <G transform="translate(245, 15)">
        <Path d="M24 20 L8 4 L40 16 Z" fill="#107C10" />
        <Path d="M24 50 L8 66 L40 54 Z" fill="#107C10" />
        <Rect x="13" y="25" width="11" height="20" rx="2" fill="#2ECC40" />
        <Path
          d="M22 18 C55 14, 88 20, 114 35 C88 50, 55 56, 22 52 C18 41, 18 29, 22 18 Z"
          fill="#F2F4F7"
        />
        <Path
          d="M22 44 C55 47, 86 43, 111 36 C86 49, 55 55, 22 52 Z"
          fill="#D5DBE0"
        />
        <Path
          d="M93 24.5 C101 27.5, 108 31, 114 35 C108 39, 101 42.5, 93 45.5 C95 38.5, 95 31.5, 93 24.5 Z"
          fill="#107C10"
        />
        <Circle cx="64" cy="35" r="9.5" fill="#107C10" />
        <Circle cx="64" cy="35" r="6" fill="#0B0D0E" />
        <Circle cx="66.2" cy="32.8" r="1.8" fill="#A8FF9E" />
      </G>
    </Svg>
  );
}

export default function AdLoadingOverlay() {
  const {width, height} = useWindowDimensions();
  const shipMotion = React.useRef(new Animated.Value(0)).current;
  const trailPulse = React.useRef(new Animated.Value(0)).current;
  const [messageIndex, setMessageIndex] = React.useState(0);
  const [dotCount, setDotCount] = React.useState(0);

  React.useEffect(() => {
    const shipLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(shipMotion, {
          toValue: 1,
          duration: 1200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(shipMotion, {
          toValue: 0,
          duration: 1200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    const trailLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(trailPulse, {
          toValue: 1,
          duration: 400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(trailPulse, {
          toValue: 0,
          duration: 400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    shipLoop.start();
    trailLoop.start();

    const messageTimer = setInterval(
      () => setMessageIndex(value => (value + 1) % MESSAGES.length),
      3600,
    );
    const dotsTimer = setInterval(
      () => setDotCount(value => (value + 1) % 4),
      450,
    );

    return () => {
      shipLoop.stop();
      trailLoop.stop();
      clearInterval(messageTimer);
      clearInterval(dotsTimer);
    };
  }, [shipMotion, trailPulse]);

  const landscape = width > height;
  const stageHeight = Math.min(height * (landscape ? 0.42 : 0.25), 220);
  const stageWidth = Math.min(width - 28, 760);
  const shipWidth = Math.min(stageWidth * 0.88, 420);
  const shipTranslateY = shipMotion.interpolate({
    inputRange: [0, 1],
    outputRange: [-4, 5],
  });
  const shipTranslateX = shipMotion.interpolate({
    inputRange: [0, 1],
    outputRange: [-3, 5],
  });
  const trailScale = trailPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.92, 1.04],
  });
  const trailOpacity = trailPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.82, 1],
  });

  return (
    <View style={styles.overlay} pointerEvents="none">
      <View style={[styles.stage, {width: stageWidth, height: stageHeight}]}>
        <View style={styles.speedLines} pointerEvents="none">
          {SPEED_LINES.map((line, index) => (
            <SpeedLine key={index} {...line} />
          ))}
        </View>

        <AnimatedView
          style={[
            styles.shipContainer,
            {
              width: shipWidth,
              transform: [
                {translateX: shipTranslateX},
                {translateY: shipTranslateY},
              ],
            },
          ]}>
          <AnimatedView
            style={[
              styles.trailPulse,
              {
                opacity: trailOpacity,
                transform: [{scaleX: trailScale}, {scaleY: trailScale}],
              },
            ]}>
            <View style={styles.trailGlow} />
          </AnimatedView>
          <ShipIllustration />
        </AnimatedView>
      </View>

      <View style={styles.statusContainer}>
        <AnimatedText style={styles.statusText}>
          {MESSAGES[messageIndex]}
          <Text style={styles.dots}>{'.'.repeat(dotCount)}</Text>
        </AnimatedText>
      </View>
    </View>
  );
}

function SpeedLine({
  top,
  width,
  duration,
  delay,
}: {
  top: number;
  width: number;
  duration: number;
  delay: number;
}) {
  const progress = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration,
        delay: Math.max(0, delay),
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [delay, duration, progress]);

  const translateX = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [420, -420],
  });
  const opacity = progress.interpolate({
    inputRange: [0, 0.15, 0.85, 1],
    outputRange: [0, 0.85, 0.7, 0],
  });

  return (
    <AnimatedView
      style={[
        styles.speedLine,
        {
          top: top + '%',
          width,
          opacity,
          transform: [{translateX}],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    elevation: 999,
    backgroundColor: '#0B0D0E',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  stage: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  speedLines: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  speedLine: {
    position: 'absolute',
    left: 0,
    height: 2,
    borderRadius: 999,
    backgroundColor: '#56E66A',
  },
  shipContainer: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  trailPulse: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
  },
  trailGlow: {
    position: 'absolute',
    left: 0,
    right: '30%',
    height: 5,
    borderRadius: 10,
    backgroundColor: '#36D94D',
    opacity: 0.45,
  },
  statusContainer: {
    marginTop: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },
  statusText: {
    color: '#E6E8EA',
    fontSize: 18,
    fontWeight: '400',
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  dots: {
    color: '#E6E8EA',
    width: 24,
  },
});
