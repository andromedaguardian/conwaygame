function draw_grid(game, width, height, c_size){
    for(let x = 0; x < width; x+=c_size){
        line(x, 0, x, height);
    }
    for(let y = 0; y < height; y+=c_size) {
        line(0, y, width, y);
    }


    for (let i = 0; i < game.length; i++) {
      for (let j = 0; j < game[i].length; j++) {
        if (game[i][j] === LIVE) {
            square(j * c_size, i * c_size, c_size);
        }
      }
    }

}