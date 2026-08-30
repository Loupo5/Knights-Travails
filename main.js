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
    let moves = knight.moves
    let result = []
    for (move of moves) {
        let i = start[0] + move[0]
        let j = start[1] + move[1]
        result.push([i ,j])
    }
    return result
}

console.log(knightMoves([3, 3]))