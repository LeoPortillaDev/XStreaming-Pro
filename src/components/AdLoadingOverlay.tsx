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
  Ellipse,
  G,
  LinearGradient,
  Path,
  Polygon,
  Stop,
} from 'react-native-svg';

const AnimatedView = Animated.View;

const SPEED_LINES = Array.from({length: 18}, (_, index) => ({
  top: 8 + ((index * 31) % 84),
  width: 42 + ((index * 23) % 105),
  duration: 900 + ((index * 137) % 1000),
  delay: (index * 113) % 900,
}));

function ShipIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 520 220" preserveAspectRatio="xMidYMid meet">
      <Defs>
        <LinearGradient id="shipBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#A5FF45" />
          <Stop offset="45%" stopColor="#39D900" />
          <Stop offset="100%" stopColor="#087A19" />
        </LinearGradient>
        <LinearGradient id="shipWing" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#9CFF26" />
          <Stop offset="100%" stopColor="#087C22" />
        </LinearGradient>
        <LinearGradient id="engineTrail" x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#00D878" stopOpacity="0" />
          <Stop offset="72%" stopColor="#00F58A" stopOpacity="0.48" />
          <Stop offset="100%" stopColor="#D7FF9B" stopOpacity="1" />
        </LinearGradient>
      </Defs>

      {/* Long, luminous propulsion trails */}
      <Path d="M8 104 L188 104 L270 108 L270 112 L8 112 Z" fill="url(#engineTrail)" opacity="0.85" />
      <Path d="M0 91 L206 91 L270 104 L0 96 Z" fill="url(#engineTrail)" opacity="0.48" />
      <Path d="M0 128 L206 128 L270 116 L0 123 Z" fill="url(#engineTrail)" opacity="0.4" />
      <Ellipse cx="276" cy="110" rx="16" ry="27" fill="#48FF30" opacity="0.24" />
      <Ellipse cx="276" cy="110" rx="7" ry="17" fill="#D8FFB0" opacity="0.95" />

      {/* Rear wing and full aircraft silhouette */}
      <G stroke="#8DFF36" strokeWidth="2.2" strokeLinejoin="round">
        <Path d="M286 96 L230 28 Q226 22 234 22 L281 22 L330 91 Z" fill="url(#shipWing)" />
        <Path d="M300 125 L239 194 Q234 199 244 200 L286 200 L337 130 Z" fill="url(#shipWing)" />
        <Path d="M338 91 L365 61 L397 61 L377 96 Z" fill="#159B20" />
        <Path d="M338 129 L365 159 L397 159 L377 124 Z" fill="#159B20" />
        <Path d="M268 97 C320 88 393 88 455 101 L505 110 L455 119 C393 132 320 132 268 123 Z" fill="url(#shipBody)" />
        <Path d="M292 98 L431 98 L464 105 L464 115 L431 122 L292 122 Z" fill="#102A16" stroke="#B1FF63" />
        <Path d="M455 101 L505 110 L455 119 L466 110 Z" fill="#B7FF59" />
        <Path d="M313 91 L326 78 L344 78 L337 94" fill="#43D91C" />
        <Path d="M313 129 L326 142 L344 142 L337 126" fill="#238F1B" />
      </G>
      <Path d="M350 102 L431 102" stroke="#C8FF8A" strokeWidth="2" opacity="0.7" />
      <Circle cx="386" cy="110" r="3" fill="#C8FF8A" />
    </Svg>
  );
}

function SpeedLine({top, width, duration, delay}: {
  top: number; width: number; duration: number; delay: number;
}) {
  const progress = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    const animation = Animated.loop(Animated.timing(progress, {
      toValue: 1, duration, delay, easing: Easing.linear, useNativeDriver: true,
    }));
    animation.start();
    return () => animation.stop();
  }, [delay, duration, progress]);
  const translateX = progress.interpolate({inputRange: [0, 1], outputRange: [520, -520]});
  const opacity = progress.interpolate({inputRange: [0, 0.15, 0.85, 1], outputRange: [0, 0.75, 0.65, 0]});
  return <AnimatedView style={[styles.speedLine, {top: top + '%', width, opacity, transform: [{translateX}]}]} />;
}

function InfoItem({value, label, icon}: {value: string; label: string; icon: string}) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <View style={styles.infoTextWrap}>
        <Text numberOfLines={1} style={styles.infoValue}>{value}</Text>
        <Text numberOfLines={2} style={styles.infoLabel}>{label}</Text>
      </View>
    </View>
  );
}

export default function AdLoadingOverlay() {
  const {width, height} = useWindowDimensions();
  const shipMotion = React.useRef(new Animated.Value(0)).current;
  const trailPulse = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const shipLoop = Animated.loop(Animated.sequence([
      Animated.timing(shipMotion, {toValue: 1, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true}),
      Animated.timing(shipMotion, {toValue: 0, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true}),
    ]));
    const glowLoop = Animated.loop(Animated.sequence([
      Animated.timing(trailPulse, {toValue: 1, duration: 850, easing: Easing.inOut(Easing.ease), useNativeDriver: true}),
      Animated.timing(trailPulse, {toValue: 0, duration: 850, easing: Easing.inOut(Easing.ease), useNativeDriver: true}),
    ]));
    shipLoop.start();
    glowLoop.start();
    return () => { shipLoop.stop(); glowLoop.stop(); };
  }, [shipMotion, trailPulse]);

  if (width <= height) return null;

  const stageWidth = Math.min(width - 36, 900);
  const stageHeight = Math.min(height * 0.58, 340);
  const translateY = shipMotion.interpolate({inputRange: [0, 1], outputRange: [-5, 5]});
  const translateX = shipMotion.interpolate({inputRange: [0, 1], outputRange: [-2, 3]});
  const glowOpacity = trailPulse.interpolate({inputRange: [0, 1], outputRange: [0.48, 0.95]});
  const glowScale = trailPulse.interpolate({inputRange: [0, 1], outputRange: [0.94, 1.06]});

  return (
    <View style={styles.overlay} pointerEvents="none">
      <View style={[styles.stage, {width: stageWidth, height: stageHeight}]}>
        <View style={styles.speedLines}>
          {SPEED_LINES.map((line, index) => <SpeedLine key={index} {...line} />)}
        </View>
        <AnimatedView style={[styles.glow, {opacity: glowOpacity, transform: [{scaleX: glowScale}]}]} />
        <AnimatedView style={[styles.ship, {transform: [{translateX}, {translateY}]}]}>
          <ShipIllustration />
        </AnimatedView>
      </View>

      <Text style={styles.heading}>CONECTANDO AO XBOX</Text>
      <View style={[styles.infoRow, {width: stageWidth}]}>
        <InfoItem icon="◷" value="--:--" label="Tempo estimado" />
        <View style={styles.separator} />
        <InfoItem icon="♧" value="—" label="Fila Xbox" />
        <View style={styles.separator} />
        <InfoItem icon="◉" value="Conectando" label="Status" />
      </View>
      <Text style={styles.note}>Aguarde enquanto preparamos sua sessão</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    elevation: 999,
    backgroundColor: '#050A07',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    paddingHorizontal: 12,
  },
  stage: {position: 'relative', alignItems: 'center', justifyContent: 'center', overflow: 'visible'},
  speedLines: {...StyleSheet.absoluteFillObject, overflow: 'hidden'},
  speedLine: {position: 'absolute', left: 0, height: 2, borderRadius: 999, backgroundColor: '#32F58A'},
  glow: {
    position: 'absolute',
    left: '7%',
    right: '7%',
    top: '47%',
    height: 8,
    borderRadius: 20,
    backgroundColor: '#2DFF72',
    shadowColor: '#2DFF72',
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 12,
  },
  ship: {width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', zIndex: 2},
  heading: {color: '#70F000', fontSize: 22, fontWeight: '800', letterSpacing: 1.8, marginTop: 2, marginBottom: 24, textAlign: 'center'},
  infoRow: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', minHeight: 76, paddingHorizontal: 8},
  infoItem: {flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6},
  infoIcon: {fontSize: 28, color: '#70F000', marginRight: 9},
  infoTextWrap: {alignItems: 'flex-start', flexShrink: 1},
  infoValue: {fontSize: 20, fontWeight: '800', color: '#F4F7F2'},
  infoLabel: {fontSize: 12, color: '#AAB8AC', marginTop: 3},
  separator: {width: 1, height: 54, backgroundColor: '#55D92A', opacity: 0.75},
  note: {color: '#718074', fontSize: 11, marginTop: 16, letterSpacing: 0.3},
});
