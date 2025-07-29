import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  RouterProvider,
} from "react-router";
import './index.css';
import Router from './Router/Router.jsx';
import AuthProvider from './Auth/AuthProvider.jsx';
import StripeProvider from './StripeProvider.jsx'; // Add this

// TanStack Query Setup
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <StripeProvider>
          <RouterProvider router={Router} />
        </StripeProvider>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
);
