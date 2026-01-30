import { yee_ha } from "../src/yee_ha.js"

describe("yee ha", function(){
    it("tests for yee", function(){
        expect ("Yee").toBe(yee_ha(3))
    })

    it("tests for ha", function(){
        expect ("Ha").toBe(yee_ha(7))
    })

    it("tests for yee ha", function(){
        expect ("Yee Ha").toBe(yee_ha(21))
    })

    it("tests for nada", function(){
        expect ("Nada").toBe(yee_ha(4))
    })
})