import validator from 'validator';
import send from './send.js'

interface FormData {
    firstName: string,
    lastName: string,
    email: string,
    phone: string,
    password: string
}

interface ReturnData {
    statusCode: number,
    message: string
}

const isPasswordValid = (pass: string) => {
    const hasUpper = /[A-Z]/.test(pass);
    const hasLower = /[a-z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const isLongEnough = pass.length >= 8;
    return hasUpper && hasLower && hasNumber && isLongEnough;
};


const validForm = async (formData:FormData) : Promise<ReturnData> => {

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.phone) {
        return {statusCode: 400, message: "Lütfen tüm alanları doldurunuz."}
    }
    if (!validator.isEmail(formData.email)) {
        return {statusCode: 400, message: "Geçerli bir mail adresi giriniz."}
    }
    if (formData.firstName.length > 40) {
        return {statusCode: 400, message: "İsim 40 karakterden fazla olamaz."}
    }
    if (formData.lastName.length > 40) {
        return {statusCode: 400, message: "Soyisim 40 karakterden fazla olamaz."}
    }
    if (formData.email.length > 60) {
        return {statusCode: 400, message: "E-Posta adresi 60 karakterden fazla olamaz."}
    }
    if (formData.password.length > 24) {
        return {statusCode: 400, message: "Parola 24 karakterden fazla olamaz."}
    }
    if (formData.phone.length != 10) {
        return {statusCode: 400, message: "10 haneli geçerli bir telefon numarası giriniz."}
    }
    if (!isPasswordValid(formData.password)) {
        return {statusCode: 400, message: "Şifre kriterleri karşılanmıyor!"}
    }

    const {statusCode, message} = await send(formData)

    return {statusCode: statusCode, message: message}
}
export default validForm;