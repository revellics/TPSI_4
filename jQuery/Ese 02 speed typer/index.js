"use strict"

const words = [
	"i", "javascript", "scuola", "programmare", "coding", "veloce",
	"ago", "html", "bootstrap", "jquery", "sviluppo", "tecnologia",
	"gioco", "digitare", "mouse", "tastiera", "logica", "funzione",
	"schermo", "processore", "database", "internet", "algoritmo", "matrice",
	"variabile", "condizione", "ciclo", "evento", "risorsa", "memoria",
	"connessione", "password", "cloud", "server", "debug", "sintassi"
];

let punteggio = 0;
let tempo = 30;
let timer;

let wordDisplay = $("#wordDisplay")
let input = $("#typingInput")
let start = $("#startBtn")

start.on("click",function(){
	tempo = 30
	punteggio = 0
	$(this).prop("disabled", true)
	input.prop("disabled", false)
	wordDisplay.text(words[random(0, words.length)])
	timer = setInterval(()=>{
		tempo--
		$("#time").text(tempo)
		if(tempo==0)
			Fine()
	}, 1000)
})

function random(min, max){
    return Math.floor((max-min) * Math.random()) + min;
}

function Fine(){
	clearInterval(timer)
	// alert("Game over")
	start.prop("disabled", false)
	input.prop("disabled", true)
	wordDisplay.text("")
	input.val("")
}

input.on("input", function(){
	let Scritta = wordDisplay.text()
	let Scrivi = $(this).val()
	console.log(Scritta, Scrivi)
	if(Scritta.startsWith(Scrivi)){
		$(this)
		$(this).addClass("correct").removeClass("wrong")	
	}else{
		$(this).removeClass("correct")
		$(this).addClass("wrong")
	}

})	