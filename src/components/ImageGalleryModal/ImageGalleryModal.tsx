import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./ImageGalleryModal.module.css";

type ImageGalleryModalProps = {
    images: string[];
    title: string;
    isOpen: boolean;
    initialIndex?: number;
    onClose: () => void;
};

const MIN_SWIPE_DISTANCE = 50;

const ImageGalleryModal = ({
    images,
    title,
    isOpen,
    initialIndex = 0,
    onClose,
}: ImageGalleryModalProps) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(initialIndex);
    const [touchStart, setTouchStart] = useState<number | null>(null);
    const [touchEnd, setTouchEnd] = useState<number | null>(null);

    useEffect(() => {
        if (isOpen) {
            setCurrentImageIndex(initialIndex);
        }
    }, [isOpen, initialIndex]);

    if (!isOpen || images.length === 0) {
        return null;
    }

    const goToNextImage = () => {
        setCurrentImageIndex((prev) =>
            prev === images.length - 1 ? 0 : prev + 1
        );
    };

    const goToPreviousImage = () => {
        setCurrentImageIndex((prev) =>
            prev === 0 ? images.length - 1 : prev - 1
        );
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const handleTouchEnd = () => {
        if (!touchStart || !touchEnd) return;

        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > MIN_SWIPE_DISTANCE;
        const isRightSwipe = distance < -MIN_SWIPE_DISTANCE;

        if (isLeftSwipe) {
            goToNextImage();
        } else if (isRightSwipe) {
            goToPreviousImage();
        }
    };

    return createPortal(
        <div className={styles.overlay} onClick={onClose}>
            <div
                className={styles.content}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className={styles.close}
                    onClick={onClose}
                    aria-label="Fechar modal"
                >
                    ✕
                </button>

                <div
                    className={styles.imageContainer}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                >
                    <img
                        src={images[currentImageIndex]}
                        alt={`${title} - ${currentImageIndex + 1}`}
                        className={styles.image}
                    />
                </div>

                <div className={styles.navigation}>
                    <button
                        className={styles.navBtn}
                        onClick={goToPreviousImage}
                        aria-label="Imagem anterior"
                    >
                        &#10094;
                    </button>
                    <span className={styles.counter}>
                        {currentImageIndex + 1} / {images.length}
                    </span>
                    <button
                        className={styles.navBtn}
                        onClick={goToNextImage}
                        aria-label="Próxima imagem"
                    >
                        &#10095;
                    </button>
                </div>

                <div className={styles.thumbnails}>
                    {images.map((image, index) => (
                        <img
                            key={index}
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            className={`${styles.thumbnail} ${
                                index === currentImageIndex ? styles.active : ""
                            }`}
                            onClick={() => setCurrentImageIndex(index)}
                        />
                    ))}
                </div>
            </div>
        </div>,
        document.body
    );
};

export default ImageGalleryModal;
