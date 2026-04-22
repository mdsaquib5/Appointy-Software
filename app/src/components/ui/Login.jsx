'use client';
import { useState } from "react";
import Image from "next/image";
import { FiUser, FiPhone } from "react-icons/fi";
import { IoLockClosedOutline } from "react-icons/io5";
import { VscMail } from "react-icons/vsc";
import { useRouter } from "next/navigation";
import { loginUser, registerUser } from "@/api/userAuth";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";

const Login = () => {
    const [currentState, setCurrentState] = useState('Login');
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        number: ''
    });

    const router = useRouter();
    const { setUser } = useAuthStore();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (currentState === 'Login') {
                const response = await loginUser(formData.email, formData.password);
                if (response.success) {
                    setUser(response.user);
                    toast.success("Login successful!");
                    router.push('/');
                } else {
                    toast.error(response.message || "Login failed");
                }
            } else {
                const response = await registerUser(formData);
                if (response.success) {
                    toast.success("Registration successful! Please login.");
                    setCurrentState('Login');
                } else {
                    toast.error(response.message || "Registration failed");
                }
            }
        } catch (error) {
            console.error("Auth error:", error);
            toast.error(error.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className={`auth-container ${currentState === 'Sign Up' ? 'signup-mode' : 'login-mode'}`}>
                <div className="authToggler">
                    <button 
                        onClick={() => {
                            setCurrentState(currentState === 'Login' ? 'Sign Up' : 'Login');
                            setFormData({ name: '', email: '', password: '', number: '' });
                        }}
                    >
                        {currentState === 'Login' ? 'Sign Up' : 'Login'}
                    </button>
                </div>
                <div className="auth-image">
                    <Image
                        src='/signup-bg.webp'
                        alt="auth-image"
                        width={951}
                        height={543}
                        priority
                    />
                </div>
                <div className="auth-box">
                    <form className="auth-form render-animation" key={currentState} onSubmit={handleSubmit}>
                        <div>
                            <div className="auth-heading">
                                {currentState === 'Login' ? 'Sign Into Your Account' : 'Create Your Account'}
                            </div>
                            <div className="auth-sub-heading">
                                {currentState === 'Login'
                                    ? 'Welcome back! Please enter your details to continue.'
                                    : 'Join us today! Please fill in your details to get started.'
                                }
                            </div>
                        </div>
                        <div className="auth-forming">
                            {currentState === 'Sign Up' && (
                                <>
                                    <div className="input-box">
                                        <input 
                                            type="text" 
                                            name="name" 
                                            placeholder="Name" 
                                            required 
                                            autoComplete="name" 
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                        <FiUser />
                                    </div>
                                    <div className="input-box">
                                        <input 
                                            type="text" 
                                            name="number" 
                                            placeholder="Mobile" 
                                            required 
                                            autoComplete="tel" 
                                            value={formData.number}
                                            onChange={handleChange}
                                        />
                                        <FiPhone />
                                    </div>
                                </>
                            )}
                            <div className="input-box">
                                <input 
                                    type="email" 
                                    name="email" 
                                    placeholder="Email" 
                                    required 
                                    autoComplete="email" 
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                <VscMail />
                            </div>
                            <div className="input-box">
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    required
                                    autoComplete={currentState === 'Login' ? 'current-password' : 'new-password'}
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                                <IoLockClosedOutline />
                            </div>
                            <button className="auth-button btn-hover" type="submit" disabled={loading}>
                                {loading ? 'Processing...' : (currentState === 'Login' ? 'Login' : 'Sign Up')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Login;
