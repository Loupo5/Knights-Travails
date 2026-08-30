class Knight {
    constructor(start) {
        this.start = start
        this.moves = this.#getLegalMoves()
    }

    #getLegalMoves() {
        let moves = [
            [2, 1], [1, 2], [2, -1],
            [1, -2], [-2, 1], [-2, -1],
            [-2, -1], [-1, 2]
        ]
        return moves
    }
}
/*class Board {
    constructor() {
        this.board = this.#buildBoard()
    }

    #buildBoard() {
        let board = []
        for (let i=0; i<8; i++) {
            board.push(new Array(8))
        }
        return board
    }
}*/

function knightMoves(start, end) {
    const knight = new Knight(start)
    return knight
}

console.log(knightMoves([3, 3]))