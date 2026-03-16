const socket = io();
let playerName="";

let questions = [
    {q:"5+5",a:10},
    {q:"5+3",a:8},
    {q:"3+4",a:7},
    {q:"3+3",a:6},
    {q:"2+2",a:4},
];

let currentQuestion = 0;

function loadQuestion(){
    document.getElementById("question").innerText =
    questions[currentQuestion].q;
}

function joinGame(){
    playerName = document.getElementById("name").value;
    socket.emit("joinGame", playerName);
    loadQuestion();
}

function sendAnswer(ans){

    let correct = false;

    if(ans == questions[currentQuestion].a){
        correct = true;
    }

    socket.emit("answer",{
        name: playerName,
        correct: correct
    });

    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    }
}

socket.on("updateScore",(score)=>{

    let list = document.getElementById("scores");
    list.innerHTML="";

    for(let player in score){
        let li = document.createElement("li");
        li.innerText = player + " : " + score[player];
        list.appendChild(li);
    }

});