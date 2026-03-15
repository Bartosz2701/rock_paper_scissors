
// computer choice

function getComputerChoice () {
   const computerChoice = Math.floor(Math.random() * 10);
   if (computerChoice <= 3) {
        return "paper";
   }

   else if (computerChoice >= 4 && computerChoice <= 6) {
        return "rock"
   } 

   else {
        return "scissors"
   }
}

// getting input from user


function getHumanChoice () { 
    let humanChoice = prompt("Please enter: rock, paper or scissors");
    return humanChoice.toLowerCase();
}


// comparing computer and player choices


// function playRound (humanChoice, computerChoice) {
// if (humanChoice == computerChoice) {
//         console.log("Tie.");
        
//     } else if (humanChoice == "rock" && computerChoice == "scissors"){
//         console.log("You win!");
//         humanScore++;
        
//     } else if (humanChoice == "rock" && computerChoice == "paper") {
//         console.log("Computer won!");
//         computerScore++;
        
//     } else if (humanChoice == "paper" && computerChoice == "rock") {
//         console.log("You win!");
//         humanScore++;
        
//     } else if (humanChoice == "paper" && computerChoice == "scissors") {
//         console.log("Computer won!");
//         computerScore++;
        
//     } else if (humanChoice == "scissors" && computerChoice == "rock"){
//         console.log("Computer won!");
//         computerScore++;
        
//     } else if (humanChoice == "scissors" && computerChoice == "paper") {
//         console.log("You win!");
//         humanScore++;
//     } else {
//         console.log("Write a proper value");
        
//     }
// }



// play 5 round of game


let playGame = () => {
    
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    
    
    playRound(humanSelection, computerSelection);
    
    
    function playRound (humanChoice, computerChoice) {
        if (humanChoice == computerChoice) {
            console.log("Tie.");
            
        } else if (humanChoice == "rock" && computerChoice == "scissors"){
            console.log("You win!");
            humanScore++;
            
        } else if (humanChoice == "rock" && computerChoice == "paper") {
            console.log("Computer won!");
            computerScore++;
            
        } else if (humanChoice == "paper" && computerChoice == "rock") {
            console.log("You win!");
            humanScore++;
            
        } else if (humanChoice == "paper" && computerChoice == "scissors") {
            console.log("Computer won!");
            computerScore++;
            
        } else if (humanChoice == "scissors" && computerChoice == "rock"){
            console.log("Computer won!");
            computerScore++;
            
        } else if (humanChoice == "scissors" && computerChoice == "paper") {
            console.log("You win!");
            humanScore++;
        } else {
            console.log("Write a proper value");
            
        }
    }
    
}

let humanScore = 0;
let computerScore = 0;

playGame();
playGame();
playGame();
playGame();
playGame();


        if (humanScore > computerScore) {
            console.log("You won the game!");
            
        } else if (humanScore < computerScore){
            console.log("Computer won the game!");
            
        } else if (humanScore == computerScore){
            console.log("Tie! Play again!!!");
        }

