
// computer choice

function getComputerChoice () {
   const computerChoice = Math.floor(Math.random() * 3);
   if (computerChoice === 0) {
        return "paper";
   }

   else if (computerChoice === 1) {
       return "rock"
    } 
    
    else {
        return "scissors"
    }
}
let humanScore = 0;
let computerScore = 0;
const humanScoreDisplay = document.querySelector("#human_score");
const computerScoreDisplay = document.querySelector("#computer_score");


const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const result = document.querySelector("#result");
const resetBtn = document.querySelector("#reset");


rockBtn.addEventListener("click", () => {
    playRound("rock", getComputerChoice());
});

paperBtn.addEventListener("click", () => {
    playRound("paper", getComputerChoice());
});

scissorsBtn.addEventListener("click", () => {
    playRound("scissors", getComputerChoice())
});

resetBtn.addEventListener("click", () => {
    resetGame();
});


function resetGame () {
    humanScore = 0;
    computerScore = 0;
    
    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;

     rockBtn.disabled = false;
     paperBtn.disabled = false;
     scissorsBtn.disabled = false;

    result.textContent = "";
}

function endGame () {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;
}

function playRound (humanChoice, computerChoice) {
    
    if (humanChoice === computerChoice) {
        result.textContent = "Tie";
        
    } else if (humanChoice === "rock" && computerChoice === "scissors"){
        result.textContent = "You win!";
        humanScore++;
        
    } else if (humanChoice === "rock" && computerChoice === "paper") {
        result.textContent = "Computer won!";
        computerScore++;
        
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            result.textContent = "You win!";
            humanScore++;
            
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            result.textContent = "Computer won!";
            computerScore++;
            
        } else if (humanChoice === "scissors" && computerChoice === "rock"){
            result.textContent = "Computer won!";
            computerScore++;
            
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            result.textContent = "You win!";
            humanScore++;
        } else {
            result.textContent = "Write a proper value";
            
        }

        humanScoreDisplay.textContent = humanScore;
        computerScoreDisplay.textContent = computerScore;
        
        if (humanScore === 5) {
            result.textContent = "You won the game!";
            endGame();

                } else if (computerScore === 5){
                    result.textContent = "Computer won the game!";
                   endGame();
            }
        }





