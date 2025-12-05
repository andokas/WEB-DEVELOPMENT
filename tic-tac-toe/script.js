// Gameboard Module (IIFE) - Manages the game board state
const Gameboard = (() => {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const setMark = (index, mark) => {
        if (index >= 0 && index < 9 && board[index] === "") {
            board[index] = mark;
            return true;
        }
        return false;
    };

    const resetBoard = () => {
        board = ["", "", "", "", "", "", "", "", ""];
    };

    const isCellEmpty = (index) => board[index] === "";

    return {
        getBoard,
        setMark,
        resetBoard,
        isCellEmpty
    };
})();

// Player Factory - Creates player objects
const Player = (name, marker) => {
    return { name, marker };
};

// GameController Module (IIFE) - Controls game flow and logic
const GameController = (() => {
    let players = [];
    let currentPlayerIndex = 0;
    let gameActive = false;
    let gameOver = false;

    const winningCombinations = [
        [0, 1, 2], // Top row
        [3, 4, 5], // Middle row
        [6, 7, 8], // Bottom row
        [0, 3, 6], // Left column
        [1, 4, 7], // Middle column
        [2, 5, 8], // Right column
        [0, 4, 8], // Diagonal top-left to bottom-right
        [2, 4, 6]  // Diagonal top-right to bottom-left
    ];

    const initGame = (player1Name, player2Name) => {
        players = [
            Player(player1Name, "X"),
            Player(player2Name, "O")
        ];
        currentPlayerIndex = 0;
        gameActive = true;
        gameOver = false;
        Gameboard.resetBoard();
    };

    const getCurrentPlayer = () => players[currentPlayerIndex];

    const switchPlayer = () => {
        currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
    };

    const checkWinner = () => {
        const board = Gameboard.getBoard();
        
        for (let combination of winningCombinations) {
            const [a, b, c] = combination;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return {
                    winner: getCurrentPlayer(),
                    winningCombination: combination
                };
            }
        }
        return null;
    };

    const checkTie = () => {
        const board = Gameboard.getBoard();
        return board.every(cell => cell !== "");
    };

    const playTurn = (index) => {
        if (!gameActive || gameOver) {
            return { success: false, message: "Game is not active" };
        }

        if (!Gameboard.isCellEmpty(index)) {
            return { success: false, message: "Cell is already taken" };
        }

        const currentPlayer = getCurrentPlayer();
        Gameboard.setMark(index, currentPlayer.marker);

        // Check for winner
        const winResult = checkWinner();
        if (winResult) {
            gameOver = true;
            gameActive = false;
            return {
                success: true,
                gameOver: true,
                winner: winResult.winner,
                winningCombination: winResult.winningCombination
            };
        }

        // Check for tie
        if (checkTie()) {
            gameOver = true;
            gameActive = false;
            return {
                success: true,
                gameOver: true,
                tie: true
            };
        }

        // Continue game
        switchPlayer();
        return {
            success: true,
            gameOver: false,
            nextPlayer: getCurrentPlayer()
        };
    };

    const isGameActive = () => gameActive;

    const resetGame = () => {
        currentPlayerIndex = 0;
        gameActive = true;
        gameOver = false;
        Gameboard.resetBoard();
    };

    return {
        initGame,
        getCurrentPlayer,
        playTurn,
        isGameActive,
        resetGame
    };
})();

// DisplayController Module (IIFE) - Handles DOM manipulation and user interactions
const DisplayController = (() => {
    const gameboardElement = document.getElementById("gameboard");
    const cells = document.querySelectorAll(".cell");
    const turnDisplay = document.getElementById("turnDisplay");
    const resultDisplay = document.getElementById("resultDisplay");
    const startBtn = document.getElementById("startBtn");
    const restartBtn = document.getElementById("restartBtn");
    const player1Input = document.getElementById("player1");
    const player2Input = document.getElementById("player2");

    const init = () => {
        startBtn.addEventListener("click", startGame);
        restartBtn.addEventListener("click", restartGame);
        
        cells.forEach(cell => {
            cell.addEventListener("click", handleCellClick);
        });
    };

    const startGame = () => {
        const player1Name = player1Input.value.trim() || "Player 1";
        const player2Name = player2Input.value.trim() || "Player 2";

        GameController.initGame(player1Name, player2Name);
        
        // Disable input fields
        player1Input.disabled = true;
        player2Input.disabled = true;
        startBtn.style.display = "none";
        restartBtn.style.display = "block";

        renderBoard();
        updateTurnDisplay();
        resultDisplay.textContent = "";
        gameboardElement.classList.remove("disabled");
    };

    const restartGame = () => {
        GameController.resetGame();
        renderBoard();
        updateTurnDisplay();
        resultDisplay.textContent = "";
        gameboardElement.classList.remove("disabled");
    };

    const handleCellClick = (e) => {
        if (!GameController.isGameActive()) return;

        const index = parseInt(e.target.dataset.index);
        const result = GameController.playTurn(index);

        if (result.success) {
            renderBoard();

            if (result.gameOver) {
                handleGameOver(result);
            } else {
                updateTurnDisplay();
            }
        }
    };

    const renderBoard = () => {
        const board = Gameboard.getBoard();
        cells.forEach((cell, index) => {
            cell.textContent = board[index];
            cell.classList.remove("taken", "X", "O", "winner");
            
            if (board[index] !== "") {
                cell.classList.add("taken", board[index]);
            }
        });
    };

    const updateTurnDisplay = () => {
        const currentPlayer = GameController.getCurrentPlayer();
        turnDisplay.textContent = `${currentPlayer.name}'s turn (${currentPlayer.marker})`;
    };

    const handleGameOver = (result) => {
        gameboardElement.classList.add("disabled");
        turnDisplay.textContent = "";

        if (result.tie) {
            resultDisplay.textContent = "It's a tie!";
        } else if (result.winner) {
            resultDisplay.textContent = `${result.winner.name} wins!`;
            
            // Highlight winning combination
            if (result.winningCombination) {
                result.winningCombination.forEach(index => {
                    cells[index].classList.add("winner");
                });
            }
        }
    };

    return {
        init
    };
})();

// Initialize the game when DOM is loaded
DisplayController.init();
