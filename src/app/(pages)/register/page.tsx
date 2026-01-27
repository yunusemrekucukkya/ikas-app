'use client'

import {ApiRequests} from "@/lib/api-requests";
import React, {useState} from "react";
import {useAuthToken} from "@/app/hooks/use-auth-token";
import validator from 'validator'

const Signup = () => {
    const { token, loading } = useAuthToken();
    if (loading) return <p>Yükleniyor...</p>;
    if (!token) return <p>Erişim reddedildi.</p>;

    return <SignupPage token={token} />
}

const SignupPage = ({ token }: { token: string }) => {
    // Tüm inputlar için state yönetimi
    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        email: '',
        phone: '',
        password: ''
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [error, setError] = useState('');

    const validations = [
        { label: "En az 8 karakter içermelidir", test: (pw: string) => pw.length >= 8 },
        { label: "En az 1 küçük harf olmalıdır", test: (pw: string) => /[a-z]/.test(pw) },
        { label: "En az 1 büyük harf olmalıdır", test: (pw: string) => /[A-Z]/.test(pw) },
        { label: "En az 1 rakam içermelidir", test: (pw: string) => /[0-9]/.test(pw) },
    ];

    // Input değişimlerini yakalayan fonksiyon
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault(); // Sayfa yenilenmesini engeller

        // Şifre validasyon kontrolü yapılabilir
        const isAllValid = validations.every(v => v.test(formData.password));
        if(!isAllValid) return setError("Lütfen şifre kriterlerini karşılayın.");

        if (!formData.name || !formData.surname || !formData.email || !formData.password || !formData.phone) {
            return setError("Lütfen tüm alanları doldurunuz.");
        }
        if (!validator.isEmail(formData.email)) {
            return setError("Geçerli bir mail adresi giriniz.");
        }
        if (formData.name.length > 40) {
            return setError("İsim 40 karakterden fazla olamaz.");
        }
        if (formData.surname.length > 40) {
            return setError("Soyisim 40 karakterden fazla olamaz.");
        }
        if (formData.email.length > 60) {
            return setError("E-Posta adresi 60 karakterden fazla olamaz.");
        }
        if (formData.password.length > 24) {
            return setError("Parola 24 karakterden fazla olamaz.");
        }
        if (formData.phone.length != 10) {
            return setError("10 haneli geçerli bir telefon numarası giriniz.");
        }
        setError("");
        try {
            const res = await ApiRequests.ikas.postForm(token, formData);
        } catch (error:any) {
            const errorData = error.response?.data?.error;
            const errorMessage = errorData?.details?.message || "Bir hata oluştu";
            setError(errorMessage)
        }
    };

    return (
        <section className="grid grid-cols-8 gap-4 content-center mt-14">
            <form
                onSubmit={handleSend}
                className="col-span-4 col-start-3 col-end-7 p-8 bg-[#262626] rounded-xl shadow-2xl"
            >
                <div className="mb-4 grid grid-cols-8 gap-4">
                    <div className="col-start-1 col-end-5">
                        <label className="font-display tracking-tight font-normal block text-white mb-1"> Adınız </label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="font-display text-sm bg-[#FFFFFF0D] text-white p-3 pl-5 rounded-2xl w-full outline-none focus:bg-[#ffffff15] transition"
                            placeholder="Adınızı girin" required />
                    </div>
                    <div className="col-start-5 col-end-9">
                        <label className="font-display tracking-tight font-normal block text-white mb-1"> Soyadınız </label>
                        <input
                            name="surname"
                            value={formData.surname}
                            onChange={handleChange}
                            className="font-display text-sm bg-[#FFFFFF0D] text-white p-3 pl-5 rounded-2xl w-full outline-none focus:bg-[#ffffff15] transition"
                            placeholder="Soyadınızı girin" required />
                    </div>
                </div>
                <div className="mb-4">
                    <label className="font-display tracking-tight font-normal block text-white mb-1"> E-Posta </label>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="font-display text-sm bg-[#FFFFFF0D] text-white p-3 pl-5 rounded-2xl w-full outline-none focus:bg-[#ffffff15] transition"
                        placeholder="E-Posta adresini girin" required />
                </div>
                <div className="mb-4">
                    <label className="font-display tracking-tight font-normal block text-white mb-1"> Telefon Numarası </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" className="w-5 h-auto rounded-sm">
                                <rect width="1200" height="800" fill="#E30A17" /><circle cx="425" cy="400" r="200" fill="#fff" /><circle cx="475" cy="400" r="160" fill="#E30A17" /><polygon fill="#fff" points="583,400 721,445 668,291 668,509 721,355" />
                            </svg>
                            <span className="text-sm text-white ml-2 border-r border-white/20 pr-2">+90</span>
                        </div>
                        <input
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleChange}
                            className="font-display text-sm bg-[#FFFFFF0D] text-white pl-20 p-3 rounded-2xl w-full outline-none"
                            placeholder="5xx xxx xx xx" maxLength={10} required />
                    </div>
                </div>
                <div className="mb-6">
                    <label className="font-display tracking-tight font-normal block text-white mb-1"> Şifre </label>
                    <div className="relative mb-3">
                        <input
                            name="password"
                            type={showPassword ? "text" : "password"}
                            value={formData.password}
                            onChange={handleChange}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            className="font-display text-sm bg-[#FFFFFF0D] text-white p-3 pl-5 pr-12 rounded-2xl w-full outline-none border border-transparent focus:border-white/10"
                            placeholder="Şifre girin" required />
                        <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-500 hover:text-white"
                        >
                            {showPassword ? (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                            )}
                        </button>
                    </div>
                    <div className={`space-y-2 px-1 transition-all duration-300 ${isFocused ? 'opacity-100 max-h-40' : 'opacity-0 max-h-0 overflow-hidden'}`}>
                        {validations.map((v, index) => {
                            const isValid = v.test(formData.password);
                            return (
                                <div key={index} className={`flex items-center text-[12px] transition-colors ${isValid ? 'text-green-500' : 'text-gray-500'}`}>
                                    <div className={`mr-2 flex items-center justify-center w-3.5 h-3.5 rounded-full border ${isValid ? 'bg-green-500 border-green-500' : 'border-gray-700'}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke={isValid ? "white" : "currentColor"} strokeWidth="4"><polyline points="20 6 9 17 4 12"/></svg>
                                    </div>
                                    {v.label}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-xs p-3 rounded-xl mb-4 flex items-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    className="w-full font-display font-medium bg-[#FEF7AF] hover:bg-[#fde047] text-black rounded-2xl py-3 transition-all transform active:scale-[0.98]"
                >
                    Hesap Oluştur
                </button>
            </form>

        </section>
    );
}

export default Signup;