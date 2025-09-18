import { FieldLayout } from "./layout"
import PropTypes from 'prop-types';

export const Field = ({field, makeMove}) => {
	return <FieldLayout field={field} makeMove={makeMove}/>
}

Field.PropTypes = {
	field: PropTypes.arrayOf(
		PropTypes.oneOf(["X", "O", ""])
	),
	makeMove: PropTypes.func
}
