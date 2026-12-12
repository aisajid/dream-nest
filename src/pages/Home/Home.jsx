import { useEffect, useState } from "react";
import Banner from "../shared/Banner";
import { FaHome, FaMapMarkerAlt } from "react-icons/fa";
import { MdAreaChart } from "react-icons/md";


import { Link, useLoaderData } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";
import { Helmet } from "react-helmet-async";

const Home = () => {
    
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
        });
    }, []);

    const estates = useLoaderData();
    const [dataLength, setDataLength] = useState(4);

    return (
        <div className="max-w-7xl mx-auto">
            <Helmet>
                <title>Dream Nest | Home</title>
            </Helmet>
            <Banner></Banner>


            <div className="mt-16 text-center p-4 md:p-0">
                <h3  data-aos="fade-up" className="text-4xl text-textBrand font-extrabold  font-header mb-3">Find Your Dream Home</h3>
                <p data-aos="fade-down" className="text-base font-medium max-w-3xl mx-auto text-footerH mb-12">Explore our exclusive collection of luxury properties, thoughtfully designed to offer exceptional comfort, timeless elegance, and a lifestyle beyond expectations. Discover a place where your dream lifestyle becomes reality with DreamNest.</p>

                <div className="mx-4 grid grid-cols-1 lg:grid-cols-2 gap-5 mb-12">
                    {
                        estates.slice(0, dataLength).map(e => <div data-aos='fade-up' key={e.id} className="flex flex-col md:flex-row items-center bg-base-100 shadow-sm border-2 border-gray-200 py-8 md:px-5 md:py-5 text-textBrand rounded-lg gap-5 md:gap-16 lg:gap-5">
                            <div>
                                <img data-aos="zoom-in" src={e.image} className="max-w-67.5 w-full rounded-lg" />
                            </div>
                            <div className="text-left">
                                <h2 className="card-title font-bold text-2xl font-header">{e.estate_title}</h2>
                                <span className="px-2 capitalize font-bold w-fit bg-textBrandLight rounded-full mt-1">{e.status}</span>
                                <p className="text-lg font-bold mt-1 mb-1">${e.price}</p>
                                <div className="flex items-center gap-5">
                                    <p className="text-textBrandLight2 font-medium text-base flex items-center gap-1 mb-1"><FaHome></FaHome>{e.segment_name}</p>
                                    <p className="text-textBrandLight2 font-medium text-base flex items-center gap-1"><MdAreaChart></MdAreaChart>{e.area}</p>
                                </div>
                                <p className="text-textBrandLight2 font-medium text-base flex gap-2 items-center mb-3"><FaMapMarkerAlt></FaMapMarkerAlt>{e.location}</p>
                                <Link to={`/estates/${e.id}`}><button className="btn bg-btnLogin rounded-lg text-white border-none w-full text-lg font-semibold">View Property</button></Link>
                            </div>
                        </div>)
                    }



                </div>
                <div className="mb-16">
                    <button onClick={() => setDataLength(estates.length)} className={dataLength === estates.length ? "hidden" : "btn bg-btnLogin rounded-lg text-white border-none px-5"}>See ALL</button>
                </div>
            </div>

        </div>
    );
};

export default Home;