function getComputerChoice(){
    let num = Math.random()*100;
    if (num <= 33){
        return "Rock";
    }
    else if (num > 33 && num <= 66){
        return "Paper";
    }
    else{
        return "Scissors";
    }
   
}