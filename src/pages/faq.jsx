// import React from 'react';
// import Header from "@/components/Header";
// import Faq from '@/components/Faq';
// import Footer from '@/components/Footer';

// export default function  faq() {
//   return (
//     <>
//     <Header />
//     <Faq/>
//     <Footer/> 
//     </>
//   );
// }


// src/components/FAQPage.jsx
import React, { useState } from "react";
import { Transition } from "@headlessui/react";

const section1 = [
  { title: "What is Value Added Tax (VAT)?", content: <p>Value Added Tax (VAT)...</p> },
  { title: "Which businesses are required to register for VAT in the UAE?", content: <p>Businesses in the UAE must...</p> },
  { title: "What are the ongoing VAT compliance requirements?", content: <p>VAT-registered businesses are required...</p> },
  { title: "What are the penalties for non-compliance with VAT regulations?", content: <p>Non-compliance with VAT...</p> },
  { title: "How can Quick Tax help with VAT compliance?", content: <p>Quick Tax offers comprehensive VAT services...</p> },
];

const section2 = [
  { title: "What is Corporate Tax?", content: <p>Corporate tax is a direct tax...</p> },
  { title: "Which businesses are required to pay Corporate Tax in the UAE?", content: <p>Corporate tax in the UAE applies...</p> },
  { title: "What are the ongoing Corporate Tax compliance requirements?", content: <p>Corporate tax-registered businesses must...</p> },
  { title: "What are the penalties for non-compliance with Corporate Tax regulations?", content: <p>Non-compliance with corporate tax...</p> },
  { title: "How can Quick Tax help with Corporate Tax compliance?", content: <p>Quick Tax offers comprehensive corporate tax services...</p> },
];

const FAQSection = ({ title, sections }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white p-6 rounded-lg  mb-10">
      <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">{title}</h2>
      {sections.map((item, index) => (
        <div key={index} className="mb-4">
          <div
            className={`flex justify-between items-center cursor-pointer p-4 rounded-md transition-all shadow hover:shadow-lg ${openIndex === index ? "bg-blue-100" : "bg-gray-50"}`}
            onClick={() => toggle(index)}
          >
            <h3 className="text-lg font-semibold text-[#2674F9]">{item.title}</h3>
            <span className="text-2xl text-[#2674F9]">{openIndex === index ? "-" : "+"}</span>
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
              <span className="text-gray-800 font-inter text-base">{item.content}</span>
            </div>
          </Transition>
        </div>
      ))}
    </div>
  );
};

const FAQPage = () => {
  const [activeFaq, setActiveFaq] = useState("vat");

  return (
    <div className="p-6">
      <div className="flex justify-center gap-4 mb-6">
        <button
          className={`px-4 py-2 rounded-lg font-medium border transition ${
            activeFaq === "vat" ? "bg-blue-600 text-white" : "bg-white text-blue-600 border-blue-600"
          }`}
          onClick={() => setActiveFaq("vat")}
        >
          Value Added Tax FAQ
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium border transition ${
            activeFaq === "corporate" ? "bg-blue-600 text-white" : "bg-white text-blue-600 border-blue-600"
          }`}
          onClick={() => setActiveFaq("corporate")}
        >
          Corporate Tax FAQ
        </button>
      </div>
      {activeFaq === "vat" ? (
        <FAQSection title="Value Added Tax (VAT)" sections={section1} />
      ) : (
        <FAQSection title="Corporate Tax" sections={section2} />
      )}
    </div>
  );
};

export default FAQPage;
