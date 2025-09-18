import PropTypes from "prop-types"
import { Field } from "../filed"
import { Information } from "../information"

export const GameLayout = ({ currentPlayer, isGameEnded, isDraw, field, makeMove, resetGame }) => {
	return <div>
		{(isGameEnded || isDraw) && (
			<button onClick={() => resetGame()}>
				Начать заново
			</button>
		)}
		<Information
			currentPlayer={currentPlayer}
			isGameEnded={isGameEnded}
			isDraw={isDraw}
		/>
		<Field field={field} makeMove={makeMove} />
	</div>
}

GameLayout.propTypes = {
	currentPlayer: PropTypes.string,
	isGameEnded: PropTypes.bool,
	isDraw: PropTypes.bool,
	field: PropTypes.arrayOf(
		PropTypes.oneOf(["X", "O", ""])
	),
	resetGame: PropTypes.func,
}
