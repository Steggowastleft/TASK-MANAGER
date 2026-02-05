import { RouterProvider } from "react-router-dom";
import { router } from "../src/App/router";

export default function App() {
  return <RouterProvider router={router} />;
}
