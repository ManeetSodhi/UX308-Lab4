//import
import { lineSlope } from "../src/lineSlope.js";

describe("Calculate the slope of a line with two points", function(){
    it ("tests for a slope of 1", function(){
        expect (1).toBe(lineSlope(1, 1, 2, 2))
    })

    it ("tests for a slope of 3", function(){
        expect(3).toBe(lineSlope(1,1,2,4))
    })

    it("tests for a slope of 2", function(){
        expect(2).toBe(lineSlope(0,0,2,4))
    })
})