'use server'
import { getUserFromRequest } from '@/lib/auth-helpers';
import { AuthTokenManager } from '@/models/auth-token/manager';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {

    try {

        request.nextUrl.password

    } catch (error) {
        console.error('Error fetching merchant:', error);
        return NextResponse.json({ error: { statusCode: 500, message: 'Failed to fetch products' } }, { status: 500 });
    }
}

