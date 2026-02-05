import { gql } from 'graphql-request';

export const GET_MERCHANT = gql`
  query getMerchant {
    getMerchant {
      id
      email
      storeName
    }
  }
`;

export const GET_AUTHORIZED_APP = gql`
  query getAuthorizedApp {
    getAuthorizedApp {
      id
      salesChannelId
    }
  }
`;

export const LIST_ORDER = gql`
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

export const LIST_PRODUCT = gql`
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


export const LIST_STOREFRONT = gql`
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
  }
`;

export const SAVE_WEBHOOKS = gql`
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