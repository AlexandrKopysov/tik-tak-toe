import { useState } from "react"
import "./app.css"
import { GameLayout } from "./components/game/GameLayout"

export const App = () => {
	const [currentPlayer, setCurrentPlayer] = useState("x")
	const [isGameEnded, setIsGameEnded] = useState(false)
	const [isDraw, setIsDraw] = useState(false)
	const [field, setField] = useState([
		'', '', '',
		'', '', '',
		'', '', '',
	])

	const WIN_PATTERNS = [
		[0, 1, 2], [3, 4, 5], [6, 7, 8],
		[0, 3, 6], [1, 4, 7], [2, 5, 8],
		[0, 4, 8], [2, 4, 6]
	];

	const checkWin = (board) => {
		for (const pattern of WIN_PATTERNS) {
			const [a, b, c] = pattern;
			if (board[a] && board[a] === board[b] && board[a] === board[c]) {
				setIsGameEnded(true)
				return true
			}
		}
		if (board.every(cell => cell !== '')) setIsDraw(true)
	}

	const makeMove = (index) => {
		let newField = field
		let player = currentPlayer === "x" ? "o" : "x"
		if (field[index]) return
		newField[index] = currentPlayer
		setField(newField)
		if(!checkWin(field)) setCurrentPlayer(player)
	}

	const resetGame = () => {
		setField([
			'', '', '',
			'', '', '',
			'', '', '',
		])
		setIsGameEnded(false)
		setIsDraw(false)
	}

	return <GameLayout
		currentPlayer={currentPlayer}
		isGameEnded = {isGameEnded}
		isDraw = {isDraw}
		field = {field}
		makeMove={makeMove}
		resetGame={resetGame}
	/>
}
