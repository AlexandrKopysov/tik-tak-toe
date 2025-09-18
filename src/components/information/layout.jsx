import PropType from "prop-types"

export const InformationLayout = ({ inform }) => {
	return <div>
		{inform}
	</div>
}

InformationLayout.PropType = {
	inform: PropType.string
}
