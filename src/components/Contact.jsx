import React, { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Form submission started");
    console.log("Form Data:", formData);

    try {
      const response = await fetch(" ", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log("Fetch response status:", response.status);

      if (response.ok) {
        console.log("Form submitted successfully");
        setAlertMessage("Thank you for submitting the form. We will get back to you shortly!");
        setFormData({
          firstName: "",
          lastName: "",
          phone: "",
          email: "",
          message: "",
        });
      } else {
        console.error("Server responded with error");
        throw new Error("Failed to submit form");
      }
    } catch (error) {
      console.error("Error during form submission:", error);
      setAlertMessage("Something went wrong. Please try again later.");
    } finally {
      setShowAlert(true);
    }
  };

  const closeAlert = () => setShowAlert(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <>
      <div className="inset-0 bg-gradient-to-l from-[#b5dcf7] via-[#ddfde5] to-[#a2fabd] xl:h-[500px] lg:h-[500px] h-[300px] flex flex-col justify-center items-center text-center">
        <h1 className="text-2xl sm:text-4xl lg:text-7xl font-bold font-jakarta" data-aos="fade-down">
          CONTACT US
        </h1>
        <h2 className="text-base xl:text-xl lg:text-2xl font-inter font-bold text-[#535554] mt-2 " data-aos="fade-up">
          Get in Touch with QuickTax
        </h2>
      </div>

      <div className="flex flex-col justify-center items-center p-4 xl:py-20 lg:py-20 py-10">
        
        <div className="text-center xl:w-[700px] lg:w-[700px]  pb-14">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 font-jakarta ">
        Have Questions? </h2>
           <h2 className="text-lg font-medium text-[#75757F]  font-inter  ">
        Have Questions?
        We're here to empower you with intuitive tools and personalized insights, helping you take control of your financial future.
          </h2>
          
          </div>

        <div className="md:w-[500px] bg-gradient-to-br from-[#427ff8] to-[#6295ee] rounded-2xl p-8">
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="col-span-1 border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="col-span-1 border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="col-span-1 sm:col-span-2 border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <div className="col-span-1 md:col-span-2">
              <PhoneInput
                country="in"
                value={formData.phone}
                onChange={(value) => setFormData({ ...formData, phone: value })}
                inputProps={{ name: "phone", required: true }}
                containerClass="w-full"
                inputStyle={{ width: "100%", height: "50px" }}
              />
            </div>
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              className="col-span-1 sm:col-span-2 border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
              required
            />
            <button
              type="submit"
              className="col-span-1 sm:col-span-2 bg-green-500 font-inter text-white p-3 rounded-md hover:bg-blue-600 transition"
            >
              Submit
            </button>
          </form>
          {showAlert && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded shadow-lg text-center">
                <p>{alertMessage}</p>
                <button
                  className="mt-4 bg-blue-500 text-white p-2 rounded"
                  onClick={closeAlert}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>


      <div   className="xl:px-20 lg:px-20 px-4 xl:mb-20 lg:mb-20 ">
        <div className="xl:flex  xl:space-x-16 items-center xl:h-[420px] lg:h-96 rounded-3xl   xl:bg-gradient-to-br lg:bg-gradient-to-br bg-gradient-to-br via-[#2d6bcf]  from-[#4e8ef5] to-[#a8c3ef] px-4 py-4 xl:px-14 lg:py-0 ">
         

          <div className="xl:space-y-6 lg:space-y-6 space-y-2 mt-4 xl:mt-0 lg:mt-0">
            <h1  data-aos="fade-up" className="xl:text-5xl lg:text-5xl text-2xl font-bold font-jakarta">
              Book Your <br></br>
              <strong className="text-white font-bold">
                {" "}
                Consultation {" "}
              </strong>{" "}
              Today
            </h1>
            <p data-aos="fade-down" className="xl:text-[20px] lg:text-[20px]  text-white font-semibold font-inter ">
              Get expert support on VAT, corporate tax, business setup and
              financial compliance.
            </p>
            <button  className="font-inter border border-white xl:w-72 uppercase font-semibold xl:text-xl lg:text-xl  py-3 px-3 bg-[#3dcd6a] text-white  hover:bg-white hover:text-black mt-7  rounded-3xl ">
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
};

export default ContactUs;
