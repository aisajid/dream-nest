import { useLoaderData, useParams } from "react-router";
import { FaHome , FaMapMarkerAlt  } from "react-icons/fa";
import { MdAreaChart } from "react-icons/md";
import { Lia500Px } from "react-icons/lia";

const EstateDetails = () => {

    const estates = useLoaderData();
    const {id} = useParams();

    const estate = estates.find(e => e.id == id);
    console.log(estate);
    console.log(estates, id);

    const {estate_title, area,  segment_name,  description, facilities, image, location, price, status} = estate;
    return (
        <div className="flex flex-cols md:flex-row items-center max-w-7xl mx-auto gap-6 p-5 text-textBrand">
           <div className="md:flex-1  rounded-lg">
             <img src={image} alt="estate-img" className="h-full rounded-lg" />
           </div>
            <div className="md:flex-1">
                <h2 className="card-title font-bold text-2xl md:text-4xl font-header mb-3">{estate_title}</h2>
                <span className="px-4 capitalize font-bold w-fit bg-textBrandLight text-lg rounded-full mt-5">{status}</span>
                <p className="text-xl font-bold mt-6 mb-6 text-btnLogin">${price}</p>
                <p className="text-lg text-textBrandLight2 font-description font-medium mb-5 pr-6">{description}</p>
                
                <p className="text-textBrandLight2 text-lg mb-5 font-medium"><span className="font-extrabold">Segment Type:</span> {segment_name}</p>
                <p className="text-textBrandLight2 font-medium text-lg mb-5"><span className="font-extrabold">Area:</span> {area}</p>

                <p className="text-textBrandLight2 font-medium text-lg"><span className="font-extrabold">Address:</span> {location}</p>
                
                <p className="text-textBrandLight2 text-lg font-extrabold mt-5">Facilities:</p>
                <div className="mt-5 space-y-2 flex gap-3 flex-wrap">
                     
                    {
                    facilities.map((f, idx) => <li className="list-none px-4 py-2 capitalize font-bold w-fit bg-textBrandLight rounded-lg" key={idx}>{f}</li>)
                }
                </div>
            </div>
        </div>
    );
};

export default EstateDetails;