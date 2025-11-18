function getComputerChoice(){
    let computerChoice = Math.random()*100;
    if (computerChoice <= 33){
        return "Rock";
    }
    else if (computerChoice > 33 && computerChoice <= 66){
        return "Paper";
    }
    else{
        return "Scissors";
    }
}

function getHumanChoice(){
    let humanChoice = prompt("Please type Rock, Paper, or Scissors:");
}

