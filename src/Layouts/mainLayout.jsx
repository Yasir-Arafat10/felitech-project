/* eslint-disable no-unused-vars */
import Header from "./header";
import Footer from "./footer";

const MainLayout = ({ children, showHeader2 = false }) => {
  return (
    <div>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
