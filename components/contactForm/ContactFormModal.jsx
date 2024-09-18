import React, { useState } from "react";
import styles from "./ContactForm.module.css";
import { AiOutlineClose } from "react-icons/ai";
import Button from "../buttons/button";
import ContactForm from "./ContactForm";
const ContactFormModal = ({ isModalOpen, setIsModalOpen }) => {
  // State to handle form inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    description: "",
    message: "",
    budget: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const closeModal = () => setIsModalOpen(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name) tempErrors.name = "Name is required.";
    if (!formData.email) tempErrors.email = "Email is required.";
    if (!formData.department) tempErrors.department = "Department is required.";
    if (!formData.description)
      tempErrors.description = "Project description is required.";
    if (!formData.message) tempErrors.message = "Message is required.";
    if (!formData.budget) tempErrors.budget = "Budget is required.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // If validation passes, you can send formData to the server or perform other actions
      console.log("Form submitted:", formData);
      // Reset form if needed
      setFormData({
        name: "",
        email: "",
        department: "",
        description: "",
        message: "",
        budget: "",
      });
      setErrors({});
    }
  };
  if (!isModalOpen) {
    return null;
  }

  if (isModalOpen)
    return (
      <div className="z-50  fixed w-[100vw] h-[100vh] bg-transparent flex items-center justify-center p-4 md:p-0">
        <div
          className={`${styles.ContactForm} absolute mx-auto rounded-lg inset-0 bg-gradient-to-r from-[#1993B3] to-[#8CC9D9] shadow-2xl md:w-[75%] w-full  transform -skew-y-3 sm:skew-y-0 sm:-rotate-3 md:scale-75 scale-[0.70]`}
        ></div>
        

        <div className="md:p-8 md:shadow-2xl sm:bg-transparent md:bg-[#FFFFFF] flex items-center  justify-center md:border h-[100%] md:w-[75%]  rounded-xl overflow-hidden scale-100 md:scale-75 w-full">
        <button onClick={closeModal} className="hidden md:flex absolute top-4 right-4 text-gray-600 hover:text-gray-900">
              <AiOutlineClose size={24} />
            </button>
          <div className="relative z-10 py-3 w-full md:w-auto sm:bg-transparent  ">
            <div className="">
              <div className=" relative px-6 py-10 bg-white  rounded-3xl border-gray-200 sm:p-20">
                <div className="">
                <button onClick={closeModal} className="flex md:hidden absolute top-4 right-4 text-gray-600 hover:text-gray-900">
              <AiOutlineClose size={24} />
            </button>
             <ContactForm/>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex w-[40%]">
            <img src="https://img.freepik.com/free-vector/hand-drawn-innovative-idea-concept_52683-76423.jpg?ga=GA1.1.625339193.1724837797&semt=ais_hybrid" />
          </div>
        </div>
      </div>
    );
};

export default ContactFormModal;
