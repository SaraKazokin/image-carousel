import { useState, useEffect, Children } from "react";
import GenericCarouselItem from "./GenericCarouselItem";
import "../Carousel/Carousel.css";

function GenericCarousel({ children, intervalSeconds = 3 }) {
    const [selected, setSelected] = useState(0)

    const items = Children.toArray(children);
    const count = items.length;

    const move = (step) => {
        if (count === 0) return;
        setSelected((prev) => (prev + step + count) % count);
    };

    useEffect(() => {
        if (count <= 1) return;

        const timer = setInterval(() => {
            setSelected((prev) => (prev + 1) % count);
        }, intervalSeconds * 1000);

        return () => clearInterval(timer);
    }, [selected, intervalSeconds, count]);

    if (count === 0) {
        return null;
    }

    return (
        <div className="carousel">
            {items.map(
                (item, index) =>
                    index === selected && (
                        <GenericCarouselItem key={index}>{item}</GenericCarouselItem>
                    )
            )}

            <button className="carousel-arrow prev" onClick={() => move(-1)}>
                &#10094;
            </button>
            <button className="carousel-arrow next" onClick={() => move(1)}>
                &#10095;
            </button>

            <div className="carousel-dots">
                {items.map((_, index) => (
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

export default GenericCarousel;