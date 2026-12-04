
// ul for guessed letters

const guessedLettersContainer = document.querySelector(".guessed-letters");

// Guess! button 

const guessButton = document.querySelector(".guess");

// Text Input where you enter letter

const letterInput = document.querySelector(".letter");

// Paragraph containing the word in progress

const wordInProgress = document.querySelector(".word-in-progress");

// Paragraph displaying remaining guesses

const remaining = document.querySelector(".remaining");

// Span in the paragraph of remaing guesses

const remainingNum = document.querySelector(".remaining span");

// Paragraph with messages displayed in response to input 

const message = document.querySelector(".message");

// Button that prompts you to play again

const playAgain = document.querySelector(".play-again");

// Random Word to be guessed

let word = "magnolia";

// Array with all player's guesses 

let guessedLetters = [];

// Maximum number of guesses, changes over time

let remainingGuesses = 8; 



// Funtion that fetches word

const getWord = async function () {
    const res = await fetch("https://gist.githubusercontent.com/skillcrush-curriculum/7061f1d4d3d5bfe47efbfbcfe42bf57e/raw/5ffc447694486e7dea686f34a6c085ae371b43fe/words.txt");
    const words = await res.text(); 
    //console.log(data);
    const wordArray = words.split("\n"); 
    console.log(wordArray);
    const randomIndex = Math.floor(Math.random() * wordArray.length); // random mystery word machine 
    word = wordArray[randomIndex].trim();

    createLetterPlaceholders(word);

};

// Call to trigger the game 

getWord();


//Function to add placeholders for each letter

const createLetterPlaceholders = function(word){ //solution code has given the function "word" as a parameter
  
    const  placeholders = [];

    for (const letter of word){
        console.log(letter);
        placeholders.push("●");
        } 

        wordInProgress.innerText = placeholders.join("");
    };

    //getWord();


 //Event listener for Guess! button

    guessButton.addEventListener("click", function(e){
        e.preventDefault();

        // Capture the input 
        const letterOfChoice = letterInput.value; 
        console.log(letterOfChoice); 

        letterInput.value = "";    //Empty the value of the input    

        message.innerText = "";  //Empty the message paragraph 

        //checkPlayersInput(letterOfChoice);  Not needed anymore 

        // Capture the result of checking the input 
        const resultOfCheckPlayersInput = checkPlayersInput(letterOfChoice);
        console.log(resultOfCheckPlayersInput);

        // If suitable we proceed 

        if (resultOfCheckPlayersInput){

            makeGuess(resultOfCheckPlayersInput);

        }
    });

 // Function to check player's input

    const checkPlayersInput = function (letterOfChoice){ // solution code simply used "input" as a parameter, just semantics 
        //Regular expression 
        const acceptedLetter = /[a-zA-Z]/; 

        //Checks through a funnel of worse case scenarios: 1. If input is empty and prompts, 
        // 2. If more than one character has been entered and prompts, 
        // 3. Whether the input passes the test against the regular expression, i.e, a letter from a to z and prompts.
        // 4. Else returns the input as the player's choice
    
        if (letterOfChoice === ""){
            message.innerText = "Go on! Enter a letter."
         } else if (letterOfChoice.length > 1) {  //.length applies to strings as a property!!!
            message.innerText = "Just one letter, please."
         } else if (!letterOfChoice.match(acceptedLetter)){ 
            message.innerText = "Please, enter a letter from A to Z"
        } else {
            return letterOfChoice;
        }
    };


    // Function to evaluate valid input

    const makeGuess = function(letter){ // "accepts a letter as a parameter"–solution code replaces "letter" for "guess" as a parameter and then uses it directly to reassign the value. 

        const letterUpperCased = letter.toUpperCase();

       if (guessedLetters.includes(letterUpperCased)){
        message.innerText = "You've already guessed that letter, doughnut. Try again.";
        } else {
        guessedLetters.push(letterUpperCased);
        console.log(guessedLetters);

        showGuessedLetters();

        countRemainingGuesses(letter); // letter the player guessed 

        updateWordInProgress(guessedLetters);
        }  
    };

    //Function to Show Guessed Letters updating page with each new guess

    const showGuessedLetters = function () {

        // Empty list first 
        guessedLettersContainer.innerHTML = "";
        
        for (const letter of guessedLetters){
            const li = document.createElement("li");
            li.innerText = letter; 
            guessedLettersContainer.append(li);
        }
    };

    // Function to update the word in progress 

    const updateWordInProgress = function (guessedLetters) {

        const wordUpper = word.toUpperCase();
        const wordArray = wordUpper.split("");

        console.log(wordArray);

        // Empty array where guessed letters replace dots
           const forSwapping = [];
        
        for (const letter of wordArray){
            if (guessedLetters.includes(letter)){
                forSwapping.push(letter); // Solution code uses .push(letter.toUpperCase())
            } else {
                forSwapping.push("●");
            }
        }

        wordInProgress.innerText = forSwapping.join("");

        checkIfPlayerWon();
    

    };

     // Function to count the number of guesses remaining

        const countRemainingGuesses = function (guess){ //guess input as parameter. Using guess makes it easier to handle within the template literal.

        const wordUpperCased = word.toUpperCase();

        //If the guess is correct, validate player, if not let them know and subtract one guess. 

         if (wordUpperCased.includes(guess.toUpperCase())){
            message.innerText = `The letter ${guess} is in the mystery word!!!`;
            
         } else {
            message.innerText = `Sorry, the word doesn't have the letter ${guess}.`;
            remainingGuesses -= 1; 
         }

         // Keeping track bit 

         if (remainingGuesses === 0 ){
             message.innerHTML = `GAME OVER! The mystery word is <span class="highlight">${word}</span>.`; //Going above and beyond ;) Adding a span to the "message" paragragh is .innerHTML territory.
             startOver();

         } else if (remainingGuesses === 1){
            remainingNum.innerText = "1";
         } else {
            remainingNum.innerText = `${remainingGuesses}`;
         }

     };
    

    //Function to check if player has won 

    const checkIfPlayerWon = function (){

         if (wordInProgress.innerText === word.toUpperCase()){ // Solution code has them inverted: word.toUpperCase() === wordInProgress.innerText
            
              message.classList.add("win");
              message.innerHTML = `<p class="highlight">You guessed correct the word! Congrats!</p>`;

              startOver();
        }
        
    };

    // Function to hide guess button, and two other elements and prompt player to play again 

    const startOver = function (){

        guessButton.classList.add("hide");
        remaining.classList.add("hide");
        guessedLettersContainer.classList.add("hide");

        
        if (playAgain.classList.contains("hide")){
            playAgain.classList.remove("hide");
        }
    
    };


    playAgain.addEventListener("click", function(){

        message.classList.remove("win");
        message.innerText = "";
        guessedLettersContainer.innerHTML = "";
        remainingGuesses = 8; 
        guessedLetters = [];
        remainingNum.innerText = "8";
        guessButton.classList.remove("hide");
        remaining.classList.remove("hide");
        guessedLettersContainer.classList.remove("hide");
        playAgain.classList.add("hide");

        getWord();
        

    });
    

    

