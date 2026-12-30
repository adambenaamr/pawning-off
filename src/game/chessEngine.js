import { Chess } from "chess.js";

export function createChessGame() {
  return new Chess();
}

/**
 *
 * @param {import('chess.js').Chess} game - The chess game instance.
 * @param {string} square - The square to check (e.g., 'e4)
 * @returns {Array<Object|string>} An array of legal moves.
 */
export function getLegalMoves(game, square) {
  if (!square) {
    return [];
  }

  return game.moves({ square, verbose: true });
}

/**
 *
 * @param {import('chess.js').Chess} game - The chess game instance.
 * @returns null
 */
export function getGameStatus(game) {
  if (game.isCheckmate()) {
    return {
      title: "Checkmate",
      detail: `${game.turn() == "w" ? "black" : "White"} wins`,
      terminal: true,
    };
  }

  if (game.isStalemate()) {
    return {
      title: "Draw",
      detail: "Stalemate",
      terminal: true,
    };
  }

  if (game.isThreefoldRepetition()) {
    return {
      title: "Draw",
      detail: "Threefold repetition",
      terminal: true,
    };
  }

  if (game.isInsufficientMaterial()) {
    return {
      title: "Draw",
      detail: "Insufficient materal",
      terminal: true,
    };
  }

  if (game.isDraw()) {
    return {
      title: "Draw",
      detail: "Draw by chess rules",
      terminal: true,
    };
  }

  return {
    title: game.isCheck() ? "Check" : "In progress",
    detail: `${game.turn() === "w" ? "White" : "Black"} to move`,
    terminal: true,
  };
}

/**
 * 
 * @param {import('chess.js').Chess} game - The chess game instance.
 * @param {*} from 
 * @param {*} to 
 * @returns 
 */
export function makeMove(game, from, to) {
  try {
    return game.move({ from, to, promotion: 'q'});
  } catch {
    return null;
  }
}
