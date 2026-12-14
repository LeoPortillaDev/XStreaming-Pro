import React from 'react';
import {Animated, Easing, StyleSheet, Text, View, useWindowDimensions} from 'react-native';

const MESSAGES = [
  'Conectando ao Xbox Cloud Gaming',
  'Preparando seu jogo',
  'Estabelecendo transmissão de vídeo',
  'Quase lá! Sua aventura vai continuar',
];

export default function AdLoadingOverlay() {
  const {width, height} = useWindowDimensions();
  const landscape = width > height;
  const flight = React.useRef(new Animated.Value(0)).current;
  const pulse = React.useRef(new Animated.Value(0)).current;
  const progress = React.useRef(new Animated.Value(0)).current;
  const [messageIndex, setMessageIndex] = React.useState(0);

  React.useEffect(() => {
    const flightLoop = Animated.loop(Animated.sequence([
      Animated.timing(flight, {toValue: 1, duration: 2600, easing: Easing.inOut(Easing.sin), useNativeDriver: true}),
      Animated.timing(flight, {toValue: 0, duration: 2600, easing: Easing.inOut(Easing.sin), useNativeDriver: true}),
    ]));
    const pulseLoop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, {toValue: 1, duration: 450, useNativeDriver: true}),
      Animated.timing(pulse, {toValue: 0, duration: 450, useNativeDriver: true}),
    ]));
    const progressLoop = Animated.loop(Animated.sequence([
      Animated.timing(progress, {toValue: 0.92, duration: 4200, easing: Easing.inOut(Easing.quad), useNativeDriver: false}),
      Animated.timing(progress, {toValue: 0.12, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: false}),
    ]));
    flightLoop.start(); pulseLoop.start(); progressLoop.start();
    const messageTimer = setInterval(() => setMessageIndex(value => (value + 1) % MESSAGES.length), 3000);
    return () => { flightLoop.stop(); pulseLoop.stop(); progressLoop.stop(); clearInterval(messageTimer); };
  }, [flight, pulse, progress]);

  const translateX = flight.interpolate({inputRange: [0, 1], outputRange: [-width * 0.12, width * 0.12]});
  const flameScale = pulse.interpolate({inputRange: [0, 1], outputRange: [0.75, 1.35]});
  const cardWidth = landscape ? Math.min(width * 0.78, 900) : Math.min(width - 36, 520);

  return (
    <View style={styles.overlay} pointerEvents="none">
      <View style={styles.glow} />
      {Array.from({length: 34}, (_, index) => (
        <View key={index} style={[styles.star, {left: (index * 37 + 11) % 100 + '%', top: (index * 61 + 7) % 100 + '%', opacity: 0.25 + (index % 5) * 0.13, transform: [{scale: 0.6 + (index % 4) * 0.22}]}]} />
      ))}
      <View style={[styles.card, {width: cardWidth, flexDirection: landscape ? 'row' : 'column', paddingVertical: landscape ? 22 : 26, paddingHorizontal: landscape ? 28 : 22}]}>
        <View style={[styles.scene, {height: landscape ? Math.min(height * 0.48, 230) : Math.min(height * 0.28, 220), flex: landscape ? 1 : undefined, width: landscape ? undefined : '100%'}]}>
          <View style={styles.orbit} />
          <View style={styles.cloudGlow} />
          <View style={styles.signalOne} />
          <View style={styles.signalTwo} />
          <Animated.View style={[styles.ship, {transform: [{translateX}, {rotate: '-8deg'}]}]}>
            <Animated.View style={[styles.thruster, {transform: [{scale: flameScale}]}]} />
            <Text style={styles.shipEmoji}>🚀</Text>
          </Animated.View>
          <View style={styles.cloud}>
            <View style={[styles.cloudPuff, styles.puffOne]} />
            <View style={[styles.cloudPuff, styles.puffTwo]} />
            <View style={[styles.cloudPuff, styles.puffThree]} />
            <View style={styles.cloudBase} />
          </View>
        </View>
        <View style={[styles.info, {flex: landscape ? 1 : undefined, paddingLeft: landscape ? 24 : 0, paddingTop: landscape ? 0 : 8}]}>
          <Text style={styles.eyebrow}>XCLOUD • CLOUD GAMING</Text>
          <Text style={[styles.title, {fontSize: landscape ? 25 : 27}]}>Preparando seu jogo</Text>
          <Text style={styles.subtitle}>Sua transmissão será retomada automaticamente.</Text>
          <Text style={styles.status}>{MESSAGES[messageIndex]}</Text>
          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressFill, {width: progress.interpolate({inputRange: [0, 1], outputRange: ['8%', '100%']})}]} />
          </View>
          <Text style={styles.brand}>X C L O U D</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, zIndex: 80, elevation: 80, backgroundColor: '#05090D', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: 12 },
  glow: {position: 'absolute', width: '110%', height: '110%', backgroundColor: '#071B13', opacity: 0.55, borderRadius: 500},
  star: {position: 'absolute', width: 3, height: 3, borderRadius: 2, backgroundColor: '#B9F7D2'},
  card: {maxWidth: 900, maxHeight: '94%', borderRadius: 24, borderWidth: 1, borderColor: '#1B4937', backgroundColor: 'rgba(10, 20, 19, 0.96)', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'},
  scene: {position: 'relative', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'},
  orbit: {position: 'absolute', width: 150, height: 150, borderRadius: 75, borderWidth: 1, borderColor: 'rgba(74, 222, 128, 0.18)'},
  cloudGlow: {position: 'absolute', right: 8, width: 90, height: 90, borderRadius: 50, backgroundColor: '#0C6B45', opacity: 0.22},
  signalOne: {position: 'absolute', width: 90, height: 42, borderTopWidth: 1, borderColor: '#34D399', opacity: 0.32, borderRadius: 60, transform: [{rotate: '-12deg'}], left: 12},
  signalTwo: {position: 'absolute', width: 130, height: 64, borderTopWidth: 1, borderColor: '#38BDF8', opacity: 0.18, borderRadius: 70, transform: [{rotate: '12deg'}], right: 8},
  ship: {position: 'absolute', zIndex: 3, left: '34%', top: '34%', alignItems: 'center', justifyContent: 'center'},
  shipEmoji: {fontSize: 56},
  thruster: {position: 'absolute', width: 12, height: 30, borderRadius: 10, backgroundColor: '#4ADE80', left: -10, top: 20, opacity: 0.8},
  cloud: {position: 'absolute', right: 2, bottom: 12, width: 76, height: 44, opacity: 0.7},
  cloudPuff: {position: 'absolute', backgroundColor: '#164E3B', borderWidth: 1, borderColor: '#267653', borderRadius: 40},
  puffOne: {width: 36, height: 36, left: 4, top: 6},
  puffTwo: {width: 44, height: 44, left: 24, top: 0},
  puffThree: {width: 30, height: 30, right: 0, top: 12},
  cloudBase: {position: 'absolute', left: 4, right: 0, bottom: 0, height: 22, borderRadius: 16, backgroundColor: '#164E3B', borderWidth: 1, borderColor: '#267653'},
  info: {alignItems: 'center', justifyContent: 'center', minWidth: 0},
  eyebrow: {color: '#4ADE80', fontSize: 10, fontWeight: '800', letterSpacing: 2, marginBottom: 8},
  title: {color: '#FFFFFF', fontWeight: '800', textAlign: 'center'},
  subtitle: {color: '#A8B8B1', fontSize: 13, textAlign: 'center', marginTop: 8, lineHeight: 19},
  status: {color: '#86EFAC', fontSize: 13, fontWeight: '700', textAlign: 'center', marginTop: 18},
  progressTrack: {height: 5, width: '88%', maxWidth: 320, backgroundColor: '#18372B', borderRadius: 8, overflow: 'hidden', marginTop: 12},
  progressFill: {height: '100%', backgroundColor: '#22C55E', borderRadius: 8},
  brand: {color: '#38BDF8', fontSize: 10, fontWeight: '800', letterSpacing: 4, marginTop: 18},
});
