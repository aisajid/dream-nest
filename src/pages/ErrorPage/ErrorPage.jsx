import { Link, useRouteError } from "react-router";

const ErrorPage = () => {
    const error = useRouteError();
    console.log(error);
    return (
        <div className="h-dvh flex flex-col justify-center items-center">

            <h4 className="text-9xl md:text-2xl font-header font-bold text-textBrand mb-8">Sorry an unexpected has occurred.</h4>
            <p className="text-xl font-bold font-description">{error.status} | {error.data} </p>

            <Link to='/'><button className="mt-8 bg-btnLogin px-4 text-white rounded-lg py-3 font-bold">Goto Home</button>
            </Link>
                        
        </div>
    );
};

export default ErrorPage;