import styles from "./field.module.css"
import PropTypes from 'prop-types';

export const FieldLayout = ({field, makeMove}) => {

	return <table className={styles.tic_tac_toe}>
		<tbody>
		{[...Array(3)].map((_, row) => (
			<tr key={row}>
			{[...Array(3)].map((_, col) => {
				const index = row * 3 + col;
				return (
				<td
					key={index}
					data-index={index}
					onClick={() => makeMove(index)}
				>
					{field[index]}
				</td>
				);
			})}
			</tr>
		))}
		</tbody>
	</table>
}

FieldLayout.PropTypes = {
	field: PropTypes.arrayOf(
		PropTypes.oneOf(["X", "O", ""])
	),
	makeMove: PropTypes.func
}
