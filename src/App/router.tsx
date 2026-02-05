import { createBrowserRouter } from "react-router-dom";
import CaseStudyTasks from "../case-study/CaseStudyTask";

export const router = createBrowserRouter([
{ path: "/", element: <CaseStudyTasks /> },
]);
