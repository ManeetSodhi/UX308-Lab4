//export
export function yee_ha(integar) {
   //assign variables
   let yee_ha = ""
   
    if (integar % 3 == 0) {
        if (integar % 7 == 0) {
            yee_ha = "Yee Ha"
        } else {
            yee_ha = "Yee"
        }   
    } else if (integar % 7 == 0) {
        yee_ha = "Ha"
    } else {
    yee_ha = "Nada"
    }
    return yee_ha
}

if (import.meta.main) {
    console.log(`"${yee_ha(22)}"`);
}