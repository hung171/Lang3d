import Navbar from "./NavBar";
import Footer from "./Footer";

function Layout({ children }) {
  return (
    <>
      <Navbar />

      <main>
        {children}
        <Footer />
      </main>
    </>
  );
}

export default Layout;