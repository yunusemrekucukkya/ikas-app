import { BaseGraphQLAPIClient, BaseGraphQLAPIClientOptions, APIResult } from '@ikas/admin-api-client';


export type OrderStatusEnum = string;
export type OrderPaymentStatusEnum = string;
export type OrderPackageStatusEnum = string;

export type StringFilterInput = {
  eq?: string;
  in?: Array<string>;
  ne?: string;
  nin?: Array<string>;
}

export type WebhookInput = {
  endpoint: string;
  salesChannelIds?: Array<string>;
  scopes: Array<string>;
}

export type GetMerchantQueryVariables = {}

export type GetMerchantQueryData = {
  id: string;
  email: string;
  storeName?: string;
}

export interface GetMerchantQuery {
  getMerchant: GetMerchantQueryData;
}

export type GetAuthorizedAppQueryVariables = {}

export type GetAuthorizedAppQueryData = {
  id: string;
  salesChannelId?: string;
}

export interface GetAuthorizedAppQuery {
  getAuthorizedApp: GetAuthorizedAppQueryData;
}

export type ListOrderQueryVariables = {
  id?: StringFilterInput;
}

export type ListOrderQueryData = {
  data: Array<{
  id: string;
  orderNumber?: string;
  orderedAt?: number;
  status: OrderStatusEnum;
  orderPaymentStatus?: OrderPaymentStatusEnum;
  orderPackageStatus?: OrderPackageStatusEnum;
  totalFinalPrice: number;
  currencyCode: string;
  customer?: {
  id?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  fullName?: string;
};
  billingAddress?: {
  firstName: string;
  lastName: string;
  phone?: string;
  addressLine1: string;
  addressLine2?: string;
  city: {
  name: string;
};
  state?: {
  name?: string;
};
  country: {
  name: string;
};
  postalCode?: string;
};
  shippingAddress?: {
  firstName: string;
  lastName: string;
  phone?: string;
  addressLine1: string;
  addressLine2?: string;
  city: {
  name: string;
};
  state?: {
  name?: string;
};
  country: {
  name: string;
};
  postalCode?: string;
};
  orderLineItems: Array<{
  id: string;
  quantity: number;
  finalPrice?: number;
  variant: {
  id?: string;
  name: string;
  sku?: string;
};
}>;
}>;
}

export interface ListOrderQuery {
  listOrder: ListOrderQueryData;
}


export type PaginationInput = {
  limit?: number;
  page?: number;
}

export type ListProductsQueryVariables = {
  pagination?: PaginationInput;
}

export type ListProductQueryData = {
  hasNext: boolean;
  limit: number;
  count: number;
  data: Array<{
    id: string;
    name: string;
    totalStock?: number;
    description?: string;
    maxQuantityPerCart?: number;
    brand?: {
      name: string;
    };
    categories?: Array<{
      name: string;
    }>;
    metaData?: {
      slug: string;
    };
    variants: Array<{
      id: string;
      isActive: boolean;
      sellIfOutOfStock?: boolean;
      images?: Array<{
        fileName?: string;
        imageId?: string;
        isMain: boolean;
        isVideo?: boolean;
        order: number;
      }>;
      prices: Array<{
        sellPrice: number;
        discountPrice?: number;
      }>;
      stocks?: Array<{
        productId: string;
        variantId: string;
        stockCount: number;
      }>;
      variantValues?: Array<{
        variantTypeName: string;
        variantValueName: string;
      }>;
    }>;
  }>;
}

export interface ListProductsQuery {
  listProduct: ListProductQueryData;
}


export type ListStorefrontQueryData = {
  id: string;
  createdAt: number;
  deleted: boolean;
  token: string;
  domains: {
    isDefault:boolean,
    name:string,
    redirectDomainName:string,
    createdAt:number,
    updatedAt:number,
    merchantDomainId:string,
    id:string,
    deleted:boolean
  }[];
}

export interface ListStorefrontQuery {
  listStorefront: ListStorefrontQueryData;
}






export type SaveWebhooksMutationVariables = {
  input: WebhookInput;
}

export type SaveWebhooksMutationData = Array<{
  id: string;
  endpoint: string;
  scope: string;
  createdAt?: number;
  deleted: boolean;
}>

export interface SaveWebhooksMutation {
  saveWebhooks: SaveWebhooksMutationData;
}

export class GeneratedQueries {
  client: BaseGraphQLAPIClient<any>;

  constructor(client: BaseGraphQLAPIClient<any>) {
    this.client = client;
  }

  async getMerchant(): Promise<APIResult<Partial<GetMerchantQuery>>> {
    const query = `
  query getMerchant {
    getMerchant {
      id
      email
      storeName
    }
  }
`;
    return this.client.query<Partial<GetMerchantQuery>>({ query });
  }

  async getAuthorizedApp(): Promise<APIResult<Partial<GetAuthorizedAppQuery>>> {
    const query = `
  query getAuthorizedApp {
    getAuthorizedApp {
      id
      salesChannelId
    }
  }
`;
    return this.client.query<Partial<GetAuthorizedAppQuery>>({ query });
  }

  async listOrder(variables: ListOrderQueryVariables): Promise<APIResult<Partial<ListOrderQuery>>> {
    const query = `
  query listOrder($id: StringFilterInput) {
    listOrder(id: $id) {
      data {
        id
        orderNumber
        orderedAt
        status
        orderPaymentStatus
        orderPackageStatus
        totalFinalPrice
        currencyCode
        customer {
          id
          firstName
          lastName
          email
          phone
          fullName
        }
        billingAddress {
          firstName
          lastName
          phone
          addressLine1
          addressLine2
          city {
            name
          }
          state {
            name
          }
          country {
            name
          }
          postalCode
        }
        shippingAddress {
          firstName
          lastName
          phone
          addressLine1
          addressLine2
          city {
            name
          }
          state {
            name
          }
          country {
            name
          }
          postalCode
        }
        orderLineItems {
          id
          quantity
          finalPrice
          variant {
            id
            name
            sku
          }
        }
      }
    }
  }
`;
    return this.client.query<Partial<ListOrderQuery>>({ query, variables });
  }

  async listProduct(variables: ListProductsQueryVariables): Promise<APIResult<Partial<ListProductsQuery>>> {
    const query = `
  query ListProducts($pagination: PaginationInput) {
  listProduct(pagination: $pagination) {
    hasNext
    limit
    count
    data {
      id
      name
      totalStock
      description
      maxQuantityPerCart
      brand {
        name
      }
      categories {
        name
      }
      metaData {
        slug
      }
      variants {
        id
        isActive
        sellIfOutOfStock
        images {
          fileName
          imageId
          isMain
          isVideo
          order
        }
        prices {
          sellPrice
          discountPrice
        }
        stocks {
          productId
          variantId
          stockCount
        }
        variantValues {
          variantTypeName
          variantValueName
        }
      }
    }
    
  }
}
`;
    return this.client.query<Partial<ListProductsQuery>>({ query, variables });
  }


  async listStorefront(): Promise<APIResult<Partial<ListStorefrontQuery>>> {
    const query = `
  query Domains {
  listStorefront {
    domains {
      isDefault
      name
      redirectDomainName
      createdAt
      updatedAt
      merchantDomainId
      id
      deleted
    }
    createdAt
    deleted
    emailSettingsId
    id
    indexPageSeoSettings {
      id
    }
    token
  }
  }
`;
    return this.client.query<Partial<ListStorefrontQuery>>({ query });
  }
}




export class GeneratedMutations {
  client: BaseGraphQLAPIClient<any>;

  constructor(client: BaseGraphQLAPIClient<any>) {
    this.client = client;
  }

  async saveWebhooks(variables: SaveWebhooksMutationVariables): Promise<APIResult<Partial<SaveWebhooksMutation>>> {
    const mutation = `
  mutation SaveWebhooks($input: WebhookInput!) {
    saveWebhooks(input: $input) {
      id
      endpoint
      scope
      createdAt
      deleted
    }
  }
`;
    return this.client.mutate<Partial<SaveWebhooksMutation>>({ mutation, variables });
  }
}

export class ikasAdminGraphQLAPIClient<TokenData> extends BaseGraphQLAPIClient<TokenData> {
  queries: GeneratedQueries;
  mutations: GeneratedMutations;

  constructor(options: BaseGraphQLAPIClientOptions<TokenData>) {
    super(options);
    this.queries = new GeneratedQueries(this);
    this.mutations = new GeneratedMutations(this);
  }
}
