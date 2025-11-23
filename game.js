
let currentPlayer = "X";


let board = ["", "", "", "", "", "", "", "", ""];


let gameActive = true;


const winningCombinations = [
    [0, 1, 2], 
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6], 
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8], 
    [2, 4, 6]
];

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");


cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});


resetBtn.addEventListener("click", resetGame);


function handleCellClick(event) {
    const cell = event.target;
    const index = cell.getAttribute("data-index");

   
    if (board[index] !== "" || !gameActive) {
        return;
    }

   
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    
    if (checkWin()) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        highlightWinningCells();
    } else if (boardIsFull()) {
        statusText.textContent = "It's a tie!";
        gameActive = false;
    } else {
      
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Player ${currentPlayer}'s turn`;
    }
}


function checkWin() {
    return winningCombinations.some(combination => {
        const [a, b, c] = combination;
        return (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        );
    });
}


function boardIsFull() {
    return board.every(cell => cell !== "");
}


function highlightWinningCells() {
    winningCombinations.forEach(combination => {
        const [a, b, c] = combination;
        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
           
            document
                .querySelector(`.cell[data-index="${a}"]`)
                .classList.add("winning");
            document
                .querySelector(`.cell[data-index="${b}"]`)
                .classList.add("winning");
            document
                .querySelector(`.cell[data-index="${c}"]`)
                .classList.add("winning");
        }
    });
}


function resetGame() {
    currentPlayer = "X";
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.textContent = `Player ${currentPlayer}'s turn`;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("winning");
    });
}
