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

type Props = {
  estimatedWaitSeconds?: number | null;
  queuePosition?: number | null;
  status?: string;
};

function ShipIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 720 300" preserveAspectRatio="xMidYMid meet">
      <Defs>
        <LinearGradient id="wingGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#9BFF32" />
          <Stop offset="100%" stopColor="#159A24" />
        </LinearGradient>
        <LinearGradient id="fuselage" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#A7FF42" />
          <Stop offset="42%" stopColor="#54E51A" />
          <Stop offset="100%" stopColor="#087A21" />
        </LinearGradient>
        <LinearGradient id="trail" x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#00DFA0" stopOpacity="0" />
          <Stop offset="72%" stopColor="#00F58B" stopOpacity="0.55" />
          <Stop offset="100%" stopColor="#D8FF9A" stopOpacity="1" />
        </LinearGradient>
      </Defs>
      {/* Long propulsion streaks behind the whole aircraft */}
      <Path d="M0 143 L340 143 L430 148 L430 155 L0 155 Z" fill="url(#trail)" />
      <Path d="M0 126 L355 126 L438 145 L0 135 Z" fill="url(#trail)" opacity="0.55" />
      <Path d="M0 174 L355 174 L438 158 L0 165 Z" fill="url(#trail)" opacity="0.45" />
      <Ellipse cx="435" cy="151" rx="21" ry="34" fill="#40FF46" opacity="0.25" />
      <Ellipse cx="438" cy="151" rx="9" ry="21" fill="#E3FFB9" />
      {/* Tail fins and broad swept wings: keep every part inside the viewBox */}
      <G stroke="#9AFF3C" strokeWidth="3" strokeLinejoin="round">
        <Polygon points="444,133 350,14 405,14 500,132" fill="url(#wingGreen)" />
        <Polygon points="444,168 350,286 405,286 500,169" fill="url(#wingGreen)" />
        <Polygon points="478,132 528,70 565,70 531,137" fill="#159D24" />
        <Polygon points="478,169 528,232 565,232 531,164" fill="#159D24" />
        <Path d="M430 132 L465 112 L493 112 L477 137" fill="#49D91D" />
        <Path d="M430 170 L465 190 L493 190 L477 165" fill="#168C24" />
        <Path d="M428 132 C490 118 586 119 657 143 L704 151 L657 160 C586 183 490 184 428 170 Z" fill="url(#fuselage)" />
        <Path d="M470 137 C535 132 601 133 649 145 L672 151 L649 157 C601 169 535 170 470 165 Z" fill="#102817" stroke="#B6FF69" strokeWidth="3" />
        <Path d="M657 143 L704 151 L657 160 L670 151 Z" fill="#C1FF6B" />
      </G>
      <Path d="M493 139 L635 139" stroke="#C8FF8D" strokeWidth="3" opacity="0.8" />
      <Circle cx="580" cy="151" r="5" fill="#C8FF8D" />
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

function formatWait(seconds?: number | null) {
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds <= 0) return '—';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return mins > 0 ? String(mins).padStart(2,'0') + ':' + String(secs).padStart(2,'0') : '00:' + String(secs).padStart(2,'0');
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

function InfoItem({icon,value,label}: {icon:string;value:string;label:string}) {
  return (
    <View style={styles.infoItem}>
      <Text style={styles.icon}>{icon}</Text>
      <View style={styles.infoText}>
        <Text numberOfLines={1} style={styles.value}>{value}</Text>
        <Text numberOfLines={2} style={styles.label}>{label}</Text>
      </View>
    </View>
  );
}

export default function AdLoadingOverlay({estimatedWaitSeconds,queuePosition,status}: Props) {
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
  const wait = formatWait(estimatedWaitSeconds);
  const position = typeof queuePosition === 'number' && queuePosition > 0 ? String(queuePosition) : '—';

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
      <View style={[styles.infoRow,{width:stageWidth}]}>
        <InfoItem icon="◷" value={wait} label="Tempo estimado"/>
        <View style={styles.divider}/>
        <InfoItem icon="♧" value={position} label="Posição na fila"/>
        <View style={styles.divider}/>
        <InfoItem icon="◉" value={getStatusLabel(status)} label="Status"/>
      </View>
      <Text style={styles.note}>Aguarde enquanto preparamos sua sessão</Text>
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
  infoRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-around',minHeight:76,paddingHorizontal:8},
  infoItem:{flex:1,flexDirection:'row',alignItems:'center',justifyContent:'center',paddingHorizontal:6},
  icon:{fontSize:28,color:'#70F000',marginRight:10},
  infoText:{alignItems:'flex-start',flexShrink:1},
  value:{fontSize:20,fontWeight:'800',color:'#F4F7F2'},
  label:{fontSize:12,color:'#AAB8AC',marginTop:3},
  divider:{width:1,height:54,backgroundColor:'#55D92A',opacity:0.75},
  note:{color:'#718074',fontSize:11,marginTop:15,letterSpacing:0.3},
});
