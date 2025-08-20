



import { configureStore } from '@reduxjs/toolkit';
import { authServices } from '../services/authService';
import { investmentService } from '../services/investmentService';
import { basketServices } from "../services/basketService";

export const store = configureStore({
  reducer: {
    [authServices.reducerPath]: authServices.reducer,
    [investmentService.reducerPath]: investmentService.reducer,
    [basketServices.reducerPath]: basketServices.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authServices.middleware,
      investmentService.middleware,
      basketServices.middleware
    ),
});