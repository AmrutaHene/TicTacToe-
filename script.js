const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board, cur, over, scores = { X: 0, O: 0, D: 0 };

function init() {
  board = Array(9).fill('');
  cur = 'X';
  over = false;
  document.querySelectorAll('.cell').forEach(c => {
    c.textContent = '';
    c.className = 'cell';
  });
  setStatus('X goes first');
}

function setStatus(msg) {
  document.getElementById('status').textContent = msg;
}

function updateScores() {
  document.getElementById('score-x').textContent = scores.X;
  document.getElementById('score-o').textContent = scores.O;
  document.getElementById('score-d').textContent = scores.D;
}

function checkWin() {
  for (const [a, b, c] of WINS) {
    if (board[a] && board[a] === board[b] && board[b] === board[c]) return [a, b, c];
  }
  return null;
}

document.getElementById('board').addEventListener('click', e => {
  const cell = e.target.closest('.cell');
  if (!cell || over) return;
  const i = +cell.dataset.i;
  if (board[i]) return;

  board[i] = cur;
  cell.textContent = cur;
  cell.classList.add('taken', cur === 'X' ? 'x-mark' : 'o-mark');

  const win = checkWin();
  if (win) {
    win.forEach(idx => document.querySelector(`[data-i="${idx}"]`).classList.add('winner'));
    setStatus(cur + ' wins! 🎉');
    scores[cur]++;
    updateScores();
    over = true;
  } else if (board.every(Boolean)) {
    setStatus("It's a draw!");
    scores.D++;
    updateScores();
    over = true;
  } else {
    cur = cur === 'X' ? 'O' : 'X';
    setStatus(cur + "'s turn");
  }
});

document.getElementById('reset-btn').addEventListener('click', init);

init();