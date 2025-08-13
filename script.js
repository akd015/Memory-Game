// script.js

// Game state variables
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let canFlip = true;

// Card symbols
const symbols = ['🎮', '🎯', '🎨', '🎪', '🎭', '🎲', '🎸', '🎺'];

/**
 * Initialize the game by creating and shuffling cards
 */
function initGame() {
    const gameBoard = document.getElementById('gameBoard');
    gameBoard.innerHTML = '';
    
    // Reset game state
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    canFlip = true;
    
    updateScore();

    // Create pairs of cards
    const cardPairs = [...symbols, ...symbols];
    
    // Shuffle cards using Fisher-Yates algorithm
    for (let i = cardPairs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cardPairs[i], cardPairs[j]] = [cardPairs[j], cardPairs[i]];
    }

    // Create card elements
    cardPairs.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.dataset.symbol = symbol;
        card.dataset.index = index;
        
        card.innerHTML = `
            <div class="card-front">?</div>
            <div class="card-back">${symbol}</div>
        `;
        
        card.addEventListener('click', () => flipCard(card));
        gameBoard.appendChild(card);
        cards.push(card);
    });
}

/**
 * Handle card flip logic
 * @param {HTMLElement} card - The card element to flip
 */
function flipCard(card) {
    // Prevent flipping if game is locked or card is already flipped/matched
    if (!canFlip || card.classList.contains('flipped') || card.classList.contains('matched')) {
        return;
    }

    card.classList.add('flipped');
    flippedCards.push(card);

    // Check for match when two cards are flipped
    if (flippedCards.length === 2) {
        canFlip = false;
        moves++;
        updateScore();
        
        // Give player time to see both cards before checking match
        setTimeout(() => {
            checkMatch();
        }, 1000);
    }
}

/**
 * Check if the two flipped cards match
 */
function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.symbol === card2.dataset.symbol) {
        // Match found
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        
        // Check if game is won
        if (matchedPairs === 8) {
            showWinMessage();
        }
    } else {
        // No match - flip cards back
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
    }
    
    // Reset for next turn
    flippedCards = [];
    canFlip = true;
    updateScore();
}

/**
 * Update the score display
 */
function updateScore() {
    document.getElementById('moves').textContent = moves;
    document.getElementById('matches').textContent = matchedPairs;
}

/**
 * Display the win message
 */
function showWinMessage() {
    document.getElementById('finalMoves').textContent = moves;
    document.getElementById('winMessage').style.display = 'block';
    
    // Auto-hide message after 3 seconds
    setTimeout(() => {
        document.getElementById('winMessage').style.display = 'none';
    }, 3000);
}

/**
 * Reset the game to initial state
 */
function resetGame() {
    document.getElementById('winMessage').style.display = 'none';
    initGame();
}

// Initialize the game when page loads
document.addEventListener('DOMContentLoaded', initGame);
