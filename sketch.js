const LIVE = 1;
const DEAD = 0;

let c_size, rows, cols, game;

function setup() {
  createCanvas(400, 400);
  c_size = 10;
  rows = Math.floor(height / c_size);
  cols = Math.floor(width / c_size);
  game = Array.from({ length: rows }, () => Array(cols).fill(DEAD));
  start_random_game(0.5);
}

function draw() {
  background(240);
  stroke(180);
  fill(0);
  draw_grid(game, width, height, c_size);
  conway_rules(game);
}

function conway_rules(game) {
    // aplica as regras do conway's game of life
}

function count_n(game, i, j){
    // conta o numero de vizinhos de uma celula
}

function check_cell(game, i, j){
    // verifica se a celula é valida e retorna o seu valor
    // se for invalida retorna zero
}

function start_random_game(p) {
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (random() < p) {
        game[i][j] = LIVE;
      }
    }
  }
}
