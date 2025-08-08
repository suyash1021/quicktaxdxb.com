import React, { useState } from "react";
import { Transition } from "@headlessui/react";

const section1 = [
  {
    title: "What is Value Added Tax (VAT)?",
    content: (
      <p>
        Value Added Tax (VAT) is a consumption tax levied on the value added to
        goods and services at each stage of production or distribution. In the
        UAE, VAT was introduced on January 1, 2018, at a standard rate of 5%.
        It applies to most goods and services, with certain exemptions and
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
        VAT collected on sales, VAT paid on purchases and the net VAT
        liability or refund due. Businesses must also maintain proper records
        of all transactions to support their VAT filings.
      </p>
    ),
  },
  {
    title: "What are the penalties for non-compliance with VAT regulations?",
    content: (
      <p>
        Non-compliance with VAT regulations can result in significant
        penalties, including fines for late registration, late filing, late
        payment and inaccurate VAT returns. Penalties can range from AED
        10,000 to AED 50,000 or more, depending on the severity of the
        non-compliance.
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
        UAE, corporate tax is set to be introduced at a federal level, marking
        a significant change in the country’s tax landscape. The tax will apply
        to all business profits exceeding a certain threshold, with various
        rates depending on the size and nature of the business.
      </p>
    ),
  },
  {
    title: "Which businesses are required to pay Corporate Tax in the UAE?",
    content: (
      <p>
        Corporate tax in the UAE applies to businesses that meet specific
        income thresholds, as outlined by the Federal Tax Authority. This
        includes companies operating in both the mainland and free zones,
        although certain exemptions and reduced rates may apply to free zone
        entities.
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
        accurate financial records to support their tax filings and be
        prepared for potential audits.
      </p>
    ),
  },
  {
    title: "What are the penalties for non-compliance with Corporate Tax regulations?",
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
    <div className="bg-white p-6 rounded-lg shadow-md mb-10">
      <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
        {title}
      </h2>
      {sections.map((item, index) => (
        <div key={index} className="mb-4">
          <div
            className={`flex justify-between items-center cursor-pointer p-4 rounded-md transition-all shadow hover:shadow-lg ${
              openIndex === index ? "bg-blue-100" : "bg-gray-50"
            }`}
            onClick={() => toggle(index)}
          >
            <h3 className="text-lg font-semibold text-blue-700">
              {item.title}
            </h3>
            <span className="text-2xl text-blue-700">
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
              <span className="text-gray-800 text-base">{item.content}</span>
            </div>
          </Transition>
        </div>
      ))}
    </div>
  );
};

const VATCorporateTaxFAQ = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <FAQSection title="VAT FAQs" sections={section1} />
      <FAQSection title="Corporate Tax FAQs" sections={section2} />
    </div>
  );
};

export default VATCorporateTaxFAQ;