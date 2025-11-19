
function getComputerChoice(){
    let computerChoice = Math.random()*100;
    if (computerChoice <= 33){
        return "rock";
    }
    else if (computerChoice > 33 && computerChoice <= 66){
        return "paper";
    }
    else{
        return "scissors";
    }
}

function getHumanChoice(){
    return prompt("Please choose rock, paper, or scissors:").toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

    function playRound(humanChoice, computerChoice){
    if (humanChoice == computerChoice){
        alert("Draw! Try again.");
        }
    else if (humanChoice == "rock" && computerChoice == "paper"){
        alert("You lose! Paper beats rock.");
        computerScore++;
    }
    else if (humanChoice == "paper" && computerChoice == "rock"){
        alert("You win! Paper beats rock.");
        humanScore++;
    }
    else if (humanChoice == "scissors" && computerChoice == "rock"){
        alert("You lose! Rock beats scissors.");
        computerScore++;
    }
    else if (humanChoice == "rock" && computerChoice == "scissors"){
        alert("You win! Rock beats scissors.");
        humanScore++;
    }
    else if (humanChoice == "scissors" && computerChoice == "paper"){
        alert("You win! Scissors beats paper.");
        humanScore++;        
    }
    else if (humanChoice == "paper" && computerChoice == "scissors"){
        alert("You lose! Scissors beats paper.");
        computerScore++;
    }
    else {
        alert("Bad input, try again.");
    }
}

function playGame(){
    for(let num = 0; num < 5; num++){
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        alert("You: " + humanSelection + "    \nComputer: " + computerSelection);
        playRound(humanSelection, computerSelection);
    }
    alert("Final score: \nYou: " + humanScore + "  \nComputer: " + computerScore)
    if (humanScore > computerScore){
        alert("You win the game!")
    }
    else if (humanScore < computerScore){
        alert("You lose! Try again.");
    }
    else {
        alert("It's a tie! Try again.");
    }
}

playGame();