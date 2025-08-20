import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const investmentService = createApi({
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
    getInvestments: builder.query({
      query: () => `/baskets`
    }),
  }),
});

export const { useGetInvestmentsQuery } = investmentService;
