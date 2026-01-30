//converts square feet into acres
//export
export function sqrfeet2acres(sqrfeet){
    //processing
    let acres = sqrfeet/43560
    //output
    return acres
}

if (import.meta.main) {
    console.log(`"${sqrfeet2acres(43560*2)}"`);
}