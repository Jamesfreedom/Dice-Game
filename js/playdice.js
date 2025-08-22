document.querySelector("#rollbtn").disabled = true;
document.querySelector("#rollbtn").style.opacity = 0.5;
document.querySelector("#pausegame").disabled = true;
document.querySelector("#pausegame").style.opacity = 0.5;



let countdown = 60;
const rollBtn = document.querySelector("#rollbtn");
const pauseBtn = document.querySelector("#pausegame");
const start = document.querySelector("#start");

function startCountdown() {
    
    document.querySelector("#paused").style.display = "none";
    rollBtn.disabled = false;
    rollBtn.style.opacity = 100;
    pauseBtn.disabled = false;
    pauseBtn.style.opacity = 100;

    start.innerHTML = "Start";

    interval = setInterval(() => {

        let minutes = Math.floor(countdown / 60);
        let seconds = (countdown % 60);

        document.querySelector("#time").innerHTML = (`${minutes.toString().padStart(2, "0")} ${seconds.toString().padStart(2, "0")}`)

        countdown--;

        if (countdown <= 0) {
            document.querySelector("#time").innerHTML = "GAMEOVER!";
            document.querySelector("#gameover").style.display = "block";
            document.querySelector("#result").style.display = "block";
            rollBtn.removeEventListener("click", () => {
                rollBtn.disable = true;
                rollBtn.style.opacity = 0.5;
                rollBtn.style.pointerEvents = "none";
            })
        }
    }, 1000);

}

let playerScore1 = 0;
let playerScore2 = 0;

function rollDice() {

    setTimeout(function () {

        var randomNumber1 = Math.floor(Math.random() * 6) + 1;
        var randomNumber2 = Math.floor(Math.random() * 6) + 1;

        document.querySelector("#dice-img1").setAttribute("src", "image/dice" + randomNumber1 + ".png");
        document.querySelector("#dice-img2").setAttribute("src", "image/dice" + randomNumber2 + ".png");

        var score1 = playerScore1 += randomNumber1;
        var score2 = playerScore2 += randomNumber2;

        var finalScore1 = document.querySelector("#playerscore1").innerHTML = score1;
        var finalScore2 = document.querySelector("#playerscore2").innerHTML = score2;


        if (finalScore1 > finalScore2) {
            document.querySelector("#result").innerHTML = "Player1 WINS!";
        } else if (finalScore1 < finalScore2) {
            document.querySelector("#result").innerHTML = "Player2 WINS!";
        } else {
            document.querySelector("#result").innerHTML = "DRAW!";
        }

    }, 1050);



}



function pauseGame() {
    let pauseGame = false;
    const paused = document.querySelector("#paused");
    const start = document.querySelector("#start");
    const rollBtn = document.querySelector("#rollbtn");

    if (pauseGame = false) {
        startCountdown();
        
    } else if (pauseGame = true) {
        clearInterval(interval);
        paused.style.display = "block";
        start.innerHTML = "Resume";
        rollBtn.disabled = true;
    } else {
        
    }


}
