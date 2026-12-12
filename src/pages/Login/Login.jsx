import { Link, useLocation, useNavigate } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthContext from "../../Provider/AuthContext";
import { ToastContainer, toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Helmet } from "react-helmet-async";



const Login = () => {

    const {handleLogin, singInWithGoogle, singInWithFacebook} = useContext(AuthContext);

    const [showPassword, setShowPassWord] = useState(false);

    useEffect(() => {
        AOS.init({
            duration: 1500,
            once: true,
            offset: 100,
        });
    }, []);

    const formSchema = z.object({
        email: z.email("Invalid Email, Please Provide a valid Email.").min(1, "Email is required"),
        password: z.string().min(6, "Invalid password").max(32, "Invalid password"),
    });
    const navigate = useNavigate();
    const location = useLocation();
    console.log(location);
    const notifyForSuccess = () => toast.success("User Logged in Successfully.");
    const notifyForError = () => toast.error("Invalid User");
    const submitLogin = (data) => {
        console.log(data);

        handleLogin(data.email, data.password)
        .then(result => {
            console.log(result.user);
            notifyForSuccess();
            location.state? navigate(location.state): navigate('/');

        })
        .catch(error => {
            console.log(error.message);
            notifyForError();
        })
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

  

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(formSchema)
    });

    return (
        <div>
             <Helmet>
                    <title>Dream Nest | Login</title>
            </Helmet>
            <div className="my-24 rounded-md bg-white py-10 md:py-20 px-5 md:px-16 max-w-2xl mx-auto shadow-sm">
                <div className="">
                    <h2 data-aos="fade-up" className="text-textBrand text-center font-semibold text-3xl mb-12">Login your account</h2>
                    <div data-aos="zoom-out" className="border-t border-dark6 p-4">

                        <form onSubmit={handleSubmit(submitLogin)} className="mt-4" >

                            <div className="mb-6 mt-4">
                                <label data-aos="zoom-out" htmlFor="email" className="text-textBrand text-xl font-semibold">Email address</label>
                                <input data-aos="zoom-out" type="text" name="email" id="email" placeholder="Username or Email" className="text-dark4 bg-textBrandLight text-lg outline-hidden w-full p-4 rounded-md mt-4 font-medium" {...register('email')} />
                                {errors.email && <span className="text-sm text-red-600">{errors.email.message}</span>}

                            </div>
                            <div className="mb-10">
                                <label data-aos="zoom-out" htmlFor="password" className="text-textBrand text-xl font-semibold">Password</label>
                                <div className="mt-4 relative">
                                    <input data-aos="zoom-out" type={showPassword? "text": "password"} name="password" id="password" placeholder="Enter your password" className="text-dark4 bg-textBrandLight text-lg font-medium outline-hidden w-full p-4 rounded-md" {...register('password')} />
                                    <span className="absolute right-4 top-5 text-xl" onClick={()=>setShowPassWord(!showPassword)}>{showPassword? <FaEye></FaEye>:<FaEyeSlash></FaEyeSlash>}</span>
                                </div>
                                {errors.password && <span className="text-sm text-red-600">{errors.password.message}</span>}
                            </div>


                            <input data-aos="zoom-in" type="submit" value="Login" className="bg-btnLogin text-white text-lg font-semibold outline-hidden w-full p-4 rounded-md " />
                        </form>

                        <p data-aos="fade-right" className="mt-8 text-center font-semibold">Have No Account ?<Link to='/register' className="bg-btnLogin text-transparent bg-clip-text ml-2">Register</Link></p>

                    </div>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-5">
                    {/* Google */}
                    <button onClick={handleGoogleSingIN} className="btn bg-white text-black border-[#e5e5e5]">
                        <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                        Login with Google
                    </button>

                    {/* Facebook */}
                    <button onClick={handleFacebookSingIN} className="btn bg-[#1A77F2] text-white border-[#005fd8]">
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

export default Login;