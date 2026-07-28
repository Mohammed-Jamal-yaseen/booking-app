/** @format */
"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import "swiper/css/bundle";
import SwiperCore from "swiper";
SwiperCore.use([Navigation]);

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";
import { Button } from "./button";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
type CarouselProps = {
	items: any;
	slidesPerView?: number;
	spaceBetween?: number;
	autoHeight?: boolean;
	breakpoints?: Record<number, { slidesPerView: number }>;
	paginationClickable?: boolean;
	className?: string;
};

const DEFAULT_SLIDES_PER_VIEW = 2;
const DEFAULT_SPACE_BETWEEN = 20;
const DEFAULT_AUTO_HEIGHT = true;
const DEFAULT_BREAKPOINTS: Record<number, { slidesPerView: number }> = {
	768: { slidesPerView: 2 },
	960: { slidesPerView: 3 },
	1240: { slidesPerView: 4 },
};
const DEFAULT_PAGINATION_CLICKABLE = true;
const DEFAULT_PAGINATION_NAVIGAtION = true;
const DEFAULT_CLASS_NAME = "";

const Carousel: React.FC<CarouselProps> = ({
	items,
	slidesPerView = DEFAULT_SLIDES_PER_VIEW,
	spaceBetween = DEFAULT_SPACE_BETWEEN,
	autoHeight = DEFAULT_AUTO_HEIGHT,
	breakpoints = DEFAULT_BREAKPOINTS,
	paginationClickable = DEFAULT_PAGINATION_CLICKABLE,
	// paginationNavigation = DEFAULT_PAGINATION_NAVIGAtION,
	className = DEFAULT_CLASS_NAME,
}) => {
	const sliderRef = useRef<any>();
	return (
		<div className='relative '>
			<Swiper
				onSwiper={(it) => (sliderRef.current = it)}
				slidesPerView={slidesPerView}
				spaceBetween={spaceBetween}
				autoHeight={autoHeight}
				breakpoints={breakpoints}
				pagination={{ clickable: paginationClickable }}
				grabCursor={true}
				navigation={{
					prevEl: ".swiper-button-prev text-sm center",
					nextEl: ".swiper-button-next text-sm center",
				}}
				className={`max-h-[400px]  relative   ${className}`}>
				{items.map((item: any, index: number) => (
					<SwiperSlide key={item.id} className=' '>
						<Card className=' p-0 h-fit '>
							<CardContent className='overflow-hidden h-[300px]   w-full flex   flex-col items-center  aspect-square   p-0 pb-4 space-y-2 '>
								<Image
									src={item.imageUrl}
									alt={item.name}
									width={500}
									height={500}
									className='  w-full h-[200px] wf rounded-md   '
								/>
								<h1 className='text-lg font-semibold text-center'>
									{item.name}
								</h1>
								<p className='text-sm font-medium text-center'>
									{item.country.length > 15
										? `${item.country.slice(0, 15)} ...`
										: item.country}
								</p>
							</CardContent>
						</Card>
					</SwiperSlide>
				))}
			</Swiper>
			<div className='lg:flex absolute  bottom-[50%] transform -translate-y-[50%]  z-[99] -left-0 -right-0 hidden justify-between '>
				<Button
					variant={"ghost"}
					size={"icon"}
					className='rounded-full bg-bg-clr4 center text-primary text-sm'
					onClick={() => sliderRef.current?.slidePrev()}>
					<FaArrowRight
						width={32}
						height={32}
						className='swiper-button-next '
						aria-label='Previous slide'
					/>
				</Button>
				<Button
					variant={"ghost"}
					size={"icon"}
					className='rounded-full bg-bg-clr4 center text-primary text-sm'
					onClick={() => sliderRef.current?.slideNext()}>
					<FaArrowLeft
						width={32}
						height={32}
						className='swiper-button-prev  '
						aria-label='Next slide'
					/>
				</Button>
			</div>
		</div>
	);
};

export default Carousel;
