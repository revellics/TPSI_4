"use strict"

let quadratoSegreto = null;

const boxs = $(".box")
const msgBox = $(messaggio)

$("#btnStart").on("click", function(){
    let index = random(0, boxs.length)
    quadratoSegreto = boxs[index]
    msgBox.text("Indovina il quadrato giusto")
})

boxs.on("click", function(){
    if(!quadratoSegreto){
        msgBox.text("Prima devi premere il pulsante gioca")
        return
    }
    if(this === quadratoSegreto){
        msgBox.text("Bravo, hai indovinato")
        $(this).css("border-color","green")
    }else{
        msgBox.text("Hai sbagiato")
        $(this).css("border-color","red").text("X").off("click")
    }

})

function random(min, max){
    return Math.floor((max-min) * Math.random()) + min;
}