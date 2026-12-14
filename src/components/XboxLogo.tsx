import React from 'react';
import {View, StyleSheet} from 'react-native';
import Svg, {Path, Rect} from 'react-native-svg';

interface Props {
  size?: number;
  color?: string;
}

// Vector redraw of the official Xbox mark supplied for Xcloud.
const XboxLogo: React.FC<Props> = ({size = 30, color = '#107C10'}) => {
  return (
    <View style={[styles.container, {width: size, height: size}]}>
      <Svg width={size} height={size} viewBox="0 0 1280 1280">
        <Rect x="0" y="0" width="1280" height="1280" fill={color} />
        <Path fill="#FFFFFF" d="M640,557 603,586 556,628 501,683 438,755 407,796 377,843 359,880 350,913 350,935 353,945 361,957 398,986 433,1008 476,1029 518,1044 564,1055 613,1061 665,1061 715,1055 764,1043 805,1028 856,1002 897,974 920,954 927,941 929,931 927,905 915,870 888,821 852,770 811,720 766,671 701,608 Z" />
        <Path fill="#FFFFFF" d="M915,337 890,345 846,371 793,414 756,452 813,525 867,604 908,672 941,736 959,779 973,825 978,862 974,895 997,862 1020,820 1034,787 1047,746 1056,702 1060,665 1058,590 1051,548 1042,514 1027,473 1007,432 980,390 948,351 934,338 Z" />
        <Path fill="#FFFFFF" d="M363,337 349,337 342,340 305,382 273,430 252,472 235,519 227,550 220,593 218,618 219,676 223,708 233,753 258,820 281,862 304,895 301,880 301,849 304,830 319,779 337,736 371,670 418,593 476,510 523,451 475,405 434,372 391,346 Z" />
        <Path fill="#FFFFFF" d="M419,279 466,278 510,286 571,307 639,341 693,313 764,287 812,278 859,280 848,272 815,255 762,235 712,223 672,218 607,218 543,228 473,251 Z" />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
});

export default React.memo(XboxLogo);
