import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from "react-redux"; 
// import React from "react";
// import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

import './index.css'
import { store } from './store/store';
// import store from './store/store.jsx'

createRoot(document.getElementById('root')).render(
   <StrictMode>
    <Provider store={store}>
    <App />
  </Provider>
  </StrictMode>
)
