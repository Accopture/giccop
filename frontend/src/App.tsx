import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import Navbar from "./components/navbar/navbar";
import Home from "./components/home/home";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [{ index: true, Component: Home }],
  },
]);
function RootLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

function App() {
  return <RouterProvider router={router} />;
}
export default App;
