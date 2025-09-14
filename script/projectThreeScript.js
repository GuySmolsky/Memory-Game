// Memory Game JavaScript

// DOM Elements
const moves = document.getElementById("moves-count");
const timeValue = document.getElementById("time");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const gameContainer = document.getElementById("game-container");
const result = document.getElementById("result");
const resultMoves = document.getElementById("result-moves");
const resultTime = document.getElementById("result-time");
const playAgainButton = document.getElementById("play-again");

// Game Variables
let cards;
let interval;
let firstCard = false;
let secondCard = false;
let firstCardValue = null;
let secondCardValue = null;
let movesCount = 0;
let seconds = 0;
let minutes = 0;
let isGameActive = false;

// Items for cards (emojis)
const items = [
    { name: "cat", icon: "🐱" },
    { name: "dog", icon: "🐶" },
    { name: "rabbit", icon: "🐰" },
    { name: "fox", icon: "🦊" },
    { name: "bear", icon: "🐻" },
    { name: "panda", icon: "🐼" },
    { name: "monkey", icon: "🐵" },
    { name: "tiger", icon: "🐯" },
    { name: "owl", icon: "🦉" },
    { name: "penguin", icon: "🐧" },
    { name: "lion", icon: "🦁" },
    { name: "frog", icon: "🐸" }
];

// Time Generator
const timeGenerator = () => {
    seconds += 1;
    if (seconds >= 60) {
        minutes += 1;
        seconds = 0;
    }

    // Format time
    let secondsValue = seconds < 10 ? `0${seconds}` : seconds;
    let minutesValue = minutes < 10 ? `0${minutes}` : minutes;
    timeValue.innerHTML = `${minutesValue}:${secondsValue}`;
};

// Moves Counter
const movesCounter = () => {
    movesCount += 1;
    moves.innerHTML = movesCount;
};

// Pick Random Items
const generateRandom = (size = 4) => {
    // Temporary array
    let tempArray = [...items];
    // Card values array
    let cardValues = [];
    // Size should be half (pairs)
    size = (size * size) / 2;

    // Random object selection
    for (let i = 0; i < size; i++) {
        const randomIndex = Math.floor(Math.random() * tempArray.length);
        cardValues.push(tempArray[randomIndex]);
        // Remove selected object to avoid duplicates
        tempArray.splice(randomIndex, 1);
    }

    // Duplicate array to create pairs
    return [...cardValues, ...cardValues];
};

// Shuffle Cards
const shuffleCards = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

// Matrix Generator
const matrixGenerator = (cardValues, size = 4) => {
    gameContainer.innerHTML = "";
    cardValues = shuffleCards(cardValues);

    for (let i = 0; i < size * size; i++) {
        gameContainer.innerHTML += `
            <div class="card" data-card-value="${cardValues[i].name}">
                <div class="card-front">${cardValues[i].icon}</div>
                <div class="card-back">?</div>
            </div>
        `;
    }

    // Grid setting based on size
    gameContainer.style.gridTemplateColumns = `repeat(${size}, 1fr)`;

    // Cards
    cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
        card.addEventListener("click", () => {
            // If the selected card is not matched and the game is active
            if (!card.classList.contains("matched") && isGameActive && !card.classList.contains("flipped")) {
                // Flip the clicked card
                card.classList.add("flipped");

                // If it's the first card (!firstCard since firstCard is initially false)
                if (!firstCard) {
                    // Set firstCard to true so we know the first card is selected
                    firstCard = card;
                    // Store the card's data value for comparison with the second card
                    firstCardValue = card.getAttribute("data-card-value");
                } else {
                    // Increment moves since the user selected a second card
                    movesCounter();
                    // Set the secondCard
                    secondCard = card;
                    // Get the data attribute value of the second card
                    secondCardValue = card.getAttribute("data-card-value");

                    // If both cards match
                    if (firstCardValue === secondCardValue) {
                        // Add matched class to both cards
                        firstCard.classList.add("matched");
                        secondCard.classList.add("matched");

                        // Reset both cards
                        firstCard = false;
                        secondCardValue = null;

                        // Check if all pairs are matched
                        setTimeout(() => {
                            if (document.querySelectorAll(".matched").length === cardValues.length) {
                                endGame();
                            }
                        }, 600);
                    } else {
                        // If the cards don't match, flip them back after a delay
                        let [tempFirst, tempSecond] = [firstCard, secondCard];
                        firstCard = false;
                        secondCard = false;
                        firstCardValue = null;
                        secondCardValue = null;

                        setTimeout(() => {
                            tempFirst.classList.remove("flipped");
                            tempSecond.classList.remove("flipped");
                        }, 700);
                    }
                }
            }
        });
    });
};

// Start game
const startGame = () => {
    isGameActive = true;
    movesCount = 0;
    seconds = 0;
    minutes = 0;

    // Controls and buttons visibility
    startButton.classList.add("hide");
    stopButton.classList.remove("hide");

    // Start timer
    interval = setInterval(timeGenerator, 1000);
    // Initial moves
    moves.innerHTML = movesCount;

    // Generate and start the game
    let cardValues = generateRandom();
    matrixGenerator(cardValues);
};

// Stop game
const stopGame = () => {
    isGameActive = false;
    cards.forEach(card => {
        card.classList.remove("flipped");
        card.classList.remove("matched");
    });

    clearInterval(interval);
    startButton.classList.remove("hide");
    stopButton.classList.add("hide");
};

// End game
const endGame = () => {
    isGameActive = false;
    clearInterval(interval);

    // Show result screen
    resultMoves.innerHTML = movesCount;
    resultTime.innerHTML = timeValue.innerHTML;
    result.classList.add("show");
};

// Initialize game
const initializeGame = () => {
    // Reset values
    isGameActive = false;
    movesCount = 0;
    seconds = 0;
    minutes = 0;

    // UI updates
    timeValue.innerHTML = "00:00";
    moves.innerHTML = 0;
    stopButton.classList.add("hide");
    startButton.classList.remove("hide");

    // Initial game state setup
    let cardValues = generateRandom();
    matrixGenerator(cardValues);

    // Make sure no cards are flipped at start
    cards.forEach(card => {
        card.classList.remove("flipped");
        card.classList.remove("matched");
    });

    // Stop any existing timer
    clearInterval(interval);
};

// Event Listeners
startButton.addEventListener("click", startGame);
stopButton.addEventListener("click", stopGame);
playAgainButton.addEventListener("click", () => {
    result.classList.remove("show");
    initializeGame();
});

// Initialize when the window loads
window.onload = () => {
    // Add hide class to stop button initially
    stopButton.classList.add("hide");
    // Set up initial game state
    initializeGame();
};