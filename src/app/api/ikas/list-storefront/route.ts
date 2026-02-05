import { ListStorefrontQueryData } from '@/lib/ikas-client/generated/graphql';
import { getIkas } from '@/helpers/api-helpers';
import { getUserFromRequest } from '@/lib/auth-helpers';
import { AuthTokenManager } from '@/models/auth-token/manager';
import { NextRequest, NextResponse } from 'next/server';

export type ListStorefrontApiResponse = {
    Storefront?: ListStorefrontQueryData;
};

export async function GET(request: NextRequest,) {
    try {
        const user = getUserFromRequest(request);
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const authToken = await AuthTokenManager.get(user.authorizedAppId);
        if (!authToken) {
            return NextResponse.json({ error: { statusCode: 404, message: 'Auth token not found' } }, { status: 404 });
        }

        const ikasClient = getIkas(authToken);

        // Ham sonucu bekleyin
        const response:any = await ikasClient.queries.listStorefront();

        // GraphQL hatalarını kontrol edin
        if (response.errors) {
            console.error('GraphQL Errors:', response.errors);
            return NextResponse.json({
                error: response.errors[0].message
            }, { status: 403 });
        }

        // Veriyi döndürün (Unutmayın: listStorefront bir dizidir!)
        return NextResponse.json(response);

    } catch (error:any) {
        console.error('SERVER_ERROR_DETAIL:', {
            message: error.message,
            stack: error.stack,
            graphQLErrors: error.networkError?.result?.errors || error.graphQLErrors
        });
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }

}

