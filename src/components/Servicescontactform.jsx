import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import React, { useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "aos/dist/aos.css";

const Servicescontactform = () => {
  const [loading, setLoading] = useState(false);
  const [phone, setPhone] = useState("");
  
  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const phoneNumber = phone;
    const message = e.target.message.value;

    const formData = new FormData();
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("phone", phoneNumber);
    formData.append("message", message);

    try {
      await fetch(" ", {
        method: "POST",
        body: formData,
      });
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
      e.target.reset();
    }
  };

  return (
    <div className="bg-gradient-to-l from-[#d9ffe4] to-[#c5e7fc] text-white xl:p-14 lg:p-14 p-6 xl:w-[500px]  lg:w-[500px]   rounded-3xl shadow-lg">
      <form onSubmit={sendEmail} className="xl:space-y-8 lg:space-y-8 space-y-4">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          required
          className="w-full p-2 rounded-md text-gray-900 h-14 border border-gray-300 font-inter"
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          required
          className="w-full p-2 rounded-md text-gray-900 h-14 border border-gray-300 font-inter"
        />
        <PhoneInput
          country={"us"}
          value={phone}
          onChange={(phone) => setPhone(phone)}
          containerClass="w-full"
          className="w-full text-black font-inter "
          inputStyle={{ width: "100%" ,height: "50px" }}
        />
        <textarea
          name="message"
          placeholder="Type your message"
          required
          className="w-full p-2 rounded-md text-gray-900 h-24 border border-gray-300 font-inter"
        ></textarea>
        <button
          type="submit"
          disabled={loading}
          className="relative w-full bg-blue-600 text-white font-bold py-2 rounded-md h-12 transition duration-200 hover:bg-[#1A81C5] disabled:opacity-50 mt-2 font-inter focus:ring-4 focus:ring-white"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Submitting...</span>
            </div>
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </div>
  );
};

export default Servicescontactform;