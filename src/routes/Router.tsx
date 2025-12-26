import { createBrowserRouter, RouterProvider } from "react-router";
import LayoutAdmin from "@/app/modules/admin/layout";
import AdminPage from "@/app/modules/admin/page";
import AuthLayout from "@/app/modules/auth/layout";
import LoginPage from "@/app/modules/auth/login/page";
import { ProtectedRoute } from "@/components/protected-route/ProtectedRoute";
import { GuestRoute } from "@/components/protected-route/GuestRoute";

const routes = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <LayoutAdmin />,
        children: [
          {
            index: true,
            element: <AdminPage />,
          },
          // {
          //   path: "solicitudes",
          //   children: [
          //     {
          //       path: "seguimiento",
          //       element: <SeguimientoPage />,
          //     },
          //     {
          //       path: "seguimiento/:maskedName",
          //       element: <SolicitudSeguimientoPage />,
          //     },
          //     {
          //       path: "tabla-seguimiento",
          //       element: <ListSeguimientoPage />,
          //     },
          //     {
          //       path: "onboarding",
          //       element: <OnboardingPage />,
          //     },
          //     {
          //       path: "actualizacion/:maskedName",
          //       element: <ActualizacionPage />,
          //     },
          //     {
          //       path: "preRegistro",
          //       element: <PreRegistroPage />,
          //     },
          //   ],
          // },
        ],
      },
    ],
  },
  {
    element: <GuestRoute />, // Todas las rutas hijas serán accesibles solo para invitados
    children: [
      {
        path: "/auth",
        element: <AuthLayout />,
        children: [
          {
            path: "login",
            element: <LoginPage />,
          },
        ],
      },
    ],
  },
]);

export const RouterApp = () => <RouterProvider router={routes} />;
