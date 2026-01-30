//import
import { airQuality } from "../src/airQuality.js";

describe("Tells you the safety of the air based on the AQI", function(){
    it ("tests for Good", function(){
        expect ("Good").toBe(airQuality(45))
    })

    it ("tests for unhealthy", function(){
        expect ("Unhealthy").toBe(airQuality(167))
    })

    it ("tests for outside the scope", function(){
        expect ("Please enter a positive number.").toBe(airQuality(-67))
    })
})