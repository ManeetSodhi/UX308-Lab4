//import
import { mowTime } from "../src/mowTime.js";

describe("how long would it take to mow teh lawn", function(){
    it("tests for a small lawn", function(){
        expect (2).toBe(mowTime(2,2,2))
    })

    it("tests for a mid sized lawn", function(){
        expect (8).toBe(mowTime(4,4,2))
    })

    it("tests for a huge lawn", function(){
        expect (200).toBe(mowTime(10,100,5))
    })
})