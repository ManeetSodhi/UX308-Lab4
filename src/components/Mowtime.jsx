// input mow area and rate
import {
  Text,
  View,
} from 'react-native';
import { mowTime } from '../mowTime.js';

export function MowTime({lawnLength, lawnWidth, mowRate}){
return(
    <Text>
        If you are mowing a lawn that is {lawnLength}m by {lawnWidth}m at a rate of {mowRate}m per minute, it would take you {mowTime(lawnLength, lawnWidth, mowRate)} minutes to finish mowing the lawn.
    </Text>
)
}