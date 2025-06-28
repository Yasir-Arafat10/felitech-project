import { useRoutes } from "react-router-dom";
import { ROUTES } from "../Constants/routes";
import MainLayout from "../Layouts/mainLayout";
import HomePage from "@pages/HomePage";
import ContactPage from "@pages/ContactPage";
import AboutPage from "@pages/AboutPage";
import WebServicePage from "@pages/WebServicePage";
import SoftwareServicesPage from "@pages/SoftwareServicePage";
import OurClientsPage from "@pages/OurClientsPage";
import OurProjectsPage from "@pages/OurProjectsPage";

const AppRoutes = () => {
  return useRoutes([
    {
      path: ROUTES.HOME,
      element: (
        <MainLayout>
          <HomePage />
        </MainLayout>
      ),
    },
    {
      path: ROUTES.OURPROJECTS,
      element: (
        <MainLayout>
          <OurProjectsPage />
        </MainLayout>
      ),
    },
    {
      path: ROUTES.OURCLIENTS,
      element: (
        <MainLayout>
          <OurClientsPage />
        </MainLayout>
      ),
    },
    {
      path: ROUTES.SOFTWARESERVICES,
      element: (
        <MainLayout>
          <SoftwareServicesPage />
        </MainLayout>
      ),
    },
    {
      path: ROUTES.CONTACT,
      element: (
        <MainLayout>
          <ContactPage />
        </MainLayout>
      ),
    },
    {
      path: ROUTES.ABOUT,
      element: (
        <MainLayout>
          <AboutPage />
        </MainLayout>
      ),
    },
    {
      path: ROUTES.WEBSERVICE,
      element: (
        <MainLayout>
          <WebServicePage />
        </MainLayout>
      ),
    },
  ]);
};

export default AppRoutes;
