// components/Layout.js

// import WhatsAppButton from './WhatsAppButton';

const Layout = ({ children }) => {
  return (
    // <div className="relative min-h-screen bg-[#f9fbfa]">
<div>
      {children}
      {/* <WhatsAppButton /> */}
    </div>
  );
};
// 2xl:px-48
export default Layout;

//  className="relative min-h-screen   bg-gradient-to-br from-[#f9fbfa] via-white to-[#f2f3f2]"