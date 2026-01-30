// input cm of snowfall
import {
  Text,
  View,
} from 'react-native';
import { snowremoval } from "../snowremoval.js";

export function Snowremoval({cm}){
return(
    <Text>
        Snow removal of {cm}cm requires a {snowremoval(cm)}
    </Text>
)
}