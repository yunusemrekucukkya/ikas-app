import { ApiRequests } from "@/lib/api-requests";
import axios from "axios";

export const Button2 = ({ token, storeName }: { token: string, storeName: string | undefined }) => {

    async function fetchProducts() {
        try {
            const res: any = await ApiRequests.ikas.listStorefront(token);
            console.log(token)
            console.log(res)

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
                listStorefront
            </button>
        </div>
    );
};