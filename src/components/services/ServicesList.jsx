import { useState } from 'react';
import { BsCompass, BsGem, BsWallet2, BsCamera, BsPlusLg } from 'react-icons/bs';
import { animProps } from '../../utils/anim';

const ICONS = [<BsCompass />, <BsGem />, <BsWallet2 />, <BsCamera />];

// Accordion — one open item at a time, height animates via grid-template-rows
const ServicesList = ({ services }) => {
	const [current, setCurrent] = useState(0);
	return services.map((service, index) => {
		const open = current === index;
		return (
			<div
				className={`accordion ${open ? 'accordion--open' : ''}`}
				key={service.id}
				{...animProps(index, 'list', { perRow: 6, step: 100 })}>
				<button
					type='button'
					className='accordion__head'
					onClick={() => setCurrent(open ? -1 : index)}
					aria-expanded={open}>
					<span className='accordion__icon'>{ICONS[index % ICONS.length]}</span>
					<span className='accordion__title'>{service.heading}</span>
					<BsPlusLg className='accordion__toggle' />
				</button>
				<div className='accordion__body'>
					<p>{service.p}</p>
				</div>
			</div>
		);
	});
};
export default ServicesList;
