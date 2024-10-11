"use client"
import React, { useState } from 'react'
import Button from '../buttons/button';


const ContactForm = () => {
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
  return (
    <div className="flex ">
    <div className="relative z-10 py-3 w-full md:w-auto sm:bg-transparent">
                <div className="">
                  <div className=" relative px-6 py-10 bg-white  rounded-3xl border-gray-300 border-2 md:border-none sm:p-20">
                    <div className="">
                  {/* <button onClick={closeModal} className="flex md:hidden absolute top-4 right-4 text-gray-600 hover:text-gray-900">
                  <AiOutlineClose size={24} />
                </button>   */}
                    <div className="">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-800">
                          Client Requirement Form
                        </h1>
                      </div>
                      <form onSubmit={handleSubmit} noValidate>
                        <div className="divide-y divide-gray-200">
                          <div className="py-8 text-base leading-6 space-y-4 text-gray-700 sm:text-lg sm:leading-7">
                            {/* Name Input */}
                            <div className="flex gap-2 flex-col md:flex-row">
                              <div className="relative">
                                <input
                                  autoComplete="off"
                                  id="name"
                                  name="name"
                                  type="text"
                                  value={formData.name}
                                  onChange={handleChange}
                                  className={`peer placeholder-transparent h-12 w-full rounded-md border-2 ${
                                    errors.name
                                      ? "border-red-500"
                                      : "border-gray-300"
                                  } px-4 text-gray-900 focus:outline-none focus:border-green-600`}
                                  placeholder="Name"
                                />
                                <label
                                  htmlFor="name"
                                  className="absolute left-3 -top-3.5 bg-white px-1 text-gray-600 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-440 peer-placeholder-shown:top-3 transition-all peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                                >
                                  Name
                                </label>
                                {errors.name && (
                                  <p className="text-red-500 text-xs mt-1">
                                    {errors.name}
                                  </p>
                                )}
                              </div>
    
                              {/* Email Input */}
                              <div className="relative">
                                <input
                                  autoComplete="off"
                                  id="email"
                                  name="email"
                                  type="email"
                                  value={formData.email}
                                  onChange={handleChange}
                                  className={`peer placeholder-transparent h-12 w-full rounded-md border-2 ${
                                    errors.email
                                      ? "border-red-500"
                                      : "border-gray-300"
                                  } px-4 text-gray-900 focus:outline-none focus:border-green-600`}
                                  placeholder="Email"
                                />
                                <label
                                  htmlFor="email"
                                  className="absolute left-3 -top-3.5 bg-white px-1 text-gray-600 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-440 peer-placeholder-shown:top-3 transition-all peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                                >
                                  Email
                                </label>
                                {errors.email && (
                                  <p className="text-red-500 text-xs mt-1">
                                    {errors.email}
                                  </p>
                                )}
                              </div>
                            </div>
    
                            {/* Department Select */}
                            <div className="flex gap-2 flex-col md:flex-row">
                              <div className="relative w-[100%] md:w-[50%]">
                                <select
                                  id="department"
                                  name="department"
                                  value={formData.department}
                                  onChange={handleChange}
                                  className={`peer placeholder-transparent h-12 w-full rounded-md border-2 ${
                                    errors.department
                                      ? "border-red-500"
                                      : "border-gray-300"
                                  } px-4 text-gray-900 focus:outline-none focus:border-green-600`}
                                >
                                  <option value="" disabled>
                                    Select Department
                                  </option>
                                  <option value="web">Web Development</option>
                                  <option value="app">App Development</option>
                                  <option value="design">Graphic Design</option>
                                  <option value="digital">Digital Marketing</option>
                                </select>
                                <label
                                  htmlFor="department"
                                  className="absolute left-3 -top-3.5 bg-white px-1 text-gray-600 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-440 peer-placeholder-shown:top-3 transition-all peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                                >
                                  Department
                                </label>
                                {errors.department && (
                                  <p className="text-red-500 text-xs mt-1">
                                    {errors.department}
                                  </p>
                                )}
                              </div>
                              <div className="relative">
                                <input
                                  autoComplete="off"
                                  id="budget"
                                  name="budget"
                                  type="text"
                                  value={formData.budget}
                                  onChange={handleChange}
                                  className={`peer placeholder-transparent h-12 w-full rounded-md border-2 ${
                                    errors.budget
                                      ? "border-red-500"
                                      : "border-gray-300"
                                  } px-4 text-gray-900 focus:outline-none focus:border-green-600`}
                                  placeholder="Budget"
                                />
                                <label
                                  htmlFor="budget"
                                  className="absolute left-3 -top-3.5 bg-white px-1 text-gray-600 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-440 peer-placeholder-shown:top-3 transition-all peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                                >
                                  Budget
                                </label>
                                {errors.budget && (
                                  <p className="text-red-500 text-xs mt-1">
                                    {errors.budget}
                                  </p>
                                )}
                              </div>
                            </div>
    
                            {/* Project Description */}
                            <div className="relative">
                              <textarea
                                id="description"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                className={`peer placeholder-transparent h-24 w-full rounded-md border-2 ${
                                  errors.description
                                    ? "border-red-500"
                                    : "border-gray-300"
                                } px-4 text-gray-900 focus:outline-none focus:border-green-600`}
                                placeholder="Project Description"
                              />
                              <label
                                htmlFor="description"
                                className="absolute left-3 -top-3.5 bg-white px-1 text-gray-600 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-440 peer-placeholder-shown:top-3 transition-all peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                              >
                                Requirements
                              </label>
                              {errors.description && (
                                <p className="text-red-500 text-xs mt-1">
                                  {errors.description}
                                </p>
                              )}
                            </div>
    
                            {/* Message */}
                            <div className="relative">
                              <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className={`peer placeholder-transparent h-24 w-full rounded-md border-2 ${
                                  errors.message
                                    ? "border-red-500"
                                    : "border-gray-300"
                                } px-4 text-gray-900 focus:outline-none focus:border-green-600`}
                                placeholder="Message"
                              />
                              <label
                                htmlFor="message"
                                className="absolute left-3 -top-3.5 bg-white px-1 text-gray-600 text-sm peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-440 peer-placeholder-shown:top-3 transition-all peer-focus:-top-3.5 peer-focus:text-gray-600 peer-focus:text-sm"
                              >
                                Message
                              </label>
                              {errors.message && (
                                <p className="text-red-500 text-xs mt-1">
                                  {errors.message}
                                </p>
                              )}
                            </div>
    
                            {/* Budget */}
    
                            {/* Submit Button */}
                            <div
                              className="relative  w-full 
                  "
                            >
                              <Button size={'w-full p-2 text-2xl sm:text-md'} type="submit" name="Submit" onClick={()=>{}}/>
                              {/* <button
                                type="submit"
                                className="w-full bg-[#1993B3] text-white rounded-md px-4 py-2 shadow-lg hover:bg-[#2a5a66] transition-colors"
                              >
                                Submit
                              </button> */}
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>
                    </div>
                  </div>
                </div>
              </div>
    
              <div className="hidden lg:flex w-[40%]">
                <img src="https://img.freepik.com/free-vector/hand-drawn-innovative-idea-concept_52683-76423.jpg?ga=GA1.1.625339193.1724837797&semt=ais_hybrid" />
              </div>
    </div>
  )
}

export default ContactForm