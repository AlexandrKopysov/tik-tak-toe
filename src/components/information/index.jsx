import { InformationLayout } from "./layout"
import PropTypes from 'prop-types';

export const Information = ({currentPlayer, isGameEnded, isDraw}) => {
	const inform = isGameEnded
		? `Игра окончена. Победа игрока ${currentPlayer}`
		: isDraw
			? "Ничья"
			: `Ход игрока ${currentPlayer}`;

	return <InformationLayout inform={inform}/>
}

Information.PropTypes = {
	currentPlayer: PropTypes.string,
	isGameEnded: PropTypes.bool,
	isDraw: PropTypes.bool
}
