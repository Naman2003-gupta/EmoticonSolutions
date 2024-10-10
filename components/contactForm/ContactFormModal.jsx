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
      <div className="z-50  fixed w-[100vw] h-[100vh] bg-transparent flex items-center justify-center p-4 md:p-0 border-4 border-black">
        <div
          className={`${styles.ContactForm} absolute mx-auto rounded-lg inset-0 bg-gradient-to-r from-[#1993B3] to-[#8CC9D9] shadow-2xl md:w-[75%] w-full  transform -skew-y-3 sm:skew-y-0 sm:-rotate-3 md:scale-75 scale-[0.70] text-red-700  border-red-700`}
        ></div>

        {/* Modal content */}
        <div
          ref={modalRef} // Add ref to modal content
          className="md:p-8 md:shadow-2xl sm:bg-transparent md:bg-[#FFFFFF] flex items-center justify-center md:border h-[100%] md:w-[75%] rounded-xl overflow-hidden scale-100 md:scale-75 w-full "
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
