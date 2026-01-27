import { TokenHelpers } from '@/helpers/token-helpers';

import {useState, useEffect, useCallback} from 'react';
import {ApiRequests} from "@/lib/api-requests";

export function useAuthToken() {
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchToken = async () => {
        try {
            const fetchedToken = await TokenHelpers.getTokenForIframeApp();
            setToken(fetchedToken);
        } catch (error) {
            console.error("Token alınamadı:", error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchToken()
    }, []);

    return { token, loading };
}
