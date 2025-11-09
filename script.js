// Ambil elemen DOM
const statusDiv = document.getElementById('status');
const gameBoard = document.getElementById('game-board');
const resetButton = document.getElementById('reset-btn');
const cells = document.querySelectorAll('.cell');

// Variabel Game State
let board = ['', '', '', '', '', '', '', '', '']; // Array untuk melacak status papan
let currentPlayer = 'X';
let gameActive = true;

// Kombinasi kemenangan
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Baris
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Kolom
    [0, 4, 8], [2, 4, 6]             // Diagonal
];

// Fungsi untuk menangani klik sel
function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    // Cek apakah permainan masih aktif dan sel belum terisi
    if (board[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    // Lakukan gerakan
    handlePlayerMove(clickedCell, clickedCellIndex);
    checkResult();
    
    // Jika game masih aktif, ganti giliran
    if (gameActive) {
        changePlayer();
    }
}

// Menandai sel yang diklik
function handlePlayerMove(cell, index) {
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer);
}

// Mengganti pemain dan memperbarui status
function changePlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDiv.innerHTML = `Giliran **Pemain ${currentPlayer}**`;
}

// Cek apakah ada pemenang atau seri
function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = board[winCondition[0]];
        let b = board[winCondition[1]];
        let c = board[winCondition[2]];

        // Jika salah satu sel kosong, lewati
        if (a === '' || b === '' || c === '') {
            continue;
        }
        
        // Cek jika ketiga sel sama (Menang!)
        if (a === b && a === c) {
            roundWon = true;
            // Tandai sel kemenangan
            winCondition.forEach(index => {
                document.querySelector(`[data-index="${index}"]`).classList.add('win');
            });
            break;
        }
    }

    if (roundWon) {
        statusDiv.innerHTML = `**Pemain ${currentPlayer} Menang!** 🎉`;
        gameActive = false;
        return;
    }

    // Cek jika Seri (Tidak ada sel kosong, dan tidak ada yang menang)
    let roundDraw = !board.includes('');
    if (roundDraw) {
        statusDiv.innerHTML = `Permainan **Seri!** 🤝`;
        gameActive = false;
        return;
    }
}

// Fungsi untuk mereset permainan
function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    statusDiv.innerHTML = 'Giliran **Pemain X**';

    // Bersihkan semua sel
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('X', 'O', 'win');
    });
}

// Tambahkan event listener ke setiap sel
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

// Tambahkan event listener ke tombol reset
resetButton.addEventListener('click', resetGame);