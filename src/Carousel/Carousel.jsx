import CarouselItem from "./CarouselItem";
import "./Carousel.css";

function Carousel({ images, intervalSeconds }) {
    return (
        <div className="carousel">
            {images.map((src, index) => (
                <CarouselItem key={index} src={src} alt={`Slide ${index + 1}`} />
            ))}
        </div>
    );
}

export default Carousel;