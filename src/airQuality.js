//compute air quality
//export function
export function airQuality(AQI) {
    //processing
    let quality = ""
    if (AQI > 300) {
        quality = "Hazardous"
    } else if (AQI > 200) {
        quality = "Very Unhealthy"
    } else if (AQI > 150) {
        quality = "Unhealthy"
    } else if (AQI > 100) {
        quality = "Unhealthy for Sensitive Groups"
    } else if (AQI > 50) {
        quality = "Moderate"
    } else if (AQI >= 0) {
        quality = "Good"
    } else {
        quality = "Please enter a positive number."
    }
    //output
    return quality
}

if (import.meta.main) {
    console.log(`"${airQuality(0)}, ${airQuality(67)}, ${airQuality(124)}, ${airQuality(176)}, ${airQuality(201)}, ${airQuality(350)}, ${airQuality(-45)}"`);
}