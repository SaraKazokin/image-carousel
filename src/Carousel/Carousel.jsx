import { useState } from "react";
import CarouselItem from "./CarouselItem";
import "./Carousel.css";

function Carousel({ images, intervalSeconds }) {
    const [selected, setSelected] = useState(0);

    return (
        <div className="carousel">
            {images.map(
                (src, index) =>
                    index === selected && (
                        <CarouselItem key={index} src={src} alt={`Slide ${index + 1}`} />
                    )
            )}
        </div>
    );
}

export default Carousel;