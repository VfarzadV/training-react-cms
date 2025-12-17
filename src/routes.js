import Dashboard from "./Components/Dashboard/Dasboard";
import Products from "./Components/Products/Products";
import Comments from "./Components/Comments/Comments";
import Users from "./Components/Users/Users";
import Charts from "./Components/Chart/Chart";
import Orders from "./Components/Orders/Orders";
import Offs from "./Components/Offs/Offs";

const routes = [
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/products", element: <Products /> },
  { path: "/comments", element: <Comments /> },
  { path: "/users", element: <Users /> },
  { path: "/Charts", element: <Charts /> },
  { path: "/orders", element: <Orders /> },
  { path: "/offs", element: <Offs /> },
];

export default routes;
    