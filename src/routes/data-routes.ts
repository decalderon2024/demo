import { type LucideIcon, ClipboardPenLine, HomeIcon } from "lucide-react";

interface Props {
  navMain: {
    title: string;
    url: string;
    icon: LucideIcon;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
}

export const dataRoutes: Props = {
  navMain: [
    {
      title: "Inicio",
      icon: HomeIcon,
      url: "/",
    },
    {
      title: "Solicitudes",
      url: "/solicitudes",
      icon: ClipboardPenLine,
      items: [
        {
          title: "Seguimiento",
          url: "/solicitudes/seguimiento",
        },
        {
          title: "Tabla Seguimiento",
          url: "/solicitudes/tabla-seguimiento",
        },
        {
          title: "Onboarding",
          url: "/solicitudes/onboarding",
        },
        {
          title: "Actualización",
          url: "/solicitudes/actualizacion",
        },
        {
          title: "Pre Registro",
          url: "/solicitudes/preRegistro",
        },
      ],
    },

    // {
    //   title: "Créditos",
    //   url: "#",
    //   icon: Wallet,
    //   items: [
    //     {
    //       title: "Pagos",
    //       url: "creditos/pagos",
    //     },
    //     {
    //       title: "Project Structure",
    //       url: "#",
    //     },
    //   ],
    // },
  ],
};
