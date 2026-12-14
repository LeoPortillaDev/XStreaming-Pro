import React from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Svg, { Defs, Ellipse, G, LinearGradient, Path, Polygon, RadialGradient, Rect, Stop } from 'react-native-svg';

const AnimatedView = Animated.View;
const AnimatedText = Animated.createAnimatedComponent(Text);
const SPEED_LINES = Array.from({length: 22}, (_, i) => ({
  top: 6 + ((i * 29) % 88),
  width: 40 + ((i * 31) % 125),
  duration: 800 + ((i * 173) % 1100),
  delay: (i * 97) % 900,
}));

function ShipIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 1100 460" preserveAspectRatio="xMidYMid meet">
      <Defs>
        <LinearGradient id="mainThrusterGrad" x1="100%" y1="50%" x2="0%" y2="50%">
          <Stop offset="0%" stopColor="#b4ff66" stopOpacity="0.98" />
          <Stop offset="14%" stopColor="#72ef1a" stopOpacity="0.82" />
          <Stop offset="48%" stopColor="#48b824" stopOpacity="0.34" />
          <Stop offset="100%" stopColor="#193824" stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id="wideThrusterGrad" x1="100%" y1="50%" x2="0%" y2="50%">
          <Stop offset="0%" stopColor="#72ef1a" stopOpacity="0.45" />
          <Stop offset="35%" stopColor="#3fa328" stopOpacity="0.16" />
          <Stop offset="100%" stopColor="#14291f" stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id="wingTrailGrad" x1="100%" y1="50%" x2="0%" y2="50%">
          <Stop offset="0%" stopColor="#72ef1a" stopOpacity="0.52" />
          <Stop offset="35%" stopColor="#4ab52a" stopOpacity="0.22" />
          <Stop offset="100%" stopColor="#152b21" stopOpacity="0" />
        </LinearGradient>
        <LinearGradient id="neonTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#84f728" />
          <Stop offset="60%" stopColor="#6ce217" />
          <Stop offset="100%" stopColor="#58c710" />
        </LinearGradient>
        <LinearGradient id="darkHullGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#1c382e" />
          <Stop offset="55%" stopColor="#13251f" />
          <Stop offset="100%" stopColor="#0e1c17" />
        </LinearGradient>
        <LinearGradient id="bottomWingGrad" x1="20%" y1="0%" x2="80%" y2="100%">
          <Stop offset="0%" stopColor="#224538" />
          <Stop offset="55%" stopColor="#142821" />
          <Stop offset="100%" stopColor="#0f1e19" />
        </LinearGradient>
      </Defs>
      <G>
        <Rect x="-240" y="72" width="665" height="6" rx="3" fill="url(#wingTrailGrad)" opacity="0.58" />
        <Rect x="-180" y="112" width="680" height="4.5" rx="2.25" fill="url(#wingTrailGrad)" opacity="0.48" />
        <Polygon points="415,192 415,268 -280,282 -280,178" fill="url(#wideThrusterGrad)" />
        <Polygon points="415,212 415,248 -280,256 -280,204" fill="url(#mainThrusterGrad)" />
        <Ellipse cx="392" cy="230" rx="48" ry="15" fill="url(#mainThrusterGrad)" opacity="0.95" />
        <Rect x="-160" y="343" width="660" height="4.5" rx="2.25" fill="url(#wingTrailGrad)" opacity="0.48" />
        <Rect x="-240" y="381" width="665" height="6" rx="3" fill="url(#wingTrailGrad)" opacity="0.58" />
      </G>
      <G stroke="#78f51e" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
        <G>
          <Polygon points="488,162 522,115 544,115 516,174" fill="#224a38" />
          <Path d="M492 111 L546 109 C551 109 553 113 550 117 L544 121 L493 121 C489 121 488 113 492 111 Z" fill="url(#neonTopGrad)" />
          <Ellipse cx="547" cy="115" rx="3.2" ry="5.5" fill="#13251f" />
        </G>
        <G>
          <Polygon points="488,298 522,345 544,345 516,286" fill="#13261f" />
          <Path d="M492 349 L546 351 C551 351 553 347 550 343 L544 339 L493 339 C489 339 488 347 492 349 Z" fill="url(#neonTopGrad)" />
          <Ellipse cx="547" cy="345" rx="3.2" ry="5.5" fill="#13251f" />
        </G>
        <G>
          <Ellipse cx="416" cy="230" rx="13" ry="32" fill="#78f51e" />
          <Ellipse cx="415" cy="230" rx="8.5" ry="23" fill="#b8ff6b" stroke="none" />
          <Path d="M416 198 L445 193 L445 267 L416 262 C423 245 423 215 416 198 Z" fill="#29593e" />
          <Path d="M416 198 L445 193 L445 214 L420 217 C419 210 418 203 416 198 Z" fill="#5fd117" stroke="none" />
          <Path d="M416 198 L445 193 L445 267 L416 262 C423 245 423 215 416 198 Z" fill="none" />
          <Rect x="445" y="206" width="14" height="48" rx="2" fill="#234737" />
        </G>
        <G>
          <Polygon points="443,196 416,80 464,80 536,184" fill="url(#neonTopGrad)" />
          <Path d="M402 74 C402 69 415 65 442 65 L474 65 C479 65 481 71 478 78 L474 84 L405 84 C401 84 400 78 402 74 Z" fill="url(#neonTopGrad)" />
          <Ellipse cx="475" cy="74.5" rx="4.2" ry="8.5" transform="rotate(-12 475 74.5)" fill="#142921" />
          <Path d="M443 182 L566 182 C574 182 580 188 584 196 L586 204 L445 204 Z" fill="url(#neonTopGrad)" />
          <Polygon points="566,182 584,196 575,204 558,192" fill="#4db812" />
        </G>
        <G>
          <Polygon points="443,264 416,380 464,380 536,276" fill="url(#bottomWingGrad)" />
          <Path d="M402 386 C402 391 415 395 442 395 L474 395 C479 395 481 389 478 382 L474 376 L405 376 C401 376 400 382 402 386 Z" fill="#162b23" />
          <Path d="M405 376 L474 376 L477 381 L403 381 Z" fill="#6ce217" stroke="none" />
          <Path d="M402 386 C402 391 415 395 442 395 L474 395 C479 395 481 389 478 382 L474 376 L405 376 C401 376 400 382 402 386 Z" fill="none" />
          <Ellipse cx="475" cy="385.5" rx="4.2" ry="8.5" transform="rotate(12 475 385.5)" fill="#0e1a16" />
          <Path d="M443 278 L566 278 C574 278 580 272 584 264 L586 256 L445 256 Z" fill="url(#darkHullGrad)" />
          <Ellipse cx="580" cy="267" rx="5" ry="9" transform="rotate(22 580 267)" fill="#10201a" />
        </G>
        <Polygon points="748,203 736,182 758,186 774,207" fill="url(#neonTopGrad)" />
        <Polygon points="748,257 736,278 758,274 774,253" fill="#152922" />
        <G>
          <Path d="M459 204 L744 204 C775 204 812 212 848 225 L848 228 L459 228 Z" fill="url(#neonTopGrad)" />
          <Path d="M459 232 L848 232 L848 235 C812 248 775 256 744 256 L459 256 Z" fill="url(#darkHullGrad)" />
          <Rect x="459" y="228" width="389" height="4.2" fill="#12221c" />
          <Rect x="622" y="218" width="134" height="24" rx="6" fill="#13241e" />
          <Path d="M760 213 L786 225 L786 235 L760 247 L769 230 Z" fill="#162b23" />
          <Polygon points="795,213 848,225 848,228 790,228" fill="url(#neonTopGrad)" />
          <Polygon points="795,247 848,235 848,232 790,232" fill="#152922" />
        </G>
      </G>
    </Svg>
  );
}

function SpeedLine({top, width, duration, delay}: {top:number;width:number;duration:number;delay:number}) {
  const progress = React.useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    const loop = Animated.loop(Animated.timing(progress, {
      toValue: 1, duration, delay, easing: Easing.linear, useNativeDriver: true,
    }));
    loop.start();
    return () => loop.stop();
  }, [delay, duration, progress]);
  const x = progress.interpolate({inputRange:[0,1],outputRange:[760,-760]});
  const opacity = progress.interpolate({inputRange:[0,0.15,0.85,1],outputRange:[0,0.72,0.6,0]});
  return <AnimatedView style={[styles.speedLine,{top:top+'%',width,opacity,transform:[{translateX:x}]}]} />;
}

export default function AdLoadingOverlay({status}: {status?: string}) {
  const {width,height} = useWindowDimensions();
  const shipMotion = React.useRef(new Animated.Value(0)).current;
  const pulse = React.useRef(new Animated.Value(0)).current;
  const dots = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const ship = Animated.loop(Animated.sequence([
      Animated.timing(shipMotion,{toValue:1,duration:1700,easing:Easing.inOut(Easing.sin),useNativeDriver:true}),
      Animated.timing(shipMotion,{toValue:0,duration:1700,easing:Easing.inOut(Easing.sin),useNativeDriver:true}),
    ]));
    const glow = Animated.loop(Animated.sequence([
      Animated.timing(pulse,{toValue:1,duration:750,easing:Easing.inOut(Easing.ease),useNativeDriver:true}),
      Animated.timing(pulse,{toValue:0,duration:750,easing:Easing.inOut(Easing.ease),useNativeDriver:true}),
    ]));
    const dotLoop = Animated.loop(Animated.timing(dots,{toValue:1,duration:1500,easing:Easing.linear,useNativeDriver:true}));
    ship.start(); glow.start(); dotLoop.start();
    return () => {ship.stop();glow.stop();dotLoop.stop();};
  },[shipMotion,pulse,dots]);

  const stageWidth = Math.min(width * 0.88, 860);
  const stageHeight = stageWidth * 460 / 1100;
  const ty = shipMotion.interpolate({inputRange:[0,1],outputRange:[-4,4]});
  const tx = shipMotion.interpolate({inputRange:[0,1],outputRange:[-2,3]});
  const glowOpacity = pulse.interpolate({inputRange:[0,1],outputRange:[0.4,0.95]});
  const glowScale = pulse.interpolate({inputRange:[0,1],outputRange:[0.94,1.05]});
  const dot1 = dots.interpolate({inputRange:[0,0.2,0.5,0.8,1],outputRange:[0.2,0.2,1,0.2,0.2]});
  const dot2 = dots.interpolate({inputRange:[0,0.2,0.5,0.8,1],outputRange:[0.2,1,0.2,0.2,0.2]});
  const dot3 = dots.interpolate({inputRange:[0,0.2,0.5,0.8,1],outputRange:[1,0.2,0.2,0.2,1]});

  return (
    <View style={styles.overlay} pointerEvents="none">
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
        <Defs><RadialGradient id="xcloudBg" cx="46%" cy="45%" rx="75%" ry="85%">
          <Stop offset="0%" stopColor="#192b24"/><Stop offset="44%" stopColor="#111916"/><Stop offset="100%" stopColor="#0b100e"/>
        </RadialGradient></Defs>
        <Rect x="0" y="0" width={width} height={height} fill="url(#xcloudBg)" />
      </Svg>
      <View style={[styles.stage,{width:stageWidth,height:stageHeight}]}>
        <View style={styles.lines}>{SPEED_LINES.map((line,i)=><SpeedLine key={i} {...line}/>)}</View>
        <AnimatedView style={[styles.glow,{opacity:glowOpacity,transform:[{scaleX:glowScale}]}]}/>
        <AnimatedView style={[styles.ship,{transform:[{translateX:tx},{translateY:ty}]}]}>
          <ShipIllustration/>
        </AnimatedView>
      </View>
      <Text style={styles.heading}>Aguarde</Text>
      <View style={styles.statusWrap}>
        <Text style={styles.statusText}>Conectando</Text>
        <AnimatedText style={[styles.statusText,{opacity:dot1}]}>.</AnimatedText>
        <AnimatedText style={[styles.statusText,{opacity:dot2}]}>.</AnimatedText>
        <AnimatedText style={[styles.statusText,{opacity:dot3}]}>.</AnimatedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay:{...StyleSheet.absoluteFillObject,zIndex:999,elevation:999,backgroundColor:'#0e1412',alignItems:'center',justifyContent:'center',overflow:'hidden',paddingHorizontal:6},
  stage:{position:'relative',alignItems:'center',justifyContent:'center',overflow:'visible',marginBottom:4},
  lines:{...StyleSheet.absoluteFillObject,overflow:'hidden'},
  speedLine:{position:'absolute',left:0,height:2,borderRadius:999,backgroundColor:'#2BEA82'},
  glow:{position:'absolute',left:'3%',right:'3%',top:'50%',height:8,borderRadius:20,backgroundColor:'#24FF77',shadowColor:'#24FF77',shadowOpacity:1,shadowRadius:28,elevation:12},
  ship:{width:'100%',height:'100%',alignItems:'center',justifyContent:'center',zIndex:2},
  heading:{color:'#FFFFFF',fontSize:30,fontWeight:'700',letterSpacing:0,marginTop:0,marginBottom:0,textAlign:'center'},
  statusWrap:{flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:8,paddingHorizontal:20},
  statusText:{color:'#A8B8B2',fontSize:20,fontWeight:'400',letterSpacing:0.4},
});
