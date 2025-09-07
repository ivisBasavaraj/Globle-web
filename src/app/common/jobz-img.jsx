import { publicUrlFor } from "../../globals/constants";
import { optimizeImageSrc, validateImageSize } from "../../utils/imageUtils";

function JobZImage(props) {
    const handleError = (e) => {
        console.warn('Image failed to load:', props.src);
        e.target.src = publicUrlFor('images/placeholder.png');
        e.preventDefault();
    };

    const imageSrc = optimizeImageSrc(publicUrlFor(props.src));

    return (
        <img 
            {...props} 
            src={imageSrc}
            alt={props.alt || ''}
            loading="lazy"
            onError={handleError}
            style={{...props.style, maxWidth: '100%', height: 'auto'}}
        />
    );
}

export default JobZImage;