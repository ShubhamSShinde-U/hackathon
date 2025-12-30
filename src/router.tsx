import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./routeProtector";

const LazyLandingPage = React.lazy(
  () => import("./pages/landing-page/landing-page")
);

const LazySignupPage = React.lazy(() => import("./pages/sign-up/signp-up"));

const LazyLogin = React.lazy(() => import("./pages/login/login"));

const LazyEdit = React.lazy(() => import("./pages/edit-page/edit-page"));

const LazyHome = React.lazy(()=>import("./pages/home/home"))

export const routes = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<div>Loading</div>}>
        <LazyLandingPage />
      </Suspense>
    ),
  },
  {
    path: "signup",
    element: (
      <Suspense>
        <ProtectedRoute>
          <LazySignupPage />
        </ProtectedRoute>
      </Suspense>
    ),
  },
  {
    path: "login",
    element: (
      <Suspense >
        <ProtectedRoute>
          <LazyLogin />
        </ProtectedRoute>
      </Suspense>
    ),
  },
  {
    path: "edit",
    element: (
      <ProtectedRoute>
        <LazyEdit readonly={false}/>
      </ProtectedRoute>
    ),
  },
  {
    path: "home",
    element: (
      <ProtectedRoute>
        <LazyHome />
      </ProtectedRoute>
    ),
  },
  //   {
  //     path: "*",
  //     element: <LazyLandingPage />,
  //   },
]);
