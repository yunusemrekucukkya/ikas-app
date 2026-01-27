import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const secret = process.env.CLIENT_SECRET;
        const renderUrl = 'https://redle.onrender.com/api/setup/ikas';

        const response = await axios.post(renderUrl, body, {
            headers: {
                'Authorization': `Bearer ${secret}`,
                'Content-Type': 'application/json'
            },
            timeout: 15000
        });
        return NextResponse.json(response.data);
    } catch (error: any) {
        console.error("Proxy Hatası:", error.response?.data || error.message);
        return NextResponse.json(
            { error: 'Aktarım sırasında bir hata oluştu' },
            { status: error.response?.status || 500 }
        );
    }
}