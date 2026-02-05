import { getUserFromRequest } from '@/lib/auth-helpers';
import { AuthTokenManager } from '@/models/auth-token/manager';
import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import axios from 'axios';
import registerWebhook from "@/lib/ikas-client/register";


export async function POST(request: NextRequest) {

    try{
        const user = getUserFromRequest(request);
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const authToken = await AuthTokenManager.get(user.authorizedAppId);
        if (!authToken) {
            return NextResponse.json({ error: { statusCode: 404, message: 'Auth token not found' } }, { status: 404 });
        }
        await registerWebhook(authToken);

        const data = await request.json();

        const payload = {
            data: data,
            timestamp: Date.now()
        };
        const secret:string = process.env.CLIENT_SECRET ?? "";
        const message = JSON.stringify(payload);
        const hmacSignature = crypto
            .createHmac('sha256', secret)
            .update(message)
            .digest('hex');

        const responseFromB:any = await axios.post('https://redle.onrender.com/register/ikas', payload, {
            headers: {
                'x-my-signature': hmacSignature,
                'Content-Type': 'application/json'
            }
        });
        // BAŞARILI DURUM (2xx)
        return NextResponse.json({
            data: {
                statusCode: responseFromB.status,
                message: "İşlem Başarılı",
                result: responseFromB.data
            }
        }, { status: responseFromB.status });

    } catch (error: any) {
        // HATA DURUMU (4xx, 5xx veya Bağlantı Hatası)
        const errorStatus = error.response?.status || 500;
        const errorData = error.response?.data || { message: "Sunucuya ulaşılamadı" };

        return NextResponse.json({
            error: {
                statusCode: errorStatus,
                message: "Express tarafında hata oluştu",
                details: errorData
            }
        }, { status: errorStatus });
    }
}

