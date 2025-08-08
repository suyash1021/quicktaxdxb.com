import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const settings = {
  dots: false,
  infinite: true,
  speed: 1000,
  slidesToShow: 3,
  slidesToScroll: 1,
  vertical: true,
  verticalSwiping: true,
  autoplay: true,
  autoplaySpeed: 2000,
  arrows: false,
  responsive: [
    {
      breakpoint: 1536,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 1280,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
      },
    },
  ],
};

const slides = [
  {
    icon: "/planning.png",
    text: "✅ Strategic Tax Planning & Consultation",
  },
  {
    icon: "/risk-management.png",
    text: "✅ Risk Management & Financial Audits",
  },
  {
    icon: "/Compliance.png",
    text: "✅ Personal Tax Advisory for Founders & Professionals",
  },
  {
    icon: "/expert.png",
    text: "✅ Expert Guidance on Financial Compliance",
  },
  {
    icon: "/filing.png",
    text: "✅ Forecasting & Financial Planning Support",
  },
];

export default function FinancialComplianceSlider() {
  return (
    <>
      <div className="xl:flex xl:justify-between lg:flex lg:justify-between xl:px-20 lg:px-20 px-3 xl:mt-20 lg:mt-20 xl:py-20 lg:py-20  mt-20  flex-wrap gap-y-10">
        <div>
          <h1 className="xl:text-4xl lg:text-4xl text-3xl font-bold font-jakarta">
            Financial{" "}
            <strong className="text-[#3dcd6a] font-semibold"> Advisory </strong>{" "}
            & Compliance
          </h1>
          <p className="mt-4 font-inter text-lg max-w-xl">
            Make smarter decisions with tailored tax planning, audits and
            financial risk insights. Our experts ensure you stay compliant while
            optimizing your financial health.
          </p>
          <ul className="list-none font-inter text-lg space-y-2 pt-6">
            <li data-aos="fade-down">✅ Tax Consultation & Planning</li>
            <li data-aos="flip-up">✅ Audit & Financial Risk Management</li>
            <li data-aos="fade-down">✅ Personal Tax Advisory for Individuals</li>
          </ul>
          <button onClick={() => (window.location.href="/contact")} className="font-inter w-80 uppercase font-semibold text-xl py-3 px-3 bg-[#2775F1] text-white hover:bg-[#3dcd6a] mt-7 rounded-md">
            Talk to an Expert
          </button>
        </div>

        <div className="relative mt-10 xl:mt-0 lg:mt-0 mr-10 ">
          <div className="xl:w-96 xl:h-96 lg:w-96 lg:h-96  absolute inset-0 hidden xl:block lg:block bg-gradient-to-br from-[#fcecdc] to-[#faf0e5] rounded-2xl"></div>
          <div className="xl:w-96 xl:h-96 lg:w-96 lg:h-96 w-72 h-72">
            <img
              src="/Group1662.png"
              className="xl:h-96 xl:w-96 lg:h-96 lg:w-96 hidden xl:block lg:block object-cover absolute top-10 right-10 z-10"
              alt="Financial Advisory Illustration"
            />
            <img
              src="/Financial-Advisory.jpg"
              className="xl:h-96 lg:w-96  object-cover  absolute  z-20 xl:left-10 lg:left-10 bottom-10 rounded-2xl"
              alt="Consultation Visual"
            />
          </div>
        </div>
      </div>

      <div className="xl:px-20 lg:px-20 xl:flex lg:flex xl:space-x-10 lg:space-x-10 items-center xl:mb-16 lg:mb-16 px-3 ">
        <div className="xl:w-1/2 lg:w-1/2 space-y-4 ">
          <h1 data-aos="fade-down"  className="xl:text-6xl lg:text-6xl text-3xl font-bold font-jakarta text-[#091323]">
            <strong  className="xl:text-5xl lg:text-5xl text-2xl">
              {" "}
              Smarter{" "}
            </strong>{" "}
            <strong  className="text-[#3dcd6a]">Financial Planning</strong>{" "}
            <strong className="xl:text-5xl lg:text-5xl text-2xl"> and </strong>{" "}
            Compliance
          </h1>
          <h2  data-aos="fade-down" className="text-xl font-inter font-semibold text-[#2775F1]">
            Good finance is about smart decisions, not just numbers
          </h2>
          <p  data-aos="fade-up"  className="font-inter text-stone-600">
            Our advisory and compliance services help you stay on top of taxes,
            audits and financial planning - so your business stays protected and
            on track.
          </p>
          <p className="font-inter text-stone-700">
            With expert guidance, you'll stay compliant, avoid risks and make
            confident decisions for long-term growth.
          </p>
        </div>
        <div className="sticky  lg:w-[530px]   xl:w-[530px] mt-8 ">
          <Slider {...settings}>
            {slides.map((slide, index) => (
              <div className="h-32">
                <div key={index} className="px-">
                  <div className="flex   items-center xl:space-x-4 lg:space-x-4 border border-[#bdbac2] rounded-3xl p-3 ">
                    <img src={slide.icon} className="h-12" alt="icon" />
                    <h1 className="font-inter text-slate-700 ">{slide.text}</h1>
                  </div>{" "}
                </div>
              </div>
            ))}
          </Slider>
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
            <button onClick={()=>(window.location.href="/contact")} className="font-inter border border-white xl:w-72 uppercase font-semibold xl:text-xl lg:text-xl  py-3 px-3 bg-[#3dcd6a] text-white  hover:bg-white hover:text-black mt-7  rounded-3xl ">
              talk to an expert
            </button>
          </div>

          <img
            data-aos="fade-up"
            src="/Book-Your-tax-Consultation.jpg"
            alt="business Consultation"
            className="  xl:h-[300px] lg:h-[300px] mt-12 "
          />
        </div>
      </div>
    </>
  );
}
