import React from "react";
import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaFacebook,
} from "react-icons/fa";
function Footer() {
  return (
    <footer className="pt-10">
      <div className="container xl:mx-auto lg:mx-auto px-4 mb-10">
        <div className="xl:flex lg:flex justify-between xl:px-20  lg:px-20 px-4 space-y-6 xl:space-y-0 lg:space-y-0">
          <div>
            <h4 className="text-[#0080ff] text-lg md:text-xl  font-jakarta font-bold xl:mb-2 lg:mb-2">
              Services
            </h4>
            <ul className="text-base font-inter space-y-2 text-[#716f6f] font-medium">
              <li>
                <a href="/corporate-tax-and-vat-tax" className="hover:text-blue-500">
                Corporate Tax and VAT
                </a>
              </li>
              <li>
                <a href="/financial-advisory-and-compliance" className="hover:text-blue-500">
                Financial Advisory & Compliance
                </a>
              </li>
              <li>
                <a href="/https://rbkbusinessworld.com/" className="hover:text-blue-500">
                Company Formation and Business Setup
                </a>
              </li>
              <li>
                <a href="/accounts-and-bookkeeping" className="hover:text-blue-500">
                Accounts and Bookkeeping
                </a>
              </li>
             
            </ul>
          </div>

          <div className="">
            <h4 className="text-[#0080ff] text-lg md:text-xl  font-jakarta font-bold xl:mb-2 lg:mb-2 ">
              Company
            </h4>
            <ul className="text-base font-inter space-y-2 text-[#716f6f] font-medium "> 
              <li>
                <a href="/contact" className="hover:text-blue-500">
                  Contact-Us
                </a>
              </li>
              <li>
                <a href="/about-us" className="hover:text-blue-500">
                  About-Us
                </a>
              </li>
              <li>
                <a href="/terms-and-conditions" className="hover:text-blue-500">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="hover:text-blue-500">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

      

          <div className="space-y-5 ">
          <img src="/quick-tax-logo-no-background.png" className=" h-16"/>
          <div className="flex space-x-4 ml-3 ">
        <a
          data-aos="zoom-in"
          href=" "
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram
            className="text-pink-500 transition-transform hover:scale-110"
            size={24}
          />
        </a>
        <a
          data-aos="zoom-in"
          href=" "
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin
            className="text-blue-700 transition-transform hover:scale-110"
            size={24}
          />
        </a>
        <a
          data-aos="zoom-in"
          href=" "
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaYoutube
            className="text-red-600 transition-transform hover:scale-110"
            size={24}
          />
        </a>
        <a
          data-aos="zoom-in"
          href=" "
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebook
            className="text-blue-600 transition-transform hover:scale-110"
            size={24}
          />
        </a>
      </div>
          </div>
        </div>
      </div>


      <div className="xl:px-24 lg:px-24 px-10 mb-4 ">
      <h4 className="text-[#0080ff] text-lg md:text-xl font-jakarta font-bold xl:mb-2 lg:mb-2">
      Contact-Us
            </h4>
            <ul className="text-base font-inter space-y-1">
              <li className="text-[#2e2d2d] font-medium">
                <a
                  href="https://www.google.com/maps/search/%231414,+Tamani+Arts+Office,+Business+Bay,+++++++++++++++++++Dubai,+United+Arab+Emirates./@25.1872506,55.2782085,17z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI1MDIwMi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500"
                >
                 <strong  className="text-black "> Quick Tax Services LLC </strong><br></br>
                  #1414, Tamani Arts Office, Business Bay, Dubai, United Arab
                  Emirates.
                </a>
              </li>
              <li>
                <a href="mailto:info@rbkcs.net" className="text-blue-500 font-medium hover:text-blue-600">
                  info@quicktax.com
                </a>
              </li>
              <li>
                <a href="tel:+971 50 8791777" className="hover:text-blue-500 text-[#716f6f] font-medium ">
                  Tel +971 50 8791777
                </a>{" "}
                <br />
              </li>
            </ul>
          </div>

      <div className="bg-[#F3F3F3] w-full xl:px-10 lg:px-10">
        <div className="mx-auto py-5 w-full flex flex-wrap sm:flex-row">
          <p className="font-inter  text-sm text-center w-full text-[#474545]">
            © {new Date().getFullYear()}. Quick Tax Services LLC. All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
