// input coordinates of two points
import {
  Text,
  View,
} from 'react-native';
import { lineSlope } from '../lineSlope.js';

export function LineSlope({x1, y1, x2, y2}){
return(
    <Text>
        A line from point ({x1}, {y1}) to ({x2}, {y2}) has a slope of {lineSlope(x1,y1,x2,y2)}
    </Text>
)
}