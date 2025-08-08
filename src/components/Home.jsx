import React, { useState, useRef } from "react";
import Servicescontactform from "@/components/Servicescontactform";
function Home() {
  const [openItems, setOpenItems] = useState([0]); // First FAQ is open by default
  const itemRefs = useRef([]);

  const toggleItem = (index) => {
    setOpenItems((prevOpenItems) => {
      if (prevOpenItems.includes(index)) {
        // If the item is already open, close it
        return prevOpenItems.filter((item) => item !== index);
      } else {
        // Otherwise, add it to the open items array
        return [...prevOpenItems, index];
      }
    });
    scrollToItem(index); // Smooth scroll to the clicked item
  };

  const scrollToItem = (index) => {
    if (itemRefs.current[index]) {
      itemRefs.current[index].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const faqData = [
    {
      title: "What is Value Added Tax (VAT)?",
      content: (
        <>
          <p className="text-base font-inter">
            Value Added Tax (VAT) is a consumption tax levied on the value added
            to goods and services at each stage of production or distribution.
            In the UAE, VAT was introduced on January 1, 2018, at a standard
            rate of 5%. It applies to most goods and services, with certain
            exemptions and zero-rated supplies.
          </p>
        </>
      ),
    },
    {
      title: "How can Quick Tax help with VAT compliance?",
      content: (
        <>
          <p className="text-base font-inter">
            Quick Tax offers comprehensive VAT services, including registration,
            compliance, advisory, audit support and training. Our experts
            ensure that your business meets all VAT requirements, helping you
            avoid penalties and optimize your tax position.
          </p>
        </>
      ),
    },
    {
      title: "How can  Quick Tax help with Corporate Tax compliance?",
      content: (
        <>
          <p className="text-base font-inter">
            Quick Tax offers comprehensive corporate tax services, including
            registration, compliance, advisory, audit support and training. Our
            experts ensure that your business meets all corporate tax
            requirements, helping you avoid penalties and optimize your tax
            position.
          </p>
        </>
      ),
    },
    {
      title: "Why Choose Quick Tax for Tax Consultancy?",
      content: (
        <>
          <p className="text-base font-inter">
            Comprehensive business valuation services tailored to your needs.
          </p>
          <ui>
            <li>
              Experienced professionals with in-depth knowledge of market
              trends.
            </li>
            <li>
              Detailed reports suitable for financial reporting and strategic
              planning.
            </li>
          </ui>
        </>
      ),
    },
  ];

  return (
    <>
      <div className="bg-gradient-to-l xl:h-screen lg:h-screen from-[#b5dcf7] via-[#ddfde5] to-[#a2fabd]">
        <div className="xl:pt-40 lg:pt-40 pt-24 py-10  xl:space-y-10 lg:space-y-10  space-y-6">
          <div className="flex  justify-center items-center ">
            <div className="border border-[#cbc9d3] flex rounded-full items-center xl:p-1 lg:p-1 font-inter">
              <h1 className=" border  bg-black text-white xl:px-3 lg:px-3 px-1 py-2 rounded-full">
                Awesome News!
              </h1>
              <p className="xl:px-3 lg:px-3 px-2 py-2 flex">
                {" "}
                <strong className="text-[#2674F9] mr-1 ">
                Your {" "}
                </strong>{" "}
                fully complied now
                <strong className="xl:block lg:block hidden"> 🎉 </strong>
              </p>
            </div>
          </div>

          <div className="flex flex-col text-center justify-center items-center xl:space-y-10 lg:space-y-6 space-y-3 xl:mt-8 lg:mt-8 mt-5 px-2 xl:px-0 lg:px-0">
            <h1 className="xl:text-6xl lg:text-6xl text-5xl font-jakarta font-semibold animate__animated animate__backInDown">
              Effortless
              <strong className="font-semibold text-[#2775F1]">
                {" "}
                Tax{" "}
              </strong>{" "}
              <strong className="xl:text-6xl lg:text-6xl text-4xl font-semibold font-jakarta">
                {" "}
                Compliance{" "}
              </strong>
            </h1>
            <p className="text-xl font-inter font-medium text-[#7b7a80] xl:w-1/2 lg:w-1/2">
              Hassle-free VAT, tax filings, bookkeeping and setup to keep you
              compliant and penalty-free.
            </p>

            <button
              onClick={() => (window.location.href = "/contact")}
              className="font-inter w-40 uppercase font-semibold text-xl py-2 px-3 bg-[#31b55b] text-white  hover:bg-[#2775F1] mt-7  rounded-3xl animate__animated animate__shakeY animate__infinite "
              style={{ animationDuration: "20s" }}
            >
              Quick Now
            </button>
          </div>
        </div>
      </div>

      <div className=" bg-gradient-to-tr  from-[#cee9fc] via-[#A6FAC0] to-[#B7DDF6]">
        <div className="xl:flex lg:flex  justify-between xl:px-24 lg:px-24 px-4 xl:space-y-0 lg:space-y-0 space-y-7 xl:pt-20 lg:pt-0 pt-6  ">
          <div className="flex flex-col  items-center text-center xl:space-y-4 lg:space-y-4 space-y-2">
            <img
              src="/Partnership.png"
              className="w-16 bg-white rounded-xl p-2"
              alt="Partnership"
            />
            <h1
              data-aos="fade-up"
              className="text-3xl font-inter font-semibold text-[#2674F9]"
            >
              Partnership Inquiries
            </h1>
            <h2
              data-aos="fade-down"
              className="text-xl font-syne xl:pb-4 lg:pb-4 pb-1"
            >
              Connect with our team to explore partnership opportunities.
            </h2>
            <button
              onClick={() => (window.location.href = "/contact")}
              className="font-parkinsans border hover:border-2 bg-white hover:border-green-600 border-black rounded-full px-2 py-1 font-semibold text-xl"
            >
              <strong className="text-[#2775F1] font-semibold hover:text-[#919291]">
                Inquiries{" "}
              </strong>{" "}
              <strong className="text-[#26B452] hover:text-[#2775F1]">
                Now{" "}
              </strong>
            </button>
          </div>

          <div className="flex flex-col items-center   text-center xl:space-y-4 lg:space-y-4 space-y-1">
            <img
              src="/live-chat.png"
              className="w-16 bg-white rounded-xl p-2"
              alt="Live Chat"
            />
            <h1
              data-aos="fade-up"
              className="text-3xl font-inter font-semibold text-[#2674F9]"
            >
              Live Chat
            </h1>
            <h2
              data-aos="fade-down"
              className="text-xl font-syne xl:pb-4 lg:pb-4 pb-1"
            >
              Connect Instantly with Our Team via Live Chat Now
            </h2>
            <button
              onClick={() => (window.location.href = "/contact")}
              className="font-parkinsans bg-white font-semibold text-xl border hover:border-2 hover:border-green-600 border-black rounded-full px-2 py-1"
            >
              {" "}
              <strong className="text-[#2775F1] font-semibold hover:text-[#26B452]">
                Start{" "}
              </strong>{" "}
              <strong className="text-[#26B452] hover:text-[#2775F1]">
                Chat{" "}
              </strong>
            </button>
          </div>
        </div>

        <div className="xl:px-16 lg:px-16 xl:py-20 lg:py-20 py-6">
          <div className="flex bg-gradient-to-br from-[#e2f3ff]  to-[#cdfada] rounded-3xl py-10 shadow-2xl   justify-center items-center flex-col  text-center  ">
            <h1
              data-aos="fade-up"
              className="xl:text-5xl lg:text-5xl text-3xl font-jakarta font-bold xl:ml-12 lg:ml-12"
            >
              Why{" "}
              <strong className=" text-[#2775F1] font-bold"> Choose </strong>{" "}
              Us?
            </h1>
            <p
              data-aos="fade-down"
              className="xl:ml-10 lg:ml-10 font-inter mt-4 text-green-600 font-semibold text-xl"
            >
              Your Trusted Partner for Tax, Compliance, Company Formation &
              Accounting Solutions
            </p>
            <div className="xl:flex xl:space-x-10 lg:flex lg:space-x-10 items-center mt-10 ">
              <div className="space-y-1">
                <h1
                  data-aos="fade-up"
                  className="text-xl font-jakarta font-bold text-[#2a2727]"
                >
                  For All{" "}
                  <strong className="font-semibold text-[#26B452]">
                    {" "}
                    UAE{" "}
                  </strong>{" "}
                  Businesses & Individuals{" "}
                </h1>
                <p
                  data-aos="fade-down"
                  className="font-jakarta font-medium text-sm text-[#61616B] "
                >
                  Whether local or remote, we handle your <br></br> tax &
                  compliance.{" "}
                </p>
              </div>
              <img
                data-aos="fade-up"
                src="/mobile-banking.jpg"
                alt=""
                className="xl:w-72 lg:w-72 px-4 py-4  rounded-sm"
              />
              <div className="space-y-1 text-start xl:text-center lg:text-center ml-10 xl:ml-0 lg:ml-0">
                <h1
                  data-aos="fade-up"
                  className="text-xl font-jakarta font-bold text-[#2a2727]"
                >
                  {" "}
                  Stay 100%{" "}
                  <strong className="font-semibold text-[#26B452]">
                    TAX
                  </strong>{" "}
                  Compliant
                </h1>
                <p
                  data-aos="fade-down"
                  className="font-jakarta font-medium text-sm text-[#61616B]"
                >
                  Avoid penalties with automated tax filings.
                </p>
              </div>
            </div>
            <div className="xl:flex lg:flex xl:space-x-20 lg:space-x-20  xl:mt-10 lg:mt-10 mt-5 space-y-4 xl:space-y-0 lg:space-y-0 text-start xl:text-center lg:text-center">
              <div className="space-y-1">
                <h1 className="text-xl font-jakarta font-bold text-[#2a2727]">
                  {" "}
                  Full-Service{" "}
                  <strong className="font-semibold text-[#26B452]">
                    {" "}
                    Business{" "}
                  </strong>{" "}
                  Solutions
                </h1>
                <p className="font-jakarta font-medium text-sm text-[#61616B]">
                  From company formation to VAT registration.
                </p>
              </div>

              <div className="space-y-1">
                <h1 className="text-xl font-jakarta font-bold text-[#2a2727]">
                  {" "}
                  24/7 Expert{" "}
                  <strong className="font-semibold text-[#26B452]">
                    {" "}
                    Support{" "}
                  </strong>{" "}
                </h1>
                <p className="font-jakarta font-medium text-sm text-[#61616B]">
                  UAE tax professionals always ready to assist.
                </p>
              </div>
              <div className="space-y-1">
                <h1 className="text-xl font-jakarta font-bold text-[#2a2727]">
                  {" "}
                  Smart Accounting{" "}
                  <strong className="font-semibold  text-[#26B452]">
                    {" "}
                    Tools{" "}
                  </strong>{" "}
                </h1>
                <p className="font-jakarta font-medium text-sm text-[#61616B]">
                  AI-powered bookkeeping & financial reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className=" bg-gradient-to-r  from-[#CFE8F8] to-[#B7F3D9] xl:h-[500px] lg:h-[500px]    ">
        <div className="xl:flex lg:flex  justify-between ">
          <div className="flex flex-col justify-center items-center">
            <div className=" xl:space-y-8 lg:space-y-8  space-y-4 xl:px-20 lg:px-20 px-2">
              <h1 className="xl:text-4xl lg:text-4xl text-3xl font-jakarta font-bold  text-center mt-10 xl:mt-0 lg:mt-0">
                How It <strong className="text-[#2775F1]"> Works? </strong>
              </h1>

              <div
                data-aos="fade-up"
                className="space-x-4  border border-[#bdbac2] bg-white  rounded-3xl py-3  px-6 "
              >
                <h1 className="font-inter xl:text-xl lg:text-xl font-semibold  text-slate-700">
                  1. Sign Up & Provide Business Details
                </h1>
                <p className="font-inter">
                  Register your UAE company effortlessly.
                </p>
              </div>

              <div
                data-aos="fade-down"
                className="space-x-4  border border-[#bdbac2]   rounded-3xl p-3 bg-blue-400 py-3 px-4 xl:w-[500px] lg:w-[500px]"
              >
                <h1 className="font-inter xl:text-xl lg:text-xl font-semibold  text-white">
                  2. Automate Tax & Accounting
                </h1>
                <p className="font-inter">
                  We manage VAT Tax, Bookkeeping, Corporate Tax filings.
                </p>
              </div>

              <div className="space-x-4  border border-[#bdbac2]  rounded-3xl py-3  px-3 bg-white ">
                <h1 className="font-inter xl:text-xl lg:text-xl font-semibold  text-slate-700">
                  3. Stay Worry-Free
                </h1>
                <p className="font-inter">
                  Never miss a Tax deadline and avoid penalties.
                </p>
              </div>
            </div>
          </div>
          {/* bg-gradient-to-r from-[#C1EEE6] shadow-2xl */}
          <div className="xl:w-1/2 xl:h-[500px] lg:w-1/2 lg:h-[500px] bg-gradient-to-l from-[#b5dcf7] [#AAF8C6] via-[#ddfde5] to-[#a2fabd] rounded-tl-full flex justify-end items-center xl:pr-8 lg:pr-8 px-4 xl:px-0 lg:px-0">
            <div className="flex flex-col items-center mt-16 xl:px-10 lg:px-10 ">
              <img
                src="/phone-imges.jpg"
                alt="Tax App"
                className=" xl:w-80  lg:w-80  object-cover rounded-tl-xl rounded-tr-xl"
              />
              <button
                onClick={() => (window.location.href = "/contact")}
                className="font-inter xl:w-80 lg:w-80 w-full  font-semibold xl:text-xl lg:text-xl py-3 px-3 bg-[#2775F1] text-white hover:bg-[#40f479] hover:text-black rounded-bl-xl rounded-br-xl animate__animated animate__shakeY animate__infinite"
                style={{ animationDuration: "20s" }}
              >
                Get a Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#f7f8f8] ">
        <div className="xl:flex lg:flex xl:space-x-10 lg:space-x-10 xl:px-20 lg:px-20 px-4 py-10 xl:py-0 lg:py-0 items-center">
          <div className=" flex flex-col items-center text-center ">
            <h2
              data-aos="fade-up"
              className="font-semibold xl:text-6xl lg:text-6xl text-3xl text-[#2775F1] font-jakarta"
            >
              Have Any Question for Us?
            </h2>
            <div className="xl:text-6xl lg:text-6xl text-3xl text-green-600 ">
              &#8594;
            </div>
            <h3 className="font-semibold xl:text-5xl lg:text-5xl text-3xl font-jakarta text-black">
              Talk to Our Experts
            </h3>
          </div>
          <div className="mt-10 xl:mt-32 lg:mt-32 ">
            <Servicescontactform />
          </div>
        </div>

        <div className="xl:px-20 xl:py-24 lg:px-20 lg:py-24 px-4 py-4">
          <h1
            data-aos="fade-up"
            className="xl:text-5xl lg:text-5xl text-3xl font-jakarta text-center font-semibold"
          >
            Frequently Asked Questions
          </h1>
          <div className="xl:pt-14 lg:pt-14 pt-8">
            {faqData.map((faq, index) => (
              <div
                data-aos="fade-up"
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                className={`border  rounded-3xl overflow-hidden mb-8 bg-[white]   transition-all duration-1000 ease-in-out ${
                  openItems.includes(index)
                    ? "border-[#37cb61]"
                    : "border-blue-500"
                }`}
              >
                <button
                  onClick={() => toggleItem(index)}
                  className={`w-full  flex justify-between  xl:px-10 lg:px-10 items-center   p-4 text-left ${
                    openItems.includes(index) ? "bg-white text-blue-500" : " "
                  }`}
                >
                  <span className="font-medium font-jakarta   xl:text-xl lg:text-xl text-lg">
                    {faq.title}
                  </span>
                  <span
                    className={`transform transition-transform xl:px-10  lg:px-10  duration-500 text-xl font-bold  ${
                      openItems.includes(index)
                        ? "rotate-180 text-green-500"
                        : " "
                    }`}
                  >
                    ⮟
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all xl:px-10 lg:px-10 duration-[1200ms] ease-in-out ${
                    openItems.includes(index) ? "max-h-[1000px] p-4" : "max-h-0"
                  } bg-gradient-to-l from-[#b5dcf7] via-[#ddfde5] to-[#a2fabd] text-gray-700`}
                >
                  {openItems.includes(index) && faq.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="xl:px-20 lg:px-20 px-4 xl:mb-20 lg:mb-20 ">
        <div className="xl:flex  xl:space-x-16 items-center xl:h-[420px] lg:h-96 rounded-3xl   xl:bg-gradient-to-br lg:bg-gradient-to-br bg-gradient-to-br via-[#2d6bcf]  from-[#4e8ef5] to-[#a8c3ef] px-4 py-4 xl:px-14 lg:py-0 ">
          <div className="xl:space-y-6 lg:space-y-6 space-y-2 mt-4 xl:mt-0 lg:mt-0">
            <h1
              data-aos="fade-up"
              className="xl:text-5xl lg:text-5xl text-2xl font-bold font-jakarta"
            >
              Book Your <br></br>
              <strong className="text-white font-bold">
                {" "}
                Consultation{" "}
              </strong>{" "}
              Today
            </h1>
            <p
              data-aos="fade-down"
              className="xl:text-[20px] lg:text-[20px]  text-white font-semibold font-inter "
            >
              Get expert support on VAT, corporate tax, business setup and
              financial compliance.
            </p>
            <button
              onClick={() => (window.location.href = "/contact")}
              className="font-inter border border-white xl:w-72 uppercase font-semibold xl:text-xl lg:text-xl  py-3 px-3 bg-[#3dcd6a] text-white  hover:bg-white hover:text-black mt-7  rounded-3xl "
            >
              talk to an expert
            </button>
          </div>

          <img
            data-aos="fade-up"
            src="/Book-Your-tax-Consultation.jpg"
            alt="business Consultation"
            className=" xl:h-[300px] lg:h-[300px] mt-12 "
          />
        </div>
      </div>
    </>
  );
}

export default Home;
