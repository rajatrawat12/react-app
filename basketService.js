import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const basketServices = createApi({
  reducerPath: "basketApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://10.10.13.33:1337/",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("authToken");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getBaskets: builder.query({
      query: () => `/baskets`,
    }),

    getBasketById: builder.query({
      query: (basketId) => `/basket/${basketId}`,
    }),

    subscribeToBasket: builder.mutation({
      query: ({ basketId, formData }) => ({
        url: `/investments/${basketId}/subscribe`,
        method: "POST",
        body: formData,
      }),
    }),
  }),
});


export const {
  useGetBasketsQuery,
  useGetBasketByIdQuery,
  useSubscribeToBasketMutation,
} = basketServices;
