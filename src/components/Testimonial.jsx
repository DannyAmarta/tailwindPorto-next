"use client";

import { SwiperSlide, Swiper } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { ImQuotesLeft } from "react-icons/im";
import { disableInstantTransitions } from "framer-motion";

const testimonials = [
    {
        message:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis, vero.",
        name: "John Doe",
    },
    {
        message:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis, vero.",
        name: "John Doe",
    },
    {
        message:
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis, vero.",
        name: "John Doe",
    },
];

const Testimonial = () => {
    return (
        <Swiper
            // modules={{ Autoplay }}
            loop={false}
            autoplay={{ delay: 4000, disableInstantInteraction: false }}
            className="w-full max-w-[310px] md:max-w-[520px] bg-secondary rounded-lg"
        >   
            {testimonials.map((person, index) =>{
                return <SwiperSlide key={index}>
                    <div className="flex px-8 py-6 gap-8">
                        <ImQuotesLeft className="hidden xl:flex text-8xl text-accent"/>
                        <div className="flex flex-col gap-2">
                            <p>{person.message}</p>
                            <p className="self-end text-accent font-semibold">{person.name}</p>
                        </div>
                    </div>
                </SwiperSlide>
            })}
        </Swiper>
    );
};

export default Testimonial;
