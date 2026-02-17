const board = document.getElementById("board");
const statusText = document.getElementById("status");
let cells = Array(9).fill("");
let currentPlayer = "X";
let active = true;

const winCombos = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

function createBoard() {
    board.innerHTML = "";
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.id = `cell-${i}`;
        cell.addEventListener("click", () => handleMove(i));
        board.appendChild(cell);
    }
}

function handleMove(index) {
    if (cells[index] !== "" || !active) return;
    cells[index] = currentPlayer;
    const cellElement = document.getElementById(`cell-${index}`);
    cellElement.innerText = currentPlayer;
    cellElement.setAttribute("data-player", currentPlayer);
    cellElement.classList.add("taken");

    const win = checkWin();
    if (win) {
        statusText.innerText = `Player ${currentPlayer} Wins! 🏆`;
        statusText.style.color = "#00e676";
        active = false;
        highlightWin(win);
        celebrate();
        return;
    }

    if (cells.every(cell => cell !== "")) {
        statusText.innerText = "It's a Draw! 🤝";
        statusText.style.color = "#FF9800";
        active = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerText = `Player ${currentPlayer}'s Turn`;
    statusText.style.color = currentPlayer === "X" ? "#2196F3" : "#f44336";
}

function checkWin() {
    for (let combo of winCombos) {
        const [a, b, c] = combo;
        if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) return combo;
    }
    return null;
}

function highlightWin(combo) {
    combo.forEach(index => document.getElementById(`cell-${index}`).classList.add("win"));
}

function restartGame() {
    cells = Array(9).fill("");
    currentPlayer = "X";
    active = true;
    statusText.innerText = "Player X's Turn";
    statusText.style.color = "#2196F3";
    document.querySelectorAll(".cell").forEach(cell => {
        cell.innerText = "";
        cell.classList.remove("win", "taken");
        cell.removeAttribute("data-player");
    });
}

function celebrate() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.animationDuration = (Math.random() * 2 + 1) + "s";
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 2000);
    }
}

// Start the game
createBoard();
