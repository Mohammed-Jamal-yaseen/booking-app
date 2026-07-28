"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";

interface PhotoSwiperProps {
  images: { id: string; photo: string }[];
  className?: string;
}

export function PhotoSwiper({ images, className }: PhotoSwiperProps) {
  if (!images.length) return null;

  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 4000 }}
      pagination={{ clickable: true }}
      className={className}
    >
      {images.map((img) => (
        <SwiperSlide key={img.id}>
          <div className="relative h-64 md:h-96 w-full">
            <Image
              src={img.photo}
              alt="صورة الرحلة"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
