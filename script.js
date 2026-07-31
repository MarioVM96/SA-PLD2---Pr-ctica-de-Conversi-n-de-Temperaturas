const prompt = require('prompt-sync')()
let flag = false
let Celcius

do {
    try {
        Celcius = Number(prompt("Introduce la temperatura en grados Celcius: "))

        if(isNaN(Celcius)){
            throw new Error("El valor ingresado no es un número.")
        } else{
            flag = true
        }

    } catch (error) {
        console.log(error.message)
    }
} while (!flag)

let Farenheit = toFarenheit(Celcius)

printInfo(Celcius, Farenheit)

function toFarenheit(celcius){
    return (celcius * 1.8) + 32
}

function printInfo(celcius, farenheit) {
    console.log({
        "Grados Celcius": `${celcius} grados`,
        "Grados en Farenheit": `${farenheit} grados`
    })
}