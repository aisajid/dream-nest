import { Helmet } from "react-helmet-async";



const SellWithUs = () => {
    return (
       <div className="max-w-7xl mx-auto">
        <Helmet>
            <title>Dream Nest | Sell With Us</title>
        </Helmet>
         <div className="mb-20 text-center py-28 bg-[url('././assets/sell.webp')] bg-center bg-cover w-full bg-blend-multiply">
            <p className="text-white text-4xl font-medium font-header mb-4">Luxury property?</p>
            <p className="text-white text-4xl font-medium font-header mb-10">Find out how much it is worth</p>
            <div className="max-w-80 md:max-w-2xl flex mx-auto">
                <input type="text" placeholder="Enter the property location" className="input rounded-none w-full outline-hidden border-hidden " />
                <button className="btn rounded-none border-none shadow-none bg-btnLogin px-6 text-white font-lg ">Search</button>
            </div>
        </div>

        <div className="px-4 md:p-0">
                <h3 className="text-3xl text-center text-textBrand font-header font-semi mb-10">Take the guesswork out. Ask an expert.</h3>
                <p className="text-center max-w-2xl mx-auto font-description text-textBrandLight2 font-medium">The luxury real-estate market has several unique characteristics: exclusive locations, privileged views, high-end finishes, and much more. On LuxuryEstate you will find professionals specialized exclusively in luxury real-estate. It's the reason we're #1.</p>

            </div>
            <div className="flex items-center justify-center mt-10 mb-16">
              <button className="btn rounded-none bg-btnLogin ">Find out more</button>
            </div>
       </div>
    );
};

export default SellWithUs;