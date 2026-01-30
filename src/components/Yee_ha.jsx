// input number
import {
  Text,
  View,
} from 'react-native';
import { yee_ha } from '../yee_ha';

export function Yee_ha({integar}){
return(
    <Text>
        {integar} means {yee_ha(integar)}
    </Text>
)
}