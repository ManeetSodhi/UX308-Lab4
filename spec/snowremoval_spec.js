//import
import { snowremoval } from "../src/snowremoval.js";

describe("what equipment you need for different amounts of snow", function(){
    it("tests for a broom", function(){
        let equipment = snowremoval(1)
        expect (equipment).toBe("broom")
    })

    it("tests for a electric snow blower", function(){
        expect ("electric snow blower").toBe(snowremoval(8))
    })
})