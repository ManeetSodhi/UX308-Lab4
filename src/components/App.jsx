import {Hello} from './Hello.jsx';
import {
  View,
} from 'react-native';
import { Snowremoval } from './Snowremoval.jsx';
import { AirQuality } from './Airquality.jsx';
import { LineSlope } from './Lineslope.jsx';
import { Sqrfeet2acres } from './Sqrfeet2acres.jsx';
import { MowTime } from './Mowtime.jsx';
import { Yee_ha } from './Yee_ha.jsx';

export default function App() {
  return (
    <View>
      <Hello name="Rich" />
      <Hello />
      <Hello name="Biff" />
      <Snowremoval cm={2} />

      <AirQuality AQI={50} />
      <AirQuality AQI={230} />
      <AirQuality AQI={124} />

      <LineSlope x1={1} y1={1} x2={2} y2={2} />
      <LineSlope x1={1} y1={1} x2={2} y2={4} />
      <LineSlope x1={0} y1={0} x2={2} y2={4} />

      <Yee_ha integar={3} />
      <Yee_ha integar={7} />
      <Yee_ha integar={21} />

      <Sqrfeet2acres sqrfeet={43560} />
      <Sqrfeet2acres sqrfeet={43560*2} />
      <Sqrfeet2acres sqrfeet={43560*3} />

      <MowTime lawnLength={4} lawnWidth={4} mowRate={4} />
      <MowTime lawnLength={16} lawnWidth={4} mowRate={2} />
      <MowTime lawnLength={10} lawnWidth={10} mowRate={5} />
    </View>
  );
}

