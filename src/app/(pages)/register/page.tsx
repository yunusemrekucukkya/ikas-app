'use client'

import {ApiRequests} from "@/lib/api-requests";
import React, {useState} from "react";
import {useAuthToken} from "@/app/hooks/use-auth-token";
import validator from 'validator'
import validForm from "./helpers/valid-form.js";
import toast from "react-hot-toast"

const Signup = () => {
    const { token, loading } = useAuthToken();
    if (loading) return <p>Yükleniyor...</p>;
    if (!token) return <p>Erişim reddedildi.</p>;

    return <SignupPage token={token} />
}

const SignupPage = ({ token }: { token: string }) => {
    // Tüm inputlar için state yönetimi
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: ''
    });


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        if (name === "phone") {
            const onlyNums = value.replace(/[^0-9]/g, '');
            if (onlyNums.length <= 10) {
                setFormData(prev => ({ ...prev, [name]: onlyNums }));
            }
            return;
        }

        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setIsLoading(true);

        const {statusCode, message} : {statusCode:number, message:string} = await validForm(formData);

        setIsLoading(false);

        if (statusCode === 200) {
            toast.success(message)
        } else if (statusCode === 400 || statusCode === 500) {
            toast.error(message)
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md rounded-lg bg-gray-50 border border-gray-200 p-6 shadow-sm">
                <div className="mb-6 flex justify-center">
                    <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/dummyLogo/dummyFavicon.svg" alt="logo" width="45" height="45" />
                </div>

                <h1 className="mb-6 text-center text-2xl font-semibold text-gray-800">Create Account</h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name & Surname Side by Side */}
                    <div className="flex gap-3">
                        <div className="w-1/2">
                            <label className="mb-1 block text-sm text-gray-400">Name</label>
                            <input type="text" name="firstName" placeholder="John" required value={formData.firstName} onChange={handleChange}
                                   className="py-2 w-full rounded border border-gray-300 bg-slate-100 px-3 text-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"/>
                        </div>
                        <div className="w-1/2">
                            <label className="mb-1 block text-sm text-gray-400">Surname</label>
                            <input type="text" name="lastName" placeholder="Doe" required value={formData.lastName} onChange={handleChange}
                                   className="py-2 w-full rounded border border-gray-300 bg-slate-100 px-3 text-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"/>
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="mb-1 block text-sm text-gray-400">Email</label>
                        <input type="email" name="email" placeholder="john@example.com" required value={formData.email} onChange={handleChange}
                               className="py-2 w-full rounded border border-gray-300 bg-slate-100 px-3 text-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"/>
                    </div>

                    {/* Phone Number (TR) */}
                    <div>
                        <label className="mb-1 block text-sm text-gray-400">Phone Number</label>
                        <div className="relative flex">
                            <span className="inline-flex items-center px-3 rounded-l border border-r-0 border-gray-300 bg-slate-200 text-gray-600 text-sm">
                                🇹🇷 +90
                            </span>
                            <input type="tel" name="phone" placeholder="5xx xxx xxxx" required value={formData.phone} onChange={handleChange}
                                   className="py-2 w-full rounded-r border border-gray-300 bg-slate-100 px-3 text-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"/>
                        </div>
                        <p className="mt-1 text-[10px] text-gray-400">Lütfen başında 0 olmadan 10 hane giriniz.</p>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="mb-1 block text-sm text-gray-400">Password</label>
                        <div className="relative">
                            <input type={showPassword ? "text" : "password"} name="password" placeholder="••••••••" required value={formData.password} onChange={handleChange}
                                   className="py-2 w-full rounded border border-gray-300 bg-slate-100 px-3 text-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none"/>
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-gray-400 hover:text-indigo-500">
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                        {/* Password Helper */}
                        <div className="mt-2 grid grid-cols-2 gap-1">
                            <p className={`text-[10px] ${formData.password.length >= 8 ? 'text-green-500' : 'text-gray-400'}`}>• Min 8 Karakter</p>
                            <p className={`text-[10px] ${/[A-Z]/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`}>• 1 Büyük Harf</p>
                            <p className={`text-[10px] ${/[a-z]/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`}>• 1 Küçük Harf</p>
                            <p className={`text-[10px] ${/[0-9]/.test(formData.password) ? 'text-green-500' : 'text-gray-400'}`}>• 1 Rakam</p>
                        </div>
                    </div>

                    <button disabled={isLoading} className="mt-4 py-2.5 font-medium w-full rounded bg-indigo-500 text-white transition-colors hover:bg-indigo-600 disabled:bg-indigo-300">
                        {isLoading ? "Processing..." : "Register Now"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Signup;