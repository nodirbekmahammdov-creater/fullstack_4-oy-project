import { Outlet } from "react-router-dom";
import Navbar from "../companents/Navbar";
import Footer from "../companents/Footer";

function PublicLayout() {
  return (
    <>
          <header>
              <Navbar></Navbar>
          </header>
          <main>
              <Outlet></Outlet>
          </main>
          <footer>
              <Footer></Footer>
          </footer>
    </>
  )
}

export default PublicLayout
