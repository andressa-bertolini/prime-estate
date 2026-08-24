import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { PropertiesService } from "@/services/properties/PropertiesService";
import { useQuery } from "@tanstack/react-query";

import IconSqft from "@/assets/icons/IconSqft";
import IconBed from "@/assets/icons/IconBed";
import IconBath from "@/assets/icons/IconBath";

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import RelatedProperties from "@/sections/RelatedProperties/RelatedProperties";
import PropertyMap from "@/components/MapPin/MapPin";
import ImageGalleryModal from "@/components/ImageGalleryModal/ImageGalleryModal";

import IconCheck from "@/assets/icons/IconCheck";
import SadHouse from "@/assets/images/sad-house.png";

import styles from './property.module.css';

const Property = () => {
    const { id } = useParams<{ id: string }>();
    const [modalOpen, setModalOpen] = useState(false);
    const [initialImageIndex, setInitialImageIndex] = useState(0);

    const { data: property, isLoading, isError } = useQuery({
        queryKey: ["property", id],
        queryFn: () => PropertiesService.fetchPropertyById(Number(id)),
        enabled: !!id,
    });

    const slidesPerView = window.innerWidth < 768 ? 1 : 1.5;

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });
    
    const [formErrors, setFormErrors] = useState<{
        name?: string;
        email?: string;
        phone?: string;
    }>({});

    const [submitSuccess, setSubmitSuccess] = useState(false);

    const openModal = (index: number) => {
        setInitialImageIndex(index);
        setModalOpen(true);
    };

    const validateForm = () => {
        const errors: typeof formErrors = {};

        if (!formData.name.trim()) {
            errors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            errors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = "Please enter a valid email";
        }

        if (!formData.phone.trim()) {
            errors.phone = "Phone is required";
        } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone) || formData.phone.replace(/\D/g, "").length < 10) {
            errors.phone = "Please enter a valid phone number";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const formatPhoneNumber = (value: string) => {
        let cleaned = value.replace(/\D/g, "");
    
        if (cleaned.startsWith("1")) {
            cleaned = cleaned.slice(1);
        }
    
        cleaned = cleaned.slice(0, 10);
    
        if (cleaned.length <= 3) {
            return `+1 (${cleaned}`;
        }
    
        if (cleaned.length <= 6) {
            return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
        }
    
        return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        let formattedValue = value;

        if (name === "phone") {
            formattedValue = formatPhoneNumber(value);
        }

        setFormData((prev) => ({
            ...prev,
            [name]: formattedValue,
        }));
        if (formErrors[name as keyof typeof formErrors]) {
            setFormErrors((prev) => ({
                ...prev,
                [name]: undefined,
            }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (validateForm()) {
            setSubmitSuccess(true);
            setFormData({ name: "", email: "", phone: "" });
        }
    };

    useEffect(() => {
        setSubmitSuccess(false);
        setFormData({ name: "", email: "", phone: "" });
        setFormErrors({});
        setInitialImageIndex(0);
        setModalOpen(false);
    }, [id]);

    if (isLoading) {
        return null;
    }
    
    if (isError || !property) {
        return <div className="not-found">
            <p>Property not found.</p>
            <img src={SadHouse} alt="Sad House" />
        </div>;
    }

    return (
        <div className={styles.propertyPage}>
            <Swiper
                slidesPerView={slidesPerView}
                pagination={{ clickable: true }}
                spaceBetween={15}
                modules={[Navigation]}
                navigation
            >
                {property.images?.map((photo: string, index: number) => (
                    <SwiperSlide key={index}>
                        <img
                            src={photo}
                            alt={property.title}
                            className={styles.slide}
                            onClick={() => openModal(index)}
                            style={{ cursor: "pointer" }}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            {property.images && (
                <ImageGalleryModal
                    images={property.images}
                    title={property.title}
                    isOpen={modalOpen}
                    initialIndex={initialImageIndex}
                    onClose={() => setModalOpen(false)}
                />
            )}
            <div className={styles.propertyContent}>
                <div>
                    <div className={styles.propertyContentGrid}>
                        <div>
                            <span className={`${styles.propertyBadge} badge`}>
                                {property.purpose === "rent" ? "For Rent" : ""}
                                {property.purpose === "sale" ? "For Sale" : ""}
                            </span>

                            <p className={styles.price}>
                                <strong>
                                    {property.price?.toLocaleString("en-US", {
                                        style: "currency",
                                        currency: "USD",
                                    })}
                                </strong>
                            </p>

                            <p className={styles.features}>
                                <span>
                                    <IconSqft width="14px" />
                                    {property.area ? Math.round(property.area) : ""} <strong>sqft</strong>
                                </span>
                                <span>
                                    <IconBed width="17px" />
                                    {property.bedrooms} <strong>bed{property.bedrooms !== 1 ? 's' : ''}</strong>
                                </span>
                                <span>
                                    <IconBath width="15px" />
                                    {property.bathrooms} <strong>bath{property.bathrooms !== 1 ? 's' : ''}</strong>
                                </span>
                            </p>

                            <div className="property-page__columns">
                                <div>
                                    <h3>Amenities</h3>
                                    <ul className={styles.amenities}>
                                        {property.amenities?.map((amenity, index) => (
                                            <li key={index}>{amenity}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className={styles.map}>
                            {property.lat && property.long && (
                                <PropertyMap
                                    latitude={property.lat}
                                    longitude={property.long}
                                />
                            )}
                        </div>
                    </div>

                    <h3>Description</h3>
                    <h1>{property.title}</h1>
                    {property.description && <p className={styles.description}>{property.description}</p>}
                </div>
                <div>
                    <div className={styles.contact}>
                        <div className={styles.contactWrapper}>
                            <h3>Interested? Send your information and we will contact you shortly</h3>
                            {submitSuccess ? (
                                <div className={styles.successMessage}>
                                    <p className={styles.successTitle}>
                                        <IconCheck className="check-icon" color="#008000" />
                                        Thank you!
                                    </p>
                                    <p className={styles.successText}>
                                        We've received your information. A real estate agent will contact you within 24 hours.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className={styles.contactForm}>
                                    <label>
                                        <span>Name *</span>
                                        <input
                                            type="text"
                                            name="name"
                                            className={`input ${formErrors.name ? "input--error" : ""}`}
                                            value={formData.name}
                                            onChange={handleInputChange}
                                        />
                                        {formErrors.name && <span className={styles.errorMessage}>{formErrors.name}</span>}
                                    </label>

                                    <label>
                                        <span>Email *</span>
                                        <input
                                            type="text"
                                            name="email"
                                            className={`input ${formErrors.email ? "input--error" : ""}`}
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="email@example.com"
                                        />
                                        {formErrors.email && <span className={styles.errorMessage}>{formErrors.email}</span>}
                                    </label>

                                    <label>
                                        <span>Phone *</span>
                                        <input
                                            type="text"
                                            name="phone"
                                            className={`input ${formErrors.phone ? "input--error" : ""}`}
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            placeholder="+1 (555) 123-4567"
                                            maxLength={19}
                                        />
                                        {formErrors.phone && <span className={styles.errorMessage}>{formErrors.phone}</span>}
                                    </label>

                                    <button type="submit" className="button">
                                        Send
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <RelatedProperties />
        </div>
    );
};

export default Property;