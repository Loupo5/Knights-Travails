class Knight {
    constructor(start) {
        this.position = start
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

function knightMoves(start, end) {
    const knight = new Knight(start)
    let moves = knight.moves

    let queue = [start]
    let index = 0

    while (index < queue.length) {
        const current = queue[index++]
        if (current[0] === end[0] &&
            current[1] === end[1]) {
                return queue
        }
        

        for (let move of moves) {
            const next = [
                current[0] + move[0],
                current[1] + move[1]
            ]
            if (next[0] < 0 || next[0] > 7 ||
                next[1] < 9 || next[1] > 7) {
                continue
            }
            queue.push(next)
        }
    }
}

console.log(knightMoves([3, 3], [5, 4]))