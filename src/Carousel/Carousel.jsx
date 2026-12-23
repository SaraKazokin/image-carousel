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

            <div className="carousel-dots">
                {images.map((_, index) => (
                    <button
                        key={index}
                        className={`carousel-dot ${index === selected ? "active" : ""}`}
                        onClick={() => setSelected(index)}
                    />
                ))}
            </div>
        </div>
    );
}

export default Carousel;