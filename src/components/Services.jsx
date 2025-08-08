import React, { useState } from "react";
import { Transition } from "@headlessui/react";

const section1 = [
  {
    title: "What is Value Added Tax (VAT)?",
    content: (
      <p>
        Value Added Tax (VAT) is a consumption tax levied on the value added to
        goods and services at each stage of production or distribution. In the
        UAE, VAT was introduced on January 1, 2018, at a standard rate of 5%. It
        applies to most goods and services, with certain exemptions and
        zero-rated supplies.
      </p>
    ),
  },
  {
    title: "Which businesses are required to register for VAT in the UAE?",
    content: (
      <p>
        Businesses in the UAE must register for VAT if their taxable supplies
        and imports exceed the mandatory registration threshold of AED 375,000
        over the past 12 months or if they anticipate exceeding this threshold
        in the next 30 days. Voluntary registration is also available for
        businesses with supplies and imports exceeding AED 187,500.
      </p>
    ),
  },
  {
    title: "What are the ongoing VAT compliance requirements?",
    content: (
      <p>
        VAT-registered businesses are required to file VAT returns regularly,
        typically on a quarterly basis. These returns must include details of
        VAT collected on sales, VAT paid on purchases and the net VAT liability
        or refund due. Businesses must also maintain proper records of all
        transactions to support their VAT filings.
      </p>
    ),
  },
  {
    title: "What are the penalties for non-compliance with VAT regulations?",
    content: (
      <p>
        Non-compliance with VAT regulations can result in significant penalties,
        including fines for late registration, late filing, late payment and
        inaccurate VAT returns. Penalties can range from AED 10,000 to AED
        50,000 or more, depending on the severity of the non-compliance.
      </p>
    ),
  },
  {
    title: "How can Quick Tax help with VAT compliance?",
    content: (
      <p>
        Quick Tax offers comprehensive VAT services, including registration,
        compliance, advisory, audit support and training. Our experts ensure
        that your business meets all VAT requirements, helping you avoid
        penalties and optimize your tax position.
      </p>
    ),
  },
];

const section2 = [
  {
    title: "What is Corporate Tax?",
    content: (
      <p>
        Corporate tax is a direct tax levied on the net income or profit of
        corporations and other entities from their business activities. In the
        UAE, corporate tax is set to be introduced at a federal level, marking a
        significant change in the country’s tax landscape. The tax will apply to
        all business profits exceeding a certain threshold, with various rates
        depending on the size and nature of the business.
      </p>
    ),
  },
  {
    title: "Which businesses are required to pay Corporate Tax in the UAE?",
    content: (
      <p>
        Corporate tax in the UAE applies to businesses that meet specific income
        thresholds, as outlined by the Federal Tax Authority. This includes
        companies operating in both the mainland and free zones, although
        certain exemptions and reduced rates may apply to free zone entities.
      </p>
    ),
  },
  {
    title: "What are the ongoing Corporate Tax compliance requirements?",
    content: (
      <p>
        Corporate tax-registered businesses must file annual tax returns,
        calculate their taxable income and pay any tax liabilities within the
        deadlines set by the FTA. Additionally, businesses must maintain
        accurate financial records to support their tax filings and be prepared
        for potential audits.
      </p>
    ),
  },
  {
    title:
      "What are the penalties for non-compliance with Corporate Tax regulations?",
    content: (
      <p>
        Non-compliance with corporate tax regulations can result in significant
        penalties, including fines for late registration, late filing, late
        payment and inaccuracies in tax returns. Penalties can vary based on
        the severity of the non-compliance and the nature of the business.
      </p>
    ),
  },
  {
    title: "How can Quick Tax help with Corporate Tax compliance?",
    content: (
      <p>
        Quick Tax offers comprehensive corporate tax services, including
        registration, compliance, advisory, audit support and training. Our
        experts ensure that your business meets all corporate tax requirements,
        helping you avoid penalties and optimize your tax position.
      </p>
    ),
  },
];

const FAQSection = ({ title, sections }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="xl:px-14 lg:px-14  xl:p-6 lg:p-6 mb-10">
      <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
        {title}
      </h2>
      {sections.map((item, index) => (
        <div key={index} className="mb-4">
          <div
            className={`flex justify-between border border-[#dedadc] items-center cursor-pointer xl:p-4 lg:p-4 p-2 rounded-2xl transition-all  hover:bg-green-200 ${
              openIndex === index ? "bg-blue-100" : "bg-gray-50"
            }`}
            onClick={() => toggle(index)}
          >
            <h3
              className={`text-lg font-jakarta font-semibold hover:text-black ${
                openIndex === index ? "text-blue-500" : "text-black"
              }`}
            >
              {item.title}
            </h3>
            <span className="text-3xl text-black">
              {openIndex === index ? "-" : "+"}
            </span>
          </div>
          <Transition
            show={openIndex === index}
            enter="transition-opacity duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="p-4 bg-white border rounded-md mt-2">
              <span className="text-gray-800 font-inter text-base">
                {item.content}
              </span>
            </div>
          </Transition>
        </div>
      ))}
    </div>
  );
};

const Services = () => {
  const [activeFaq, setActiveFaq] = useState("vat");
  return (
    <>
      <div className="xl:flex lg:flex justify-between xl:px-24 lg:px-24 px-4 xl:py-40 lg:py-40 py-8 mt-96 pt-20 xl:mt-10 lg:mt-10">
        <div className="relative ">
          <div className="w-96 h-96 absolute inset-0 bg-gradient-to-br  hidden xl:block lg:block from-[#fcecdc]  to-[#faf0e5] rounded-2xl"></div>

          <div className="relative xl:w-96 xl:h-96 lg:w-96 lg:h-96  w-[350px]">
            <img
              src="/Group1662.png"
              className="xl:h-96 xl:w-96 h-96 w-96 hidden xl:block lg:block object-cover absolute top-10 xl:right-10 z-10"
            />

            <img
              src="/Rectangle178.jpg"
              className="xl:w-96 xl:h-96 lg:w-96 lg:h-96  w-[350px]  object-cover absolute z-20 xl:left-10  lg:left-10 bottom-10 rounded-2xl"
            />
          </div>
        </div>

        <div>
          {" "}
          <h1 data-aos="fade-down" className="xl:text-4xl lg:text-4xl text-2xl font-bold font-jakarta ">
            Our Quick Tax Services
          </h1>
          <ui className="list-disc font-inter text-lg space-y-2 text-[#6d6b6c]">
            <li className="pt-6"> VAT Registration & Filing</li>
            <li> VAT Returns & Refunds</li>
            <li> Automated Bookkeeping</li>
            <li> New Company Formation in UAE (Mainland & Free Zones)</li>
            <li> PRO & Government Services</li>
            <li> Personal Tax Advisory for Individuals</li>
          </ui>
          <button onClick={() => (window.location.href="/contact")} className="font-inter w-80 uppercase font-semibold text-xl py-3 px-3 bg-[#2775F1] text-white  hover:bg-[#3dcd6a] mt-7  rounded-md">
            talk to an expert
          </button>
        </div>
      </div>

      <div className="xl:flex lg:flex  justify-between xl:px-24 lg:px-24 px-6 xl:mb-24 lg:mb-24 mb-10">
        <div className="xl:w-1/2 lg:w-1/2 xl:mt-10 lg:mt-10 text-black space-y-6">
          <h1 data-aos="flip-up" className="xl:text-4xl lg:text-4xl text-xl font-bold font-jakarta">
            What is Value Added Tax (VAT)?
          </h1>
          <p data-aos="fade-up" className="mt-2 font-inter text-base">
            VAT is a 5% tax on most goods and services in the UAE, introduced on
            January 1, 2018. It applies at each stage of production and
            distribution, with some exemptions and zero-rated items.
          </p>
          <p data-aos="fade-down" className="mt-2 font-inter ">
            Our VAT services help you stay compliant, simplify the process and
            ensure your business meets all legal obligations with ease.
          </p>
        </div>
        <div className="">
          <img
            src="/VAT_1.webp"
            alt="VAT Concept"
            className="xl:w-[450px] lg:w-[450px] xl:h-80 lg:h-80 rounded-3xl mt-6 xl:mt-0 lg:mt-0"
          />
        </div>
      </div>

      <div className="xl:px-20 xl:flex  xl:space-x-20 lg:px-20 lg:flex lg:space-x-20 px-4 mb-14">
        <div className="xl:w-1/2 lg:w-1/2 space-y-4">
          <h1  data-aos="fade-up" className="text-3xl font-semibold font-jakarta text-[#091323]">
            VAT & <strong className="text-[#3dcd6a]"> Tax </strong> Compliance
          </h1>
          <h2  data-aos="fade-down" className="text-lg font-inter font-semibold text-[#2775F1]">
            Simplify Your Tax Journey in the UAE
          </h2>
          <p  data-aos="fade-up" className="font-inter text-stone-600">
            Simplify your tax responsibilities with our expert support. We help
            UAE businesses and individuals stay fully compliant with changing
            tax laws, ensuring peace of mind and smooth operations.
          </p>
          <p className="font-inter text-stone-700">
            From VAT registration and returns to corporate tax filings, our team
            manages everything on your behalf-accurately and on time. Focus on
            running your business while we take care of the compliance and
            paperwork.
          </p>
        </div>
        <div className=" space-y-10 mt-10 xl:mt-0 lg:mt-0">
          <div  data-aos="fade-up" className="flex justify-center items-center space-x-4 border border-[#bdbac2]  rounded-3xl p-3">
            <img src="/vat-tax.png" className="h-14" />
            <h1 className="font-inter text-slate-700">
              ✅ Hassle-Free VAT Registration & Returns
            </h1>
          </div>

          <div  data-aos="fade-down" className="xl:ml-20 lg:ml-20">
            <div className="flex justify-center items-center space-x-4 border border-[#bdbac2]  rounded-3xl px-6 p-3 bg-green-100">
              <img src="/documentation.png" className="h-12" />
              <h1 className="font-inter text-slate-700">
                ✅ Corporate Tax Filing Made Easy
              </h1>
            </div>
          </div>

          <div className="flex  items-center space-x-4 border border-[#bdbac2]  rounded-3xl p-3">
            <img src="/Compliance.png" className="w-12" />
            <h1 className="font-inter text-slate-700">
              ✅ 100% Compliance, Zero Penalties{" "}
            </h1>
          </div>
        </div>
      </div>

      <div className=" w-full xl:flex lg:flex  xl:mb-24 lg:mb-24 mb-6 xl:px-20 lg:px-20 px-4 xl:space-x-14 lg:space-x-14">
        <div className="">
          <img
            src="/corporate_tax_1.webp"
            alt="VAT Concept"
            className=" h-80 w-[700px] rounded-3xl"
          />
        </div>

        <div  className=" mt-10 text-black  space-y-6">
          <h1 data-aos="flip-up"  className="xl:text-4xl lg:text-4xl text-2xl font-bold font-jakarta">
            What is Corporate Tax?
          </h1>
          <p  data-aos="fade-up" className="mt-2 font-inter text-base">
            Corporate tax is a tax on business profits, introduced in the UAE to
            align with global standards. It applies to companies earning above a
            set income threshold.
          </p>
          <p  data-aos="fade-down"  className="mt-2 font-inter ">
            Staying compliant avoids costly penalties. We handle everything from
            registration to filing so you can stay focused on growing your
            business.
          </p>
        </div>
      </div>

      <div className="xl:px-20 lg:px-20 px-4 flex xl:flex-row lg:flex-row flex-col-reverse    xl:space-x-14 lg:space-x-14 space-y-4 xl:space-y-0 lg:space-y-0 justify-between xl:mb-20 lg:mb-20 mb-10">
        <div className=" space-y-10 mt-10 xl:mt-0 lg:mt-0 ">
          <div  data-aos="fade-down" className="flex justify-center items-center space-x-4 border border-[#bdbac2]  rounded-3xl p-3">
            <img src="/corporate-tax.png" className="h-14" />
            <h1 className="font-inter text-slate-700">
              ✅ Avoid penalties with timely and accurate tax submissions
            </h1>
          </div>

          <div data-aos="fade-up" className="flex justify-center items-center space-x-4 border border-[#bdbac2]  rounded-3xl px-6 p-3 bg-green-100">
            <img src="/FTA.png" className="h-12" />
            <h1 className="font-inter text-slate-700">
              ✅ Ensure smooth operations within FTA legal framework
            </h1>
          </div>

          <div className="flex  items-center space-x-4 border border-[#bdbac2]  rounded-3xl p-3">
            <img src="/Compliance.png" className="w-12" />
            <h1 className="font-inter text-slate-700">
              ✅ Get expert support for registration, filing and compliance{" "}
            </h1>
          </div>
        </div>

        <div className="xl:w-1/2 lg:w-1/2 xl:space-y-4 lg:space-y-4 space-y-2 ">
          <h1 data-aos="flip-up" className="xl:text-3xl lg:text-3xl text-2xl font-semibold font-jakarta text-[#091323]">
            Why is Corporate Tax{" "}
            <strong className="text-[#3dcd6a]"> Compliance </strong> Important?
          </h1>
          <h2 className="text-lg font-inter font-semibold text-[#2775F1]">
            Simplify Your Tax Journey
          </h2>
          <p data-aos="flip-up" className="font-inter text-stone-600">
            Corporate tax compliance is essential for UAE businesses to avoid
            penalties for late registration, incorrect filings or missed
            payments. It ensures your operations run smoothly within the Federal
            Tax Authority (FTA) guidelines.
          </p>
          <p className="font-inter text-stone-700">
            We provide full support registration, filing and advisory-so you
            can focus on growth while we manage your corporate tax obligations.
          </p>
        </div>
      </div>

      <h1
        data-aos="fade-down"
        className="xl:text-5xl lg:text-5xl text-3xl font-parkinsans text-center font-semibold xl:py-6"
      >
        {" "}
        FAQ'S
      </h1>
      <div className="p-6">
        <div className="xl:flex lg:flex justify-between xl:px-20 lg:px-20 mb-6 space-y-4 xl:space-y-0 lg:space-y-0">
          <button
            className={`px-4 py-2 rounded-lg font-medium border transition ${
              activeFaq === "vat"
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border-blue-600"
            }`}
            onClick={() => setActiveFaq("vat")}
          >
            Frequently Asked Questions related to Value Added Tax
          </button>
          <button
            className={`px-4 py-2 rounded-lg font-medium border transition ${
              activeFaq === "corporate"
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border-blue-600"
            }`}
            onClick={() => setActiveFaq("corporate")}
          >
            Frequently Asked Questions related to Corporate Tax
          </button>
        </div>
        {activeFaq === "vat" ? (
          <FAQSection sections={section1} />
        ) : (
          <FAQSection sections={section2} />
        )}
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
            <button onClick={()=> (window.location.href="/contact")} className="font-inter border border-white xl:w-72 uppercase font-semibold xl:text-xl lg:text-xl  py-3 px-3 bg-[#3dcd6a] text-white  hover:bg-white hover:text-black mt-7  rounded-3xl ">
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
};

export default Services;
