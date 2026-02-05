import { ListProductQueryData } from '@/lib/ikas-client/generated/graphql';
import { getIkas } from '@/helpers/api-helpers';
import { getUserFromRequest } from '@/lib/auth-helpers';
import { AuthTokenManager } from '@/models/auth-token/manager';
import { NextRequest, NextResponse } from 'next/server';

export type ListProductApiResponse = {
    product?: ListProductQueryData;
};


export async function GET(request: NextRequest, limit:number=5, page:number=1) {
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

        const productResponse:any = await ikasClient.queries.listProduct({});

        if (productResponse.isSuccess && productResponse.data && productResponse.data.listProduct) {
            return NextResponse.json({ data: { products: productResponse.data.listProduct } });
        } else {
            return NextResponse.json({ error: { statusCode: 403, message: 'products not found' } }, { status: 403 });
        }
    } catch (error) {
        console.error('Error fetching merchant:', error);
        return NextResponse.json({ error: { statusCode: 500, message: 'Failed to fetch products' } }, { status: 500 });
    }
}

