let score = 0
let score2= 0 
let scoreEl2 = document.getElementById("score-el2")
let scoreEl = document.getElementById("score-el")


function add1Home(amount){
    score += amount;
    scoreEl2.textContent = score;
}

function addGuest(amount){
    score2 += amount
    scoreEl.textContent = score2
}
