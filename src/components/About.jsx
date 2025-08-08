import React from "react";
import "animate.css";
import { CheckCircle } from "lucide-react";

const AboutPage = () => {
  return (
    <>
      <div className="xl:flex xl:flex-row   xl:mt-20 mt-20 xl:px-20 xl:space-x-64   px-5 flex flex-col">
        <div className=" flex  xl:space-y-2 space-y-4  flex-col">
          <a className="xl:text-6xl font-bold xl:flex  xl:mt-10 text-4xl text-start">
            {" "}
            <h className="text-green-500"> About&nbsp; </h> Us
          </a>
          <a className="text-[18px] font-inter text-gray-800">
            Quick solutions, zero hassle.
          </a>
        </div>
        <div
          data-aos="fade-up-right"
          className=" xl:flex xl:flex-row flex   mb-10 flex-col relative"
        >
          <img
            src="tax-img.jpg"
            className=" absolute xl:w-96 rounded-3xl  translate-y-1/4 xl:-translate-x-3/4 xl:mt-20 mt-52 right-1/6 justify-between item-center xl:h-72 "
          ></img>

          <img
            src="about-tax.jpg"
            className=" w-full   rounded-3xl mt-10  h-full "
          ></img>
        </div>
      </div>

      <div className="flex flex-col-reverse md:flex-col-reverse  mt-10 xl:flex-row items-center justify-center px-6 xl:px-28 py-10  md:mt-10 bg-white">
        {/* Image Section */}
        <div className="grid grid-cols-1 md:grid-cols-2   gap-4 xl:w-1/2">
          {/* Left Large Image */}
          <div>
            <img
              data-aos="fade-up"
              src="/tax-img.png"
              alt="Team discussion"
              className="xl:w-full xl:h-96 w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Right Side: Two Images + Experience Box */}
          <div data-aos="fade-down" className="flex flex-col gap-6">
            <img
              src="/about-tax-image.png"
              alt="Office meeting"
              className="xl:w-92 xl:h-80 w-full h-80  object-cover rounded-lg"
            />

            <div className="relative bg-blue-600 text-white   border p-4 text-center    rounded-r-full flex items-center">
              <a className="text-5xl"> &#128200;</a>
              {/* <img
                src="tax.png"
                className="w-16   rounded p-1 ml-4  brightness-110 h-16 "
                alt="Tax Icon"
              /> */}
              <div className="text-center  ml-4 flex-col">
                <p className="text-4xl font-bold">25+</p>
                <p className="text-sm font-medium">Years Of Experience</p>
              </div>
            </div>
          </div>
        </div>

        {/* Text Section */}
        <div className="text-left xl:w-1/2 xl:px-10 md:text-left  xl:mb-8 mt-28 xl:mt-10 md:mb-0">
          <h2
            data-aos="fade-down"
            className="mb-6 xl:mb-2 xl:text-5xl text-3xl font-bold text-black"
          >
            Who We Are?
          </h2>

          <p
            data-aos="fade-up"
            className="mb-6 xl:mb-2 text-[18px] font-inter text-black"
          >
            We are your{" "}
            <a className="font-bold">trusted UAE tax and compliance partner,</a>
            ensuring businesses and individuals remain penalty-free and
            financially optimized.
          </p>
          <p
            data-aos="fade-up"
            className="mb-6 xl:mb-2 text-[18px] font-inter text-black"
          >
            With in-depth expertise in UAE taxation and business laws,{" "}
            <a className="font-bold">
              we simplify VAT, accounting and corporate compliance for local
              and international entrepreneurs alike.
            </a>
          </p>
          <p className="mb-6 xl:mb-4 text-[18px] text-black">
            Our goal is to
            <a className="font-bold">
              {" "}
              empower businesses with hassle-free compliance solutions,
            </a>{" "}
            enabling them to focus on growth and success.
          </p>
          <a href="contact">
            <button className="px-6 py-3 md:mb-10 mb-10 font-medium text-white transition border border-black bg-blue-600 rounded hover:text-blue-600 hover:bg-white">
              Contact Us
            </button>
          </a>
        </div>
      </div>

      <div className="2xl:px-32 px-6  xl:px-20">
        <div
          data-aos="fade-up"
          className="flex flex-col xl:flex-row xl:flex xl:pb-20  xl:px-10 px-2     "
        >
          <div className="xl:w-1/2  ">
            <h1 className="xl:text-5xl font-bold py-4 text-3xl">
              Our Mission:
            </h1>
            <p className="xl:text-xl w-2/2 text-xl">
              Empowering UAE businesses and individuals with seamless,
              automated and penalty-free tax compliance solutions.
            </p>
            <div className="mt-6 text-xl">
              <div className="space-y-6 mt-6">
                <div data-aos="fade-up" className="flex space-x-2">
                  <span className="bg-blue-500 text-white p-1 rounded-full">
                    <CheckCircle size={18} />
                  </span>
                  <p className="font-semibold font-inter">
                    {" "}
                    Seamless Tax Compliance
                  </p>
                </div>
                <div data-aos="fade-up" className="flex space-x-2">
                  <span className="bg-blue-500 text-white p-1 rounded-full">
                    <CheckCircle size={18} />
                  </span>
                  <p className="font-semibold font-inter">
                    {" "}
                    Automation & Innovation
                  </p>
                </div>
                <div data-aos="fade-up" className="flex space-x-2">
                  <span className="bg-blue-500 text-white p-1 rounded-full">
                    <CheckCircle size={18} />
                  </span>
                  <p className="font-semibold font-inter">
                    {" "}
                    Penalty-Free Assurance
                  </p>
                </div>
                <div data-aos="fade-up" className="flex space-x-2">
                  <span className="bg-blue-500 text-white p-1 rounded-full">
                    <CheckCircle size={18} />
                  </span>
                  <p className="font-semibold font-inter"> Expert Guidance</p>
                </div>
              </div>
            </div>
          </div>

          <img
            className="xl:w-1/2 w-full mt-6 rounded-2xl "
            src="vision.jpg"
          ></img>
        </div>
        <div
          data-aos="fade-up"
          className="flex flex-col xl:flex-row xl:flex xl:space-x-8  xl:px-10  px-2 mb-10  xl:mb-10   "
        >
          <img
            className="xl:w-1/2 w-full h-60  mt-10 xl:h-full rounded-2xl "
            src="mission.jpg"
          ></img>
          <div className="xl:w-1/2 py-6 ">
            <h1 className="xl:text-5xl font-bold py-4 text-3xl ">
              Our Vision:
            </h1>
            <a className="xl:text-xl text-xl">
              To be the #1 tax and compliance solution provider for all
              UAE-based businesses and individuals.
            </a>

            <div className="mt-6 text-xl">
              <div className="space-y-6 mt-6">
                <div data-aos="fade-up" className="flex space-x-2">
                  <span className="bg-blue-500 text-white p-1 rounded-full">
                    <CheckCircle size={18} />
                  </span>
                  <p className="font-semibold font-inter"> Quick Tax Filing</p>
                </div>
                <div data-aos="fade-up" className="flex space-x-2">
                  <span className="bg-blue-500 text-white p-1 rounded-full">
                    <CheckCircle size={18} />
                  </span>
                  <p className="font-semibold font-inter">
                    {" "}
                    Smart Digital Tools
                  </p>
                </div>
                <div data-aos="fade-up" className="flex space-x-2">
                  <span className="bg-blue-500 text-white p-1 rounded-full">
                    <CheckCircle size={18} />
                  </span>
                  <p className="font-semibold font-inter">
                    {" "}
                    24/7 Customer Support
                  </p>
                </div>
                <div data-aos="fade-up" className="flex space-x-2">
                  <span className="bg-blue-500 text-white p-1 rounded-full">
                    <CheckCircle size={18} />
                  </span>
                  <p className="font-semibold font-inter"> Expert Guidance</p>
                </div>
              </div>
            </div>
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
            className=" h-[300px] mt-12 "
          />
        </div>
      </div>
      {/* <div className="xl:px-20 px-4 xl:py-10">
        <div className="flex   bg-blue-200    flex-col xl:flex-row   rounded-2xl w-full ">
          <div
            data-aos="fade-down"
            className="font-bold xl:ml-10 px-10 w-full xl:text-start  text-center xl:mt-20 mt-10 text-3xl xl:text-5xl xl:w-1/2 "
          >
            Book your <a className="text-green-500"> consultation </a> today!
            <div
              data-aos="fade-up"
              className="text-[20px] font-normal pt-2 text-black"
            >
              Join thousands growing their business with Qwik’s expert
              consultation.
            </div>
            <button
              data-aos="fade-up"
              href=""
              className="py-3 text-xl  xl:mt-8 mt-4 hover:bg-blue-500 hover:text-white hover:border-white font-medium bg-white border rounded-full border-black px-10"
            >
              Get In Touch
            </button>
          </div>
          <div>
            <img
              src="image.png"
              data-aos="fade-up"
              className="h-72 w-72 xl:h-96 xl:w-full xl:mt-10 xl:ml-10 ml-5 items-center "
            ></img>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default AboutPage;
