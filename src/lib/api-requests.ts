import axios from 'axios';
import { GetMerchantApiResponse } from '../app/api/ikas/get-merchant/route';
import { GetOrderApiResponse } from '../app/api/ikas/get-order/route';
import { ApiResponseType } from '../globals/constants';
import {ListProductApiResponse} from "@/app/api/ikas/list-product/route";
import {ListStorefrontApiResponse} from "@/app/api/ikas/list-storefront/route";

export async function makePostRequest<T>({ url, data, token }: { url: string; data?: any; token?: string }) {
  return axios.post<ApiResponseType<T>>(url, data, {
    headers: token
      ? {
          Authorization: `JWT ${token}`,
        }
      : undefined,
  });
}

export async function makeGetRequest<T>({ url, data, token }: { url: string; data?: any; token?: string }) {
  return axios.get<ApiResponseType<T>>(url, {
    params: data,
    headers: token
      ? {
          Authorization: `JWT ${token}`,
        }
      : undefined,
  });
}

// API requests object - frontend-backend bridge
export const ApiRequests = {
  ikas: {
    getMerchant: (token: string) => makeGetRequest<GetMerchantApiResponse>({ url: '/api/ikas/get-merchant', token }),
    getOrder: (token: string, orderId: string) => makeGetRequest<GetOrderApiResponse>({ url: '/api/ikas/get-order', token, data: { orderId } }),
    listProduct: (token: string) => makeGetRequest<ListProductApiResponse>({url: '/api/ikas/list-product', token}),
    listStorefront: (token: string) => makeGetRequest<ListStorefrontApiResponse>({url: '/api/ikas/list-storefront', token}),
    postForm: (token:string, formData:any) => makePostRequest({url: '/api/ikas/post-form', token, data: formData})
  },
  redle: {
      register: (token:string, formInfo:any) => makePostRequest({url: '/api/auth/register', token , data: {formInfo}})
  }
};
