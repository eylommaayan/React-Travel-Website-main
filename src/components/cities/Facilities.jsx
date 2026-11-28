import { BsCheck2, BsX } from 'react-icons/bs';

const Facilities = ({ name, value }) => (
	<span className={`chip ${value ? 'chip--yes' : 'chip--no'}`}>
		{value ? <BsCheck2 /> : <BsX />}
		{name}
	</span>
);
export default Facilities;
