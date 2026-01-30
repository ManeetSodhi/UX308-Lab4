//calculate teh slope of a line with two coordinates
//export function
export function lineSlope(x1, y1, x2, y2){
    //processing
    let xChange = x2 - x1
    let yChange = y2 - y1
    let slope = yChange / xChange
    //output
    return slope
}

if (import.meta.main) {
    let x1 = 0
    let y1 = 0
    let x2 = 2
    let y2 = 4
    console.log(`${lineSlope(x1, y1, x2, y2)}`);
}