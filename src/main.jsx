import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "./App.css"
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from "react-redux"
import store from './Store/Store.js'
import { ToastProvider } from './ContextApi/Toastprovider.jsx'
import { LoaderProvider } from './ContextApi/LoaderProvider.jsx'
import QueryProvider from './Config/ReactQuery.jsx'
createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter basename='/' >
      <Provider store={store}>
        <ToastProvider>
          <LoaderProvider>
            <QueryProvider>
               <App />
            </QueryProvider>
          </LoaderProvider>
        </ToastProvider>
      </Provider>
    </BrowserRouter>
  </>,
)
