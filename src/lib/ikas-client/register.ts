import {getIkas} from "@/helpers/api-helpers";
import {AuthToken} from "@/models/auth-token";

const registerWebhook = async (token: AuthToken) => {
    const ikasClient = getIkas(token);

    const result = await ikasClient.mutations.saveWebhooks({
        input: {
            endpoint: "https://redle.onrender.com/api/webhooks/ikas",
            scopes: [
                "store/product/created",
                "store/product/updated",
                "store/stock/created",
                "store/stock/updated"
            ],
        }
    });

    return result.data;
};

export default registerWebhook;