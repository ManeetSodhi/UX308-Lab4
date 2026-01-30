// input cm of snowfall
export function snowremoval(cm){
    let equipment = ""
    //processing
    if (cm <= 1){
        equipment = "broom"
    } else if (cm <= 4){
        equipment = "shovel"
    } else if (cm <= 10){
        equipment = "electric snow blower"
    } else if (cm > 10){
        equipment = "gas snow blower"
    } else {
        equipment = "please try a different input"
    }

    //output
    return (equipment)
}

if (import.meta.main) {
    let cm = 78
    console.log(`For ${cm}cm of snow, you need to use a ${snowremoval(cm)}.`);
}