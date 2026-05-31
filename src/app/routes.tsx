import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Education } from "./components/Education";
import { Projects } from "./components/Projects";
import { ProjectDetail } from "./components/ProjectDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "education", Component: Education },
      { path: "projects", Component: Projects },
      { path: "projects/:projectId", Component: ProjectDetail },
    ],
  },
]);
