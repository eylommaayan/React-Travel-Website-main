const STATUS_LABELS = { Bestselling: 'הכי פופולרי', New: 'חדש', Hot: 'חם עכשיו' };

const CityImage = ({ img, status, name }) => {
	return (
		<div className='city__image'>
			<img src={img} alt={name} loading='lazy' />
			{status && (
				<span className={`city__badge city__badge--${status.toLowerCase()}`}>
					{STATUS_LABELS[status] ?? status}
				</span>
			)}
		</div>
	);
};
export default CityImage;
