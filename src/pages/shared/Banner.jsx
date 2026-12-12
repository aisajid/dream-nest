import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";




const Banner = () => {



    return (
        <div>
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                slidesPerView={1}
                spaceBetween={20}
                navigation
                pagination={{ clickable: true }}
                loop={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false
                }}
                speed={1000}

            >

                <SwiperSlide>
                    <div className="bg-bgBlack bg-[url(././assets/slide1.jpg)] bg-center bg-cover w-full md:min-h-137.5 bg-blend-multiply text-white flex flex-col justify-center items-center h-64 text-center md:text-left px-10" >
                        <div>
                            <h3 className='text-xl md:text-5xl font-header font-semibold mb-3'>Experience the Art of Luxury Living</h3>
                            <p className='text-sm md:text-base font-description'>Discover exceptional homes where timeless elegance meets modern comfort. Find a space that truly reflects your lifestyle</p>
                        </div>
                    </div>

                </SwiperSlide>

                <SwiperSlide>
                    <div className="bg-bgBlack bg-[url(././assets/slide2.jpg)] bg-center bg-cover w-full md:min-h-137.5 bg-blend-multiply flex flex-col justify-center items-center text-white h-64 text-center md:text-left px-10" >
                        <div>
                            <h3 className='text-xl md:text-5xl  font-header font-semibold mb-3'> Find Your Perfect Dream Home</h3>
                            <p className='text-sm md:text-base font-description'>Explore stunning properties designed to inspire, elevate, and bring your dream lifestyle to life.</p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="bg-bgBlack bg-[url(././assets/slide3.jpg)] bg-center bg-cover w-full md:min-h-137.5 bg-blend-multiply flex flex-col justify-center items-center text-white h-64 text-center md:text-left px-10" >
                        <div>
                            <h3 className='text-xl md:text-5xl  font-header font-semibold mb-3'>Where Architecture Meets Elegance</h3>
                            <p className='text-sm md:text-base font-description'> Experience beautifully crafted spaces with sophisticated designs, breathtaking views, and exceptional details.</p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="bg-bgBlack bg-[url(././assets/slide7.jpg)] bg-center bg-cover w-full md:min-h-137.5 bg-blend-multiply flex flex-col justify-center items-center text-white h-64 text-center md:text-left px-10" >
                        <div>
                            <h3 className='text-xl md:text-5xl  font-header font-semibold mb-3'> Discover Exclusive Living Spaces</h3>
                            <p className='text-sm md:text-base font-description'> Explore a curated collection of premium properties in the most desirable locations.</p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="bg-bgBlack bg-[url(././assets/slide5.jpg)] bg-center bg-cover w-full md:min-h-137.5 bg-blend-multiply text-white flex flex-col justify-center items-center h-64 text-center md:text-left px-10" >
                        <div>
                            <h3 className='text-xl md:text-5xl  font-header font-semibold mb-3'>Live Beyond Your Expectations</h3>
                            <p className='text-sm md:text-base font-description'>More than just a home, discover a lifestyle defined by comfort, luxury, and timeless beauty.</p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="bg-bgBlack bg-[url(././assets/slide6.jpg)] bg-center bg-cover w-full md:min-h-137.5 bg-blend-multiply flex flex-col justify-center items-center text-white h-64 text-center md:text-left px-10" >
                        <div>
                            <h3 className='text-xl md:text-5xl  font-header font-semibold mb-3'>Redefining Elegance in Every Detail</h3>
                            <p className='text-sm md:text-base font-description'> Discover a world of refined living with exquisite residences, breathtaking interiors, and exceptional attention to every detail.</p>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className="bg-bgBlack bg-[url(././assets/slide8.jpg)] bg-center bg-cover w-full md:min-h-137.5 bg-blend-multiply flex flex-col justify-center items-center text-white h-64 text-center md:text-left px-10" >
                        <div>
                            <h3 className='text-xl md:text-5xl  font-header font-semibold mb-3'> Your Dream Home, Your Perfect Escape</h3>
                            <p className='text-sm md:text-base font-description'>Step into a home that inspires every moment, where modern luxury, peaceful surroundings, and timeless elegance come together.</p>
                        </div>
                    </div>
                </SwiperSlide>

            </Swiper>



        </div>
    );
};

export default Banner;