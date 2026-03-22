import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { PlacesProvider } from "./contexts/PlacesContext";
import { AuthProvider } from "./contexts/MockAuthContext";
import ProtectedRoute from "./pages/ProtectedRoute";
import ErrorBoundary from "./components/ErrorBoundary";
import ThemeToggle from "./components/ThemeToggle";

import PlacesList from "./components/PlacesList";
import RegionsList from "./components/RegionsList";
import PlaceDetails from "./components/PlaceDetails";
import Form from "./components/Form";
import SpinnerFullPage from "./components/SpinnerFullPage";

// import Product from "./pages/Product";
// import Pricing from "./pages/Pricing";
// import Homepage from "./pages/Homepage";
// import Login from "./pages/Login";
// import AppLayout from "./pages/AppLayout";
// import PageNotFound from "./pages/PageNotFound";

const Homepage = lazy(() => import("./pages/Homepage"));
const Product = lazy(() => import("./pages/Product"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Login = lazy(() => import("./pages/Login"));
const AppLayout = lazy(() => import("./pages/AppLayout"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));

// dist/assets/index-59fcab9b.css   30.56 kB │ gzip:   5.14 kB
// dist/assets/index-f7c12d89.js   572.44 kB │ gzip: 151.29 kB

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <PlacesProvider>
          <BrowserRouter>
            <Suspense fallback={<SpinnerFullPage />}>
              <ThemeToggle />
              <Routes>
                <Route index element={<Homepage />} />
                <Route path="product" element={<Product />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="login" element={<Login />} />
                <Route
                  path="app"
                  element={
                    <ProtectedRoute>
                      <AppLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<Navigate replace to="places" />} />
                  <Route path="places" element={<PlacesList />} />
                  <Route path="places/:id" element={<PlaceDetails />} />
                  <Route path="regions" element={<RegionsList />} />
                  <Route path="form" element={<Form />} />
                </Route>
                <Route path="*" element={<PageNotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </PlacesProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
