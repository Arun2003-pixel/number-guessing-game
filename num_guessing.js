let secretNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 5;

for (let i = 1; i <= attempts; i++) {

    let guess = prompt("Attempt " + i + ": Guess a number between 1 and 10");

    if (guess == secretNumber) {
        console.log("Congratulations! You guessed the number.");
        break;
    } 
    else if (i === attempts) {
        console.log("Sorry! You failed. The correct number was " + secretNumber);
    } 
    else {
        console.log("Wrong guess! Try again.");
    }
}