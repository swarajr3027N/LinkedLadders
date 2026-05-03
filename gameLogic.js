// gameLogic.js

// The "Map" of the board
// Key = Starting Tile, Value = Destination Tile
const boardModifiers = {
    // Ladders (Going Up)
    4: 14,
    9: 31,
    21: 42,
    28: 84,
    51: 67,
    71: 91,
    80: 100,

    // Snakes (Going Down)
    17: 7,
    54: 34,
    62: 19,
    64: 60,
    87: 24,
    93: 73,
    95: 75,
    98: 79
};

/**
 * Checks if a player landed on a snake or ladder.
 * @param {number} position - The tile the player just landed on.
 * @returns {number} - The final position after any jumps.
 */
function checkTile(position) {
    // If the position exists in our map, return the destination, 
    // otherwise return the original position.
    return boardModifiers[position] || position;
}

module.exports = { checkTile };
function calculateMove(currentPosition, diceRoll) {
    let newPosition = currentPosition + diceRoll;

    // Boundary Check: Must land exactly on 100
    if (newPosition > 100) {
        return currentPosition; // Stay put if the roll is too high
    }

    // Check for Snakes or Ladders
    newPosition = checkTile(newPosition);

    return newPosition;
}
