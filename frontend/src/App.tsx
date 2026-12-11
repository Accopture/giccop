import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import Navbar from "./components/navbar/navbar";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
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
