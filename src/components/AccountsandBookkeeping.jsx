import React from "react";

function AccountsandBookkeeping() {
  return (
    <>
      <div className=" xl:flex lg:flex  bg-gradient-to-l from-[#b5dcf7] via-[#ddfde5] to-[#a2fabd] xl:h-[500px] lg:h-[500px] justify-center items-center  xl:space-x-16 lg:space-x-16  xl:px-20 lg:px-20 px-4 space-y-8 xl:space-y-0 lg:space-y-0 ">
        <div className="flex flex-col">
          <h1
            className="text-2xl  lg:text-4xl xl:text-4xl font-bold font-jakarta mt-20 xl:mt-0 lg:mt-0"
            data-aos="fade-down"
          >
            Accounts and Bookkeeping
          </h1>
          <h2
            className="text-base xl:text-xl lg:text-2xl font-inter font-bold text-[#535554] mt-2 sm:mt-4"
            data-aos="fade-up"
          >
            Get in Touch with QuickTax
          </h2>

          <button
            onClick={() => (window.location.href = "/contact")}
            className="font-inter w-56 uppercase font-semibold text-base py-3 px-3 bg-[#2775F1] text-white hover:bg-[#3dcd6a] mt-7 rounded-3xl"
          >
            Talk to an Expert
          </button>
        </div>
        <div className="xl:relative lg:relative">
          <img
            src="/diverse-business-professionals-collaborating-on-financial.jpg"
            className="xl:h-[400px] xl:w-[550px] xl:mt-72 rounded-3xl xl:relative lg:relative"
          />
          <div className="bg-white shadow-2xl  xl:w-96 lg:w-96 rounded-3xl px-10 py-8 xl:absolute lg:absolute xl:top-2/3 xl:left-0 xl:right-20 lg:top-2/3 lg:left-0 lg:right-20 transform xl:-translate-x-72 xl:-translate-y-1/2 z-10 xl:mt-24   lg:-translate-x-72 lg:-translate-y-1/2 lg:mt-24 mt-10">
            {/* <p className='text-xl font-semibold font-jakarta'>Accounts & Bookkeeping Services</p> */}
            <ui className="font-inter text-lg font-semibold text-[#2676FF]">
              <li>Accurate Financial Records</li>
              <li className="text-[#27aa51]">Timely Tax Filing</li>
              <li>Expense Tracking Solutions</li>
              <li className="text-[#27aa51]">Profitability Analysis</li>
            </ui>
          </div>
        </div>
      </div>

      <div className=" bg-gradient-to-tr from-[#FFFFFF] via-[#AAFBC3] to-[#B8DFF5]   ">
        <div className="xl:flex lg:flex  justify-between xl:px-24 lg:px-24 px-6 xl:mb-24 lg:mb-24 mb-10 xl:pt-52 lg:pt-52 pt-10">
          <div className="xl:w-1/2 lg:w-1/2 xl:mt-10 lg:mt-10 text-black space-y-6">
            <h1
              data-aos="flip-up"
              className="xl:text-4xl lg:text-4xl text-xl font-bold font-jakarta"
            >
              What Are Bookkeeping Services?
            </h1>
            <p data-aos="fade-up" className="mt-2 font-inter text-base">
              Bookkeeping is essential for a business’s financial health,
              involving accurate recording of sales, purchases, receipts and
              payments. Our expert bookkeeping services in Dubai ensure your
              records are well-maintained and comply with local regulations.
            </p>
            <p data-aos="fade-down" className="mt-2 font-inter ">
              With our services, you can rest easy knowing that your financial
              data is current, well-organized and prepared for audits, tax
              filings and future planning.
            </p>
          </div>
          <div className="">
            <img
              src="/Bookkeeping-Services.jpg"
              alt="VAT Concept"
              className="xl:w-[450px] lg:w-[450px] xl:h-80 lg:h-80 rounded-3xl mt-6 xl:mt-0 lg:mt-0"
            />
          </div>
        </div>

        <div className="xl:flex lg:flex justify-between xl:px-24 lg:px-24 px-6 xl:mb-24 lg:mb-24 mb-10">
          <div className="">
            <img
              src="/Accounting-Services.jpg"
              alt="Accounting Services"
              className="xl:w-[450px] lg:w-[450px] xl:h-80 lg:h-80 rounded-3xl mt-6 xl:mt-0 lg:mt-0"
            />
          </div>
          <div className="xl:w-1/2 lg:w-1/2 xl:mt-10 lg:mt-10 mt-10 text-black space-y-6">
            <h1
              data-aos="flip-up"
              className="xl:text-4xl lg:text-4xl text-xl font-bold font-jakarta"
            >
              What Are Accounting Services?
            </h1>
            <p data-aos="fade-up" className="mt-2 font-inter text-base">
              Accounting services are essential for maintaining your business’s
              financial stability. They include bookkeeping, financial
              reporting, budgeting, forecasting and tax compliance. These
              services help you make informed decisions aligned with your
              business goals.
            </p>
            <p data-aos="fade-down" className="mt-2 font-inter">
              Our expert accounting services ensure accurate management,
              regulatory compliance and strategic insights to drive your
              business forward.
            </p>
          </div>
        </div>

        <div className="flex flex-col text-center">
          <h1 className="xl:text-4xl lg:text-4xl text-2xl font-semibold font-jakarta">
            Key Benefits of Using QuickTax{" "}
          </h1>
          <p className="text-xl font-inter xl:px-32 lg:px-32 px-4 mt-4 text-[#4A4949]">
            {" "}
            At QuickTax, we believe in empowering businesses to stay financially
            healthy and compliant, helping them thrive in a fast-paced world.{" "}
          </p>
        </div>

        <div className="xl:flex justify-between xl:space-x-6 lg:space-x-6 space-y-6 xl:px-16 lg:px-16 px-2 xl:py-16 lg:py-16 py-10">
          <div className="flex flex-col  justify-center xl:w-1/3 lg:w-1/3 bg-[#DCFDE4] shadow-[#575a57]  shadow-md  p-6 rounded-3xl">
            <h2 className="text-xl font-semibold font-jakarta mb-2">
              Efficient Financial Management
            </h2>
            <p className=" ">
              Manage your finances easily with expert accounting services,
              ensuring accurate records and on-time deadlines.
            </p>
          </div>

          <div className="flex flex-col  justify-center xl:w-1/3 lg:w-1/3 bg-[#B8DEF6]  p-6 rounded-3xl shadow-md">
            <h2 className="text-xl font-semibold font-jakarta mb-2">
              Transparent and Compliant
            </h2>
            <p className=" ">
              Enjoy clear services with no hidden fees, full compliance and
              secure financial data protection.
            </p>
          </div>

          <div className="flex flex-col  justify-center xl:w-1/3 lg:w-1/3 bg-[#DCFDE4] shadow-[#575a57]  shadow-md p-6 rounded-3xl ">
            <h2 className="text-xl font-semibold font-jakarta mb-2">
              Personalized Financial Insights
            </h2>
            <p className=" font-inter text-[#4a4848] ">
              Get customized insights and reports to optimize spending and drive
              long-term business success.
            </p>
          </div>
        </div>
      </div>

      <div className="xl:px-20 lg:px-20 px-4 xl:mb-20 lg:mb-20 bg-gradient-to-tr from-[white] via-[white] to-[#AEFCC6] ">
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

export default AccountsandBookkeeping;
