"use client"
import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import "./CareerForm.css";

const CareerForm = ({ isOpen, onClose }) => {
  const [user, setUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    gender: "",
    role: "",
    number: "",
    address: "",
    pincode: "",
    city: "",
    state: "",
    comments: "",
    resume: "",
    
  });



  const handleCareerChange = (e) => {
    const { name, value } = e.target;
    setUser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log(user); // Example: Log the user data
  };

  if (!isOpen) return null;

  return (
    <div>
      <div className="career-overlay fixed top-[55px] left-0 w-full h-full bg-black bg-opacity-50 z-50 flex justify-center items-center">
        <div className="career-content rounded-lg bg-white w-[568px] min-h-[632px] p-[20px] shadow-md max-h-[70vh] overflow-auto">
          <div className="flex justify-between">
            <div className="cursor-pointer" onClick={onClose}>
              <RxCross2 />
            </div>
            <p className="font-bold text-xl">Career</p>
            <div className=""></div>
          </div>
          <hr className="my-[6px]" />
          <div className="mb-[6px]">
            <h4 className="text-lg font-bold">Welcome to Ambit</h4>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label>First Name</label>
              <input
                type="text"
                name="firstname"
                value={user.firstname}
                onChange={handleCareerChange}
                placeholder="First Name"
                className="border-2 rounded-md p-2 mb-4"
              />
              <label>Last Name</label>
              <input
                type="text"
                name="lastname"
                value={user.lastname}
                onChange={handleCareerChange}
                placeholder="Last Name"
                className="border-2 rounded-md p-2 mb-4"
              />
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleCareerChange}
                placeholder="Email@Gmail.com"
                className="border-2 rounded-md p-2 mb-4"
              />
              <label>Gender</label>
              <select
                name="gender"
                value={user.gender}
                onChange={handleCareerChange}
                className="border-2 rounded-md p-2 mb-4"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              <label>Role</label>
              <select
                name="role"
                value={user.role}
                onChange={handleCareerChange}
                className="border-2 rounded-md p-2 mb-4"
              >
                <option value="developer">Developer</option>
                <option value="bde">BDE</option>
                <option value="hr">HR</option>
              </select>
              <label>Phone Number</label>
              <input
                type="tel"
                name="number"
                value={user.number}
                onChange={handleCareerChange}
                placeholder="Phone Number"
                className="border-2 rounded-md p-2 mb-4"
              />
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={user.address}
                onChange={handleCareerChange}
                placeholder="Address"
                className="border-2 rounded-md p-2 mb-4"
              />
              <label>Pin code</label>
              <input
                type="number"
                name="pincode"
                value={user.pincode}
                onChange={handleCareerChange}
                placeholder="Pin Code"
                className="border-2 rounded-md p-2 mb-4"
              />
              <label>City</label>
              <input
                type="text"
                name="city"
                value={user.city}
                onChange={handleCareerChange}
                placeholder="City"
                className="border-2 rounded-md p-2 mb-4"
              />
              <label>State</label>
              <input
                type="text"
                name="state"
                value={user.state}
                onChange={handleCareerChange}
                placeholder="State"
                className="border-2 rounded-md p-2 mb-4"
              />
              <label>Comments</label>
              <input
                type="text"
                name="comments"
                value={user.comments}
                onChange={handleCareerChange}
                placeholder="Comments"
                className="border-2 rounded-md p-2 mb-4"
              />
              <label>Resume</label>
              <input
                type="file"
                name="Resume"
                value={user.resume}
                onChange={handleCareerChange}
                placeholder="Select your resume"
                className="border-2 rounded-md p-2 mb-4"
              />
              <input
                type="submit"
                value="Apply Now"
                // onSubmit={handleSubmit}
                className="bg-[#f30402] text-white font-semibold py-2 px-[4px] rounded-md mb-[4px]"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CareerForm;
