// input AQI
import {
  Text,
  View,
} from 'react-native';
import { airQuality } from '../airQuality.js';

export function AirQuality({AQI}){
return(
    <Text>
        An AQI of {AQI} is {airQuality(AQI)}
    </Text>
)
}