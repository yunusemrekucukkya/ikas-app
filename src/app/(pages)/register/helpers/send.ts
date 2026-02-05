import axios from 'axios';
import {config} from "@/globals/config";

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

const send = async (formData:FormData) : Promise<ReturnData> => {
    try {
        const res = await axios.post(`${config.domain.server}/register/ikas`,
            {
                data:{
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    phone: formData.phone,
                    password: formData.password
                }
            },{headers: { "Content-Type": "application/json",}})

        if(res.status == 200){
            return {statusCode:res.status ?? 200, message: "Giriş Başarılı"}
        }
        return {statusCode:res.status ?? 400, message: "Hata oluştu"}

    } catch (error:any) {
        return {statusCode:error.response.status ?? 500, message: error.response.data ?? "Kayıt oluşturulamadı."}
    }
}
export default send;