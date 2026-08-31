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

    let queue = [{position: start, parent: null}]
    let index = 0

    while (index < queue.length) {
        const current = queue[index++]
        if (current.position[0] === end[0] &&
            current.position[1] === end[1]) {
                return [current.position, current.parent]
        }
        

        for (let move of moves) {
            const next = [
                current.position[0] + move[0],
                current.position[1] + move[1]
            ]
            if (next[0] < 0 || next[0] > 7 ||
                next[1] < 0 || next[1] > 7) {
                continue
            }
            if (!queue.some((loc) => {
                loc.position[0] === next[0] &&
                loc.position[1] === next[1]
            })) {
                
                queue.push({position: next, parent: current.position})
            }
        }
    }
}

console.log(knightMoves([3, 3], [7, 5]))