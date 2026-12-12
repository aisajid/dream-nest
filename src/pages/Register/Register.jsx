import { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import AuthContext from "../../Provider/AuthContext";
import { ToastContainer, toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Helmet } from "react-helmet-async";

const fomSchema = z.object({
    name: z.string().min(3, "Name should be minimum 3 character").max(20, "Name should be maximum 20 character"),
    photoURL: z.string().url("Please Provide a Valid URL"),
    email: z.string().min(1, "Email must required").email("Email is invalid. Please provide a valid email."),
    password: z.string().min(6, "password should be at least 6 character").max(32, "maximum length of password should be 32").regex(/[A-Z]/, "Must have an uppercase letter in password").regex(/[a-z]/, "Must have a lowercase letter in password"),
    confirm: z.string()
}).refine((data) => data.password === data.confirm, {
    error: "Passwords don't match",
    path: ["confirm"], // path of error
});


const Register = () => {

    const [showP, setShowP] = useState(false);
    const [showC, setShowC] = useState(false);


    useEffect(() => {
        AOS.init({
            duration: 1500,
            once: true,
            offset: 100,
        });
    }, []);

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(fomSchema)
    });

    const notifyForSuccess = () => toast.success("User Logged in Successfully.");
    
    const location = useLocation();
    const navigate =useNavigate();
    const {handleCreate, handleProfileUpdate, singInWithGoogle, singInWithFacebook} = useContext(AuthContext);

    const submitForm = (data) => {
        console.log(data)
        handleCreate(data.email, data.password)
        .then(result => {
            console.log(result.user);
        handleProfileUpdate(data.name, data.photoURL)
        .then( () => console.log('Profile is set'))
        .catch(error => console.error(error.message));
        notifyForSuccess();
            location.state? navigate(location.state): navigate('/');
        })
        .catch(error => console.error(error.message));

    }

    const handleGoogleSingIN =() =>{
        singInWithGoogle()
        .then(result =>{
            notifyForSuccess();
            console.log(result.user);
            location.state? navigate(location.state): navigate('/');
        } )
        .catch(error => {console.error(error.message);
            const notifyForError = () => toast.error(`${error.message}`);
            notifyForError();
        })
    }

    const handleFacebookSingIN =() =>{
        singInWithFacebook()
        .then(result =>{
            notifyForSuccess();
            console.log(result.user);
            location.state? navigate(location.state): navigate('/');
        } )
        .catch(error => {console.error(error.message);
            const notifyForError = () => toast.error(`${error.message}`);
            notifyForError();
        })
    }



    return (
        <div>
            <Helmet>
                <title>Dream Nest | Register</title>
            </Helmet>
            <div className="my-24 rounded-md bg-white py-5 md:py-20 px-5 md:px-16 max-w-2xl mx-auto shadow-sm">
                <div data-aos="fade-down" >
                    <h2 className="text-textBrand font-semibold text-center text-3xl mb-12">Create your account</h2>
                    <div className="border-t border-dark6 p-4">

                        <form onSubmit={handleSubmit(submitForm)}>
                            <div className="mb-6 mt-4">
                                <label data-aos="fade-up" htmlFor="name" className="text-textBrand text-xl font-semibold">Your Name</label>
                                <input data-aos="fade-up" type="text" name="name" id="name" placeholder="Enter your name" className="text-dark4 bg-textBrandLight text-base outline-hidden w-full p-4 rounded-md  mt-4 " {...register('name')} />
                                {errors.name && <span className="text-red-600 text-sm">{errors.name.message}</span>}
                            </div>


                            <div className="mb-6">
                            <label data-aos="fade-up" htmlFor="photoURL" className="text-textBrand text-xl font-semibold">Photo URL</label>
                            <input data-aos="fade-up" type="text" name="photoURL" id="photoURL" placeholder="Enter your photo url" className="text-dark4 bg-textBrandLight text-base outline-hidden w-full p-4 rounded-md mb-6 mt-4" {...register('photoURL')} />
                            {errors.photoURL && <span className="text-red-600 text-sm">{errors.photoURL.message}</span>}
                            </div>


                            <div className="mb-6">
                                <label data-aos="fade-up" htmlFor="email" className="text-textBrand text-xl font-semibold">Email address</label>
                                <input data-aos="fade-up" type="email" name="email" id="text" placeholder="Enter your email address" className="text-dark4 bg-textBrandLight text-base outline-hidden w-full p-4 rounded-md mt-4" {...register('email')} />
                                {errors.email && <span className="text-red-600 text-sm">{errors.email.message}</span>}
                            </div>



                            <div className="mb-6">
                                <label data-aos="fade-up" htmlFor="password" className="text-textBrand text-xl font-semibold">Password</label>
                                <div  data-aos="fade-up" className="relative  mt-4">
                                    <input type={showP? "text": "password"} name="password" id="password" placeholder="Enter your password" className="text-dark4 bg-textBrandLight text-base outline-hidden w-full p-4 rounded-md" {...register('password')} />
                                    <span className="absolute right-4 top-5 text-xl" onClick={()=>setShowP(!showP)}>{showP? <FaEye></FaEye>:<FaEyeSlash></FaEyeSlash>}</span>
                                </div>
                                {errors.password && <span className="text-red-600 text-sm">{errors.password.message}</span>}
                            </div>

                            <div className="mb-6">
                                <label data-aos="fade-up" htmlFor="confirm" className="text-textBrand text-xl font-semibold">Confirm Password</label>
                                <div  data-aos="fade-up" className="mt-4 relative">
                                <input type={showP? "text": "password"} name="password" id="confirm" placeholder="Confirm password" className="text-dark4 bg-textBrandLight text-base outline-hidden w-full p-4 rounded-md" {...register('confirm')} />
                                <span className="absolute right-4 top-5 text-xl" onClick={()=>setShowC(!showC)}>{showC? <FaEye></FaEye>:<FaEyeSlash></FaEyeSlash>}</span>
                                </div>
                                {errors.confirm && <span className="text-red-600 text-sm">{errors.confirm.message}</span>}
                            </div>



                            <input data-aos="fade-up" type="checkbox" name="terms" id="terms" className="mr-2" />
                            <label data-aos="fade-up" htmlFor="terms" className="text-textBrand text-base font-semibold"> Accept term & Conditions</label>



                            <input data-aos="zoom-in" type="submit" value="Register" className="bg-btnLogin text-white text-lg font-semibold outline-hidden w-full p-4 rounded-md mt-8" />
                        </form>

                        <p data-aos="fade-up" className="mt-8 text-center font-semibold">Already Have An Account ?<Link to='/login' className="bg-btnLogin text-transparent bg-clip-text ml-2">Login</Link></p>

                    </div>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-5">
                    {/* Google */}
                    <button onClick={handleGoogleSingIN} className="btn w-full md:w-auto bg-white text-black border-[#e5e5e5]">
                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                        Login with Google
                    </button>

                    {/* Facebook */}
                    <button onClick={handleFacebookSingIN} className="btn w-full md:w-auto bg-[#1A77F2] text-white border-[#005fd8]">
                        <svg aria-label="Facebook logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="white" d="M8 12h5V8c0-6 4-7 11-6v5c-4 0-5 0-5 3v2h5l-1 6h-4v12h-6V18H8z"></path></svg>
                        Login with Facebook
                    </button>
                    </div>
                     <ToastContainer />
                </div>

            </div>
        </div>
    );
};

export default Register;