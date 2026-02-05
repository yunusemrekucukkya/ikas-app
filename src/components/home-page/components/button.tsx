import { ApiRequests } from "@/lib/api-requests";
import axios from "axios";

export const Button = ({ token, storeName }: { token: string, storeName: string | undefined }) => {

    async function fetchProducts() {
        try {
            const res: any = await ApiRequests.ikas.listProduct(token);
            const products: any = res.data.data;

            if (res.status === 200) {
                console.log("Ürünler çekildi, aktarım başlıyor...");
                try {
                    const transferRes = await axios.post('/api/transfer', {
                        clientId: process.env.NEXT_PUBLIC_CLIENT_ID,
                        products: products
                    });
                    console.log("Aktarım Başarılı:", transferRes.data);
                    alert("Ürünler başarıyla aktarıldı!");
                } catch (error: any) {
                    console.error("AKTARIM HATASI:", error.response?.data || error.message);
                    alert("Aktarım başarısız oldu.");
                }
            }
        } catch (error) {
            console.error('Ürün çekme hatası:', error);
        }
    }

    return (
        <div>
            <button
                onClick={fetchProducts}
                className="text-white bg-blue-600 mt-3 p-3 rounded-2xl cursor-pointer hover:bg-blue-700 transition-colors"
            >
                Ürünleri Aktar
            </button>
        </div>
    );
};