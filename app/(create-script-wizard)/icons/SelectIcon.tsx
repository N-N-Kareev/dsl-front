import React from "react";

const SelectIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
	<svg
		width="16"
		height="16"
		viewBox="0 0 16 16"
		fill="currentColor"
		{...props}
	>
		<rect
			x="2"
			y="6"
			width="12"
			height="4"
			stroke="currentColor"
			strokeWidth="1"
			fill="none"
		/>
		<path
			d="M10 8L12 6L14 8"
			stroke="currentColor"
			strokeWidth="1"
			fill="none"
		/>
	</svg>
);

export default SelectIcon;
