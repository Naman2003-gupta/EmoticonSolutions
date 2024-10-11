import React, { useState, useEffect, useRef } from "react";
import styles from "./ContactForm.module.css";
import { AiOutlineClose } from "react-icons/ai";
import ContactForm from "./ContactForm";

const ContactFormModal = ({ isModalOpen, setIsModalOpen }) => {
  const modalRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    description: "",
    message: "",
    budget: "",
  });

  const [errors, setErrors] = useState({});

  // Close modal if clicking outside of the modal content
  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setIsModalOpen(false);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    // Cleanup the event listener when the component is unmounted
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModalOpen]);


  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form submitted:", formData);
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

  return (
    <>
      <div className="z-50 fixed inset-0 bg-transparent flex items-center justify-center px-[3vw] py-[12vw] md:px-0 md:py-0 md:p-0 ">
        <div
          className={`${styles.ContactForm} absolute mx-auto inset-0 md:bg-gradient-to-r md:from-[#1993B3] md:to-[#8CC9D9] md:shadow-2xl md:w-[75%] w-full  md:transform md:-skew-y-3 md:-rotate-2 md:scale-75 text-red-700 rounded-3xl`}
        ></div>

        {/* Modal content */}
        <div
          ref={modalRef} // Add ref to modal content
          className="md:p-8 md:shadow-2xl bg-transparent md:bg-[#FFFFFF] flex items-center justify-center md:border  md:h-[100%] md:w-[75%] rounded-3xl overflow-hidden scale-x-[95%] scale-y-[75%] md:scale-75"
        >
          <button
            onClick={() => setIsModalOpen(false)}
            className="hidden md:flex absolute top-4 right-4 text-gray-600 hover:text-gray-900  border-black"
          >
            <AiOutlineClose size={24} />
          </button>
          <ContactForm />
        </div>

      </div>
    </>
  );
};

export default ContactFormModal;
