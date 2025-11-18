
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
        console.log("Draw! Try again.");
        }
    else if (humanChoice == "rock" && computerChoice == "paper"){
        console.log("You lose! Paper beats rock.");
        computerScore++;
    }
    else if (humanChoice == "paper" && computerChoice == "rock"){
        console.log("You win! Paper beats rock.");
        humanScore++;
    }
    else if (humanChoice == "scissors" && computerChoice == "rock"){
        console.log("You lose! Rock beats scissors.");
        computerScore++;
    }
    else if (humanChoice == "rock" && computerChoice == "scissors"){
        console.log("You win! Rock beats scissors.");
        humanScore++;
    }
    else if (humanChoice == "scissors" && computerChoice == "paper"){
        console.log("You win! Scissors beats paper.");
        humanScore++;        
    }
    else if (humanChoice == "paper" && computerChoice == "scissors"){
        console.log("You lose! Scissors beats paper.");
        computerScore++;
    }
    else {
        console.log("Bad input, try again.");
    }
}

function playGame(){
    for(let num = 0; num < 5; num++){
        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();
        console.log("You: " + humanSelection);
        console.log("Computer: " + computerSelection);
        playRound(humanSelection, computerSelection);
    }
    console.log("Final score: ");
    console.log("You: " + humanScore)
    console.log("Computer: " + computerScore)
    if (humanScore > computerScore){
        console.log("You win the game!")
    }
    else if (humanScore < computerScore){
        console.log("You lose! Try again.");
    }
    else {
        console.log("It's a tie! Try again.");
    }
}

playGame();