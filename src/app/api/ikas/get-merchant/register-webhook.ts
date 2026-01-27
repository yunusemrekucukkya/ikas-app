import {getIkas} from "@/helpers/api-helpers";
import {AuthToken} from "@/models/auth-token";

export const registerWebhook = async (token: AuthToken) => {
    const ikasClient = getIkas(token);

    const result = await ikasClient.mutations.saveWebhooks({
        input: {
            endpoint: "https://redle.onrender.com/api/webhooks/ikas",
            scopes: [
                "store/product/updated",
                "store/product/created",
                "store/customer/created"
            ],
        }
    });

    return result.data;
};