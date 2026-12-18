export const FALLBACK_IMAGE = '/assets/destinations/switzerlandBig.jpg';

// Post images are links typed by users, so fall back when missing or broken
const PostImage = ({ src, ...rest }) => (
	<img
		src={src || FALLBACK_IMAGE}
		onError={(e) => {
			e.currentTarget.onerror = null;
			e.currentTarget.src = FALLBACK_IMAGE;
		}}
		{...rest}
	/>
);
export default PostImage;
