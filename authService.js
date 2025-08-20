


import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authServices = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://10.10.13.33:1337/' }), 
  endpoints: (builder) => ({
    sendOtp: builder.mutation({
      query: (mobile) => ({
        url: '/send-otp',
        method: 'POST',
        body: { mobile },
      }),
    }),
    verifyOtp: builder.mutation({
      query: ({ mobile, otp }) => ({
        url: '/verify-otp',
        method: 'POST',
        body: { mobile, otp },
      }),
    }),
  }),
});

export const { useSendOtpMutation, useVerifyOtpMutation } = authServices;