// components/WhatsAppButton.js

import { useState } from 'react';

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const contacts = [
    {
      // name: 'Omkar Gagare',
      image: '/omkar.jpg', // Update with the actual path
      whatsappLink: 'https://api.whatsapp.com/send/?phone=%2B971 54 573 4453&text=https://osginternational.net/about%2F%0A%0A++++++++Hi+there%21++++++++%0A++++&type=phone_number&app_absent=0'
    },
    // {
    //   name: 'Darshan',
    //   image: '/darshan-kadam.jpg', // Update with the actual path
    //   whatsappLink: 'https://api.whatsapp.com/send/?phone=%2B917219217899&text=https%3A%2F%2Fpositivezones.com%2Fabout-us%2F%0A%0A++++++++Hi+there%21++++++++%0A++++&type=phone_number&app_absent=0'
    // },
    // {
    //   name: 'Amaan Quadri',
    //   image: '/whatsapp-positive-zone.png', // Update with the actual path
    //   whatsappLink: 'https://api.whatsapp.com/send/?phone=918459852607&text=https%3A%2F%2Fpositivezones.com%2Fabout-us%2F%0A%0A++++++++Hi+there%21++++++++%0A++++&type=phone_number&app_absent=0'
    // }
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen && (
        <div className="bg-white shadow-lg rounded-lg p-4 mb-2 w-80 absolute bottom-16 right-0">
          <div className="flex justify-between items-center border-b pb-2 mb-2 ">
            <div className="flex items-center align-middle">
              <img src="/logo.png" href='/' alt="UAE TAX" className="w-44 h-16 align-center mt-2 mb-2 " /> {/* Update with the actual path */}
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500" >
              &times;
            </button>
          </div>
          {contacts.map((contact, index) => (
            <div key={index} className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
                 onClick={() => window.open(contact.whatsappLink, '_blank')}>
              <img src={contact.image} alt={contact.name} className="w-10 h-10 rounded-full mr-3" />
              <div>
                <div className="font-bold">{contact.name}</div>
                <div className="text-green-500">Business Consultant</div>
                <div className="text-sm text-gray-400">online <span className="text-green-500">●</span></div>
              </div>
            </div>
          ))}
        </div>
      )}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="bg-green-500 text-white rounded-full p-4 shadow-lg focus:outline-none animate-pulsate"
      >
        <img src="/whatsapp-logo.png" alt="WhatsApp" className="w-12 h-12" /> {/* Update with the actual path */}
      </button>
    </div>
  );
};

export default WhatsAppButton;
