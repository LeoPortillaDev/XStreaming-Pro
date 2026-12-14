import React from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

export default function AdLoadingOverlay() {
  const {width, height} = useWindowDimensions();
  const landscape = width > height;
  const rocketMotion = React.useRef(new Animated.Value(0)).current;
  const progress = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const rocketLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(rocketMotion, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(rocketMotion, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    const progressLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(progress, {
          toValue: 0.88,
          duration: 2600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: false,
        }),
        Animated.timing(progress, {
          toValue: 0.18,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: false,
        }),
      ]),
    );

    rocketLoop.start();
    progressLoop.start();
    return () => {
      rocketLoop.stop();
      progressLoop.stop();
    };
  }, [progress, rocketMotion]);

  const cardWidth = landscape
    ? Math.min(width - 48, 920)
    : Math.min(width - 32, 500);
  const sceneHeight = landscape
    ? Math.min(height * 0.48, 260)
    : Math.min(height * 0.25, 190);
  const rocketY = rocketMotion.interpolate({
    inputRange: [0, 1],
    outputRange: [-7, 7],
  });

  return (
    <View style={styles.overlay} pointerEvents="none">
      <View style={styles.ambientGlow} />
      <View
        style={[
          styles.card,
          {
            width: cardWidth,
            flexDirection: landscape ? 'row' : 'column',
            padding: landscape ? 30 : 22,
          },
        ]}>
        <View
          style={[
            styles.illustration,
            {
              height: sceneHeight,
              flex: landscape ? 0.9 : undefined,
              width: landscape ? undefined : '100%',
            },
          ]}>
          <View style={styles.orbit} />
          <View style={styles.orbitInner} />
          <Animated.Text
            style={[
              styles.rocket,
              {transform: [{translateY: rocketY}, {rotate: '-12deg'}]},
            ]}>
            🚀
          </Animated.Text>
          <View style={styles.rocketTrail} />
        </View>

        <View
          style={[
            styles.content,
            {
              flex: landscape ? 1.1 : undefined,
              paddingLeft: landscape ? 28 : 0,
              paddingTop: landscape ? 0 : 12,
            },
          ]}>
          <Text style={styles.eyebrow}>XCLOUD • CLOUD GAMING</Text>
          <Text style={styles.title}>Preparando seu jogo</Text>
          <Text style={styles.description}>
            Sua transmissão será retomada automaticamente.
          </Text>
          <Text style={styles.status}>Quase lá! Sua aventura vai continuar.</Text>
          <View style={styles.progressTrack}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['12%', '100%'],
                  }),
                },
              ]}
            />
          </View>
          <Text style={styles.brand}>X C L O U D</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    elevation: 999,
    backgroundColor: '#050B0A',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    overflow: 'hidden',
  },
  ambientGlow: {
    position: 'absolute',
    width: '85%',
    height: '85%',
    borderRadius: 500,
    backgroundColor: '#063B2A',
    opacity: 0.22,
  },
  card: {
    maxWidth: 920,
    maxHeight: '94%',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#174B38',
    backgroundColor: '#0A1512',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  illustration: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  orbit: {
    position: 'absolute',
    width: 174,
    height: 174,
    borderRadius: 87,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.22)',
  },
  orbitInner: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.13)',
  },
  rocket: {
    fontSize: 76,
    zIndex: 2,
  },
  rocketTrail: {
    position: 'absolute',
    width: 46,
    height: 3,
    borderRadius: 3,
    backgroundColor: '#4ADE80',
    opacity: 0.65,
    left: '25%',
    top: '52%',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 0,
  },
  eyebrow: {
    color: '#4ADE80',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 10,
    textAlign: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '800',
    textAlign: 'center',
  },
  description: {
    color: '#A8B8B1',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 10,
    maxWidth: 360,
  },
  status: {
    color: '#86EFAC',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 22,
  },
  progressTrack: {
    height: 7,
    width: '88%',
    maxWidth: 340,
    backgroundColor: '#18372B',
    borderRadius: 8,
    overflow: 'hidden',
    marginTop: 14,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#22C55E',
    borderRadius: 8,
  },
  brand: {
    color: '#38BDF8',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 5,
    marginTop: 20,
  },
});
