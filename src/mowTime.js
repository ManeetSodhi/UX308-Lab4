// how long would it take to mow the lawn given its dimensions?
//export function
export function mowTime(lawnLength, lawnWidth, mowRate){
    
    //processing
    let lawnArea = lawnLength * lawnWidth
    let mowTime = lawnArea / mowRate

    //output
    return mowTime
}

if (import.meta.main) {
    console.log(`"${mowTime(2, 2, 4)}"`);
}