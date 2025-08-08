import React, { useState } from "react";
import { Disclosure } from "@headlessui/react";
import {
  MenuIcon,
  XIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "@heroicons/react/outline";

function Header() {
  const [showAboutDropdown, setShowAboutDropdown] = useState(false);
  const [showSubNav, setShowSubNav] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const underlineClass =
    "relative text-black hover:text-[#1982C5] font-inter text-base  mt-1 after:absolute after:content-[''] after:block after:w-0 after:h-[2px] after:bg-[#51BE75] after:transition-all after:duration-700 after:ease-in-out after:rounded-full after:top-full hover:after:w-56";
  const underlineClass2 =
    "relative text-black font-inter text-base mt-1  after:absolute after:content-[''] after:block after:w-0 after:h-[2px] after:bg-blue-950 after:transition-all after:duration-700 after:ease-in-out after:rounded-1/2  after:left-0  after:top-full hover:after:w-20";
  let timer;

  const handleSubNavMouseEnter = () => {
    clearTimeout(timer);
    setShowSubNav(true);
  };

  const handleSubNavMouseLeave = () => {
    timer = setTimeout(() => {
      setShowSubNav(false);
    }, 200);
  };

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const toggleSubmenu = (submenu) => {
    if (openSubmenu === submenu) {
      setOpenSubmenu(null);
    } else {
      setOpenSubmenu(submenu);
    }
  };
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 mt-4 px-10  ">
        <header className="  bg-white  h-[90px]  border border-slate-300 rounded-full p-4 hidden lg:block xl:block 2xl:block px-10">
          <div className="flex justify-center items-center ">
            <div className="container mx-auto flex  space-x-20  ">
              <a href="/">
                <img
                  src="/quick-tax-logo.JPG"
                  alt="Logo"
                  className="h-16 w-full"
                />
              </a>
              <div className="flex justify-center items-center  space-x-10  ">
                <a
                  href="/about-us"
                  className="text-black  hover:text-green-600  font-inter text-base  hover:font-bold font-semibold   cursor-pointer flex items-center"
                >
                  About
                </a>

                <div
                  className="transition-opacity duration-150 ease-in-out opacity-100"
                  onMouseEnter={handleSubNavMouseEnter}
                  onMouseLeave={handleSubNavMouseLeave}
                >
                  <a className="text-black hover:text-green-600 font-inter text-base  hover:font-bold font-semibold cursor-pointer flex items-center">
                    Services
                    <ChevronDownIcon
                      className={`h-5 w-5 ml-1 transform transition-transform duration-300 ${
                        showSubNav ? "rotate-180" : ""
                      }`}
                    />
                  </a>
                  {showSubNav && (
                    <div
                      className="absolute top-full   w-[1170px] h-80 right-11  bg-white border  rounded-3xl   px-10 py-8 transition-opacity duration-150 ease-in-out opacity-100"
                      onMouseEnter={handleSubNavMouseEnter}
                      onMouseLeave={handleSubNavMouseLeave}
                    >
                      <div className=" font-inter">
                        <div className="flex justify-between px-10">
                          <div className="flex flex-col space-y-6">
                            <div className="flex items-start space-x-4">
                              <div className="w-12 h-12 bg-blue-100 text-blue-500 flex items-center justify-center rounded-full text-xl">
                                <img src="/vat-tax.png" className="h-9" />
                              </div>
                              <div>
                                <a
                                  href="/corporate-tax-and-vat-tax"
                                  className={underlineClass}
                                >
                                  <h1 className="text-blue-500 font-bold  text-lg">
                                    Corporate Tax and VAT
                                  </h1>
                                </a>
                                <p className="text-sm w-96 text-slate-900">
                                  Stay penalty-free with expert VAT
                                  registration, filing and corporate tax
                                  support.
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-4">
                              <div className="w-12 h-12 bg-blue-100 text-blue-500 flex items-center justify-center rounded-full text-xl">
                                <img src="/advisory.png" className="h-8" />
                              </div>
                              <div>
                                <a
                                  href="/financial-advisory-and-compliance"
                                  className={underlineClass}
                                >
                                  <h1 className="text-blue-500 font-bold  text-lg">
                                    Financial Advisory & Compliance
                                  </h1>
                                </a>
                                <p className="text-sm w-96 text-slate-900">
                                  Make smarter decisions with tailored tax
                                  planning, audits and financial risk insights.
                                </p>
                              </div>
                            </div>

                            <div className="flex items-start space-x-4">
                              <div className="w-12 h-12 bg-blue-100 text-blue-500 flex items-center justify-center rounded-full text-xl">
                                <img src="/accounting.png" className="w-8" />
                              </div>
                              <div>
                                <a
                                  href="/accounts-and-bookkeeping"
                                  className={underlineClass}
                                >
                                  <h1 className="text-blue-500 font-bold text-lg">
                                    Accounts and Bookkeeping
                                  </h1>
                                </a>
                                <p className="text-sm w-96 text-slate-900">
                                  Simplify finances with automated bookkeeping,
                                  accurate reports and expense tracking.
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-start space-x-6">
                            <div className="w-12 h-12 bg-blue-100 text-blue-500 flex items-center justify-center rounded-full text-xl">
                              <img
                                src="/company-registration.png"
                                className="h-9"
                              />
                            </div>

                            <div className="flex flex-col">
                              <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://rbkbusinessworld.com/"
                                className={underlineClass}
                              >
                                <h1 className="text-blue-500 font-bold text-lg">
                                  Company Formation and Business Setup
                                </h1>
                              </a>
                              <p className="text-sm w-96 text-slate-900 mb-4">
                                Launch and grow your business with end-to-end
                                setup, licensing and PRO services.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => (window.location.href = "/contact")}
                  className="   font-inter text-base font-semibold hover:text-green-600 rounded-full"
                >
                  Contact Us
                </button>
              </div>
            </div>
            <button
              onClick={() => (window.location.href = "https://quicktaxdxb.net/auth/login")}
              className="group font-inter text-base font-semibold border rounded-full w-40 px-5 h-12  bg-black text-white inline-flex items-center"
            >
              Sign In
              <span className="relative ml-5 inline-block w-7 h-7 overflow-hidden   border-2  px-2 border-[#CBC9D3] hover:border-green-400  rounded-full">
                {/* Arrow 1 - moves top-right and fades out */}
                <span className="absolute left-1 top-0 font-bold transition-all duration-300 group-hover:translate-x-2 group-hover:-translate-y-2 group-hover:opacity-0">
                  ↗
                </span>
                {/* Arrow 2 - fades in after delay */}
                <span className="absolute left-1 top-0 font-bold text-green-500 opacity-0 transition-opacity duration-300 delay-300 group-hover:opacity-100">
                  ↗
                </span>
              </span>
            </button>{" "}
          </div>
        </header>
      </div>
      <header className="block text-black font-sans fixed w-screen z-50 lg:hidden xl:hidden 2xl:hidden">
        <Disclosure
          as="nav"
          className="bg-white fixed top-0 left-0 right-0 z-50 shadow-lg px-1"
        >
          {({ open }) => (
            <>
              <div className="uppercase max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
                <div className="relative flex items-center justify-between h-14">
                  <div className="absolute inset-y-0 right-0 flex items-center lg:hidden">
                    <Disclosure.Button className="inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:text-gray-700 focus:outline-none focus:ring-1 focus:ring-inset focus:ring-[#006CFF]">
                      <span className="sr-only">Open main menu</span>
                      {open ? (
                        <XIcon className="block h-6 w-6" aria-hidden="true" />
                      ) : (
                        <MenuIcon
                          className="block h-6 w-6"
                          aria-hidden="true"
                        />
                      )}
                    </Disclosure.Button>
                  </div>
                  <div className="flex-shrink-0 flex items-center">
                    <a href="/" className="flex flex-row">
                      <img
                        src="/quick-tax-logo.JPG"
                        alt="Logo"
                        className="h-10"
                      />
                    </a>
                  </div>
                </div>
              </div>
              <Disclosure.Panel className="lg:hidden bg-white">
                <div>
                  <Disclosure.Button
                    key={"HOME"}
                    as="a"
                    href={"/"}
                    className="text-black border-t border-[#acacb5] hover:text-[#006CFF] transition duration-300 ease-in-out font-Sans hover:font-bold block px-3 py-2  text-base font-medium"
                    aria-current={undefined}
                  >
                    Home
                  </Disclosure.Button>
                  <Disclosure.Button
                    key={"about"}
                    as="a"
                    href={"/about-us"}
                    className="hover:underline  border-[#acacb5] text-black  hover:text-[#006CFF] transition duration-300 ease-in-out font-Sans hover:font-bold block px-3 py-2 text-base font-medium"
                    aria-current={undefined}
                  >
                    About
                  </Disclosure.Button>
                  <div className="relative">
                    <div className="flex items-center justify-between  border-[#acacb5]">
                      <Disclosure.Button
                        key={"StartUp"}
                        as="a"
                        className="hover:underline   text-black hover:text-[#006CFF]  transition duration-300 ease-in-out font-Sans hover:font-bold block px-3 py-2  text-base font-medium"
                        aria-current={undefined}
                      >
                        Services
                      </Disclosure.Button>
                      <button
                        onClick={toggleDropdown}
                        className="flex items-center border border-[#006CFF] rounded-sm mr-1  text-[#011927] hover:text-[#0056C1] transition duration-300 ease-in-out"
                      >
                        {isDropdownOpen ? (
                          <ChevronUpIcon
                            className="h-6 w-6 ml-1 mr-1"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronDownIcon
                            className="h-6 w-6 ml-1 mr-1"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>

                    {isDropdownOpen && (
                      <div className="absolute left-0 right-0 mx-auto mt-2 bg-slate-200 rounded-md shadow-lg z-10 w-full">
                        <div className="relative">
                          <div className=" bg-white rounded-md shadow-lg py-1 z-10">
                            <a
                              href="/corporate-tax-and-vat-tax"
                              className="block px-4 py-2 hover:text-[#006CFF]"
                            >
                              Corporate Tax and VAT
                            </a>

                            <a
                              href="/financial-advisory-and-compliance"
                              className="block px-4 py-2  hover:text-[#006CFF]"
                            >
                              Financial Advisory & Compliance
                            </a>
                            <a
                              href="/https://rbkbusinessworld.com/"
                              className="block px-4 py-2  hover:text-[#006CFF]"
                            >
                              Company Formation and Business Setup
                            </a>
                            <a
                              href="/accounts-and-bookkeeping"
                              className="block px-4 py-2   hover:text-[#006CFF]"
                            >
                              Accounts and Bookkeeping
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className=" border-[#acacb5] mb-2">
                    <button
                      onClick={() => (window.location.href = "/contact")}
                      className=" hover:border-[#0056C1]  border border-black text-black  rounded-2xl   py-0.5 px-1.5 mt-2   transition cursor-pointer duration-300 ease-in-out font-inter  mb-2 ml-2"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </header>
    </>
  );
}
export default Header;
