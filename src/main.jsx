import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  RouterProvider,
} from "react-router";
import './index.css'
import Router from './Router/Router.jsx';
import AuthProvider from './Auth/AuthProvider.jsx';

// TanStack Query Setup
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

// Create the QueryClient instance
const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <RouterProvider router={Router} />
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
)