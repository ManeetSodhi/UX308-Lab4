//import
import { sqrfeet2acres } from "../src/sqrfeet2acres.js";

describe("converts square feet into acres", function(){
    it("tests for 43,560 square feet", function(){
        expect (1).toBe(sqrfeet2acres(43560))
    })

    it("tests for 2 acres", function(){
        expect (2).toBe(sqrfeet2acres(43560*2))
    })

    it("tests for 3 acres", function(){
        expect (3).toBe(sqrfeet2acres(43560*3))
    })
})