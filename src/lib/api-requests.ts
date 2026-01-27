import axios from 'axios';
import { GetMerchantApiResponse } from '../app/api/ikas/get-merchant/route';
import { GetOrderApiResponse } from '../app/api/ikas/get-order/route';
import { ApiResponseType } from '../globals/constants';
import {GetProductApiResponse} from "@/app/api/ikas/get-product/route";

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
    getProduct: (token: string) => makeGetRequest<GetProductApiResponse>({url: '/api/ikas/get-product', token}),
    postForm: (token:string, formData:any) => makePostRequest({url: '/api/ikas/post-form', token, data: formData})
  },
  redle: {
      register: (token:string, formInfo:any) => makePostRequest({url: '/api/auth/register', token , data: {formInfo}})
  }
};
