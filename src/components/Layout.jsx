import { Outlet } from "react-router-dom";
import Nav from "./Nav";

const Layout = () => {
  return (
    <>
      <header>
        <Nav></Nav>
      </header>

      <main>
        <Outlet></Outlet>
      </main>
    </>
  );
};

export default Layout;
