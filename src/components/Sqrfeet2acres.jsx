// input square feet
import {
  Text,
  View,
} from 'react-native';
import { sqrfeet2acres } from '../sqrfeet2acres.js';

export function Sqrfeet2acres({sqrfeet}){
return(
    <Text>
        {sqrfeet} square feet is {sqrfeet2acres(sqrfeet)} acres
    </Text>
)
}