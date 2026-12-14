import React from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Polygon, Stop } from 'react-native-svg';

const AnimatedView = Animated.View;
const SPEED_LINES = Array.from({length: 22}, (_, i) => ({
  top: 6 + ((i * 29) % 88),
  width: 40 + ((i * 31) % 125),
  duration: 800 + ((i * 173) % 1100),
  delay: (i * 97) % 900,
}));

function ShipIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 880 330" preserveAspectRatio="xMidYMid meet">
      <Defs>
        <LinearGradient id="wingGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#B7FF38" />
          <Stop offset="55%" stopColor="#42D91B" />
          <Stop offset="100%" stopColor="#087A24" />
        </LinearGradient>
        <LinearGradient id="bodyGreen" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#D1FF70" />
          <Stop offset="35%" stopColor="#75F51D" />
          <Stop offset="100%" stopColor="#087D27" />
        </LinearGradient>
        <LinearGradient id="engineTrail" x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#00DFA7" stopOpacity="0" />
          <Stop offset="75%" stopColor="#00F5A0" stopOpacity="0.62" />
          <Stop offset="100%" stopColor="#B9FFCB" stopOpacity="1" />
        </LinearGradient>
      </Defs>
      <Path d="M0 155 L390 155 L475 162 L475 169 L0 169 Z" fill="url(#engineTrail)" />
      <Path d="M35 105 L390 145 L475 158 L35 119 Z" fill="url(#engineTrail)" opacity="0.48" />
      <Path d="M35 222 L390 181 L475 169 L35 207 Z" fill="url(#engineTrail)" opacity="0.48" />
      <Ellipse cx="478" cy="165" rx="35" ry="47" fill="#27FF72" opacity="0.22" />
      <Ellipse cx="478" cy="165" rx="13" ry="31" fill="#D7FFB0" />
      <G stroke="#A9FF42" strokeWidth="3" strokeLinejoin="round">
        <Polygon points="465,146 350,10 405,10 526,145" fill="url(#wingGreen)" />
        <Polygon points="465,184 350,320 405,320 526,185" fill="url(#wingGreen)" />
        <Polygon points="486,145 550,75 593,75 544,153" fill="#39C91D" />
        <Polygon points="486,184 550,255 593,255 544,177" fill="#168C29" />
        <Polygon points="505,145 559,118 610,126 548,158" fill="#72E927" />
        <Polygon points="505,184 559,211 610,203 548,171" fill="#168B28" />
        <Path d="M455 145 C520 126 650 127 765 151 L850 165 L765 179 C650 203 520 204 455 185 Z" fill="url(#bodyGreen)" />
        <Path d="M535 147 C610 137 713 139 790 157 L820 165 L790 173 C713 191 610 193 535 183 Z" fill="#071C17" stroke="#B8FF70" strokeWidth="3" />
        <Path d="M850 165 L765 151 L790 165 L765 179 Z" fill="#D4FF83" />
        <Path d="M585 143 L730 143" stroke="#D4FF8C" strokeWidth="3" opacity="0.9" />
        <Path d="M585 187 L730 187" stroke="#0A7427" strokeWidth="3" opacity="0.9" />
      </G>
      <Circle cx="670" cy="165" r="5" fill="#D8FF9C" />
      <Circle cx="477" cy="165" r="8" fill="#F2FFD6" />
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

function getStatusLabel(status?: string) {
  switch (status) {
    case 'WaitingForResources': return 'Na fila';
    case 'Provisioning': return 'Preparando servidor';
    case 'ReadyToConnect': return 'Quase pronto';
    case 'Ad in progress': return 'Anúncio em andamento';
    default: return 'Conectando';
  }
}

export default function AdLoadingOverlay({status}: {status?: string}) {
  const {width,height} = useWindowDimensions();
  const shipMotion = React.useRef(new Animated.Value(0)).current;
  const pulse = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const ship = Animated.loop(Animated.sequence([
      Animated.timing(shipMotion,{toValue:1,duration:1700,easing:Easing.inOut(Easing.sin),useNativeDriver:true}),
      Animated.timing(shipMotion,{toValue:0,duration:1700,easing:Easing.inOut(Easing.sin),useNativeDriver:true}),
    ]));
    const glow = Animated.loop(Animated.sequence([
      Animated.timing(pulse,{toValue:1,duration:750,easing:Easing.inOut(Easing.ease),useNativeDriver:true}),
      Animated.timing(pulse,{toValue:0,duration:750,easing:Easing.inOut(Easing.ease),useNativeDriver:true}),
    ]));
    ship.start(); glow.start();
    return () => {ship.stop();glow.stop();};
  },[shipMotion,pulse]);

  if(width <= height) return null;
  const stageWidth = Math.min(width - 40, 1050);
  const stageHeight = Math.min(height * 0.55, 390);
  const ty = shipMotion.interpolate({inputRange:[0,1],outputRange:[-4,4]});
  const tx = shipMotion.interpolate({inputRange:[0,1],outputRange:[-2,3]});
  const glowOpacity = pulse.interpolate({inputRange:[0,1],outputRange:[0.4,0.95]});
  const glowScale = pulse.interpolate({inputRange:[0,1],outputRange:[0.94,1.05]});

  return (
    <View style={styles.overlay} pointerEvents="none">
      <View style={[styles.stage,{width:stageWidth,height:stageHeight}]}>
        <View style={styles.lines}>{SPEED_LINES.map((line,i)=><SpeedLine key={i} {...line}/>)}</View>
        <AnimatedView style={[styles.glow,{opacity:glowOpacity,transform:[{scaleX:glowScale}]}]}/>
        <AnimatedView style={[styles.ship,{transform:[{translateX:tx},{translateY:ty}]}]}>
          <ShipIllustration/>
        </AnimatedView>
      </View>
      <Text style={styles.heading}>CONECTANDO AO XBOX</Text>
      <View style={styles.statusWrap}>
        <View style={styles.statusDot} />
        <Text style={styles.statusText}>{getStatusLabel(status)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay:{...StyleSheet.absoluteFillObject,zIndex:999,elevation:999,backgroundColor:'#050A07',alignItems:'center',justifyContent:'center',overflow:'hidden',paddingHorizontal:12},
  stage:{position:'relative',alignItems:'center',justifyContent:'center',overflow:'hidden'},
  lines:{...StyleSheet.absoluteFillObject,overflow:'hidden'},
  speedLine:{position:'absolute',left:0,height:2,borderRadius:999,backgroundColor:'#2BEA82'},
  glow:{position:'absolute',left:'3%',right:'3%',top:'50%',height:8,borderRadius:20,backgroundColor:'#24FF77',shadowColor:'#24FF77',shadowOpacity:1,shadowRadius:28,elevation:12},
  ship:{width:'100%',height:'100%',alignItems:'center',justifyContent:'center',zIndex:2},
  heading:{color:'#70F000',fontSize:22,fontWeight:'800',letterSpacing:1.8,marginTop:0,marginBottom:22,textAlign:'center'},
  statusWrap:{flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:24,paddingHorizontal:20},
  statusDot:{width:9,height:9,borderRadius:5,backgroundColor:'#70F000',marginRight:10,shadowColor:'#70F000',shadowOpacity:0.9,shadowRadius:8,elevation:5},
  statusText:{color:'#F4F7F2',fontSize:19,fontWeight:'700',letterSpacing:0.4},
});
