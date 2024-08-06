"use client";
import React, { useState } from "react";
import Modal from "react-modal";
import { RxCross2 } from "react-icons/rx";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-250px", // Half of width
    transform: "translate(-50%, -50%)",
    padding: 0,
    width: "500px", // Set width to 500px
    maxHeight: "600px", // Set height to 500px
    overflow: "auto", // Add this line for overflow scrolling
  },
};

function CommonModal({
  isOpenModal = false,
  setOpenModal = () => {},
  renderContent = () => {},
  Modaltitle = "title",
  onModalClose = () => {},
}) {
  function closeModal() {
    setOpenModal(false);
    onModalClose();
  }

  return (
    <Modal
      isOpen={isOpenModal}
      onRequestClose={closeModal}
      style={customStyles}
      className=""
    >
      <button
        className="absolute top-1 right-0  w-[30px] h-[30px] "
        style={{ color: "black" }}
        onClick={closeModal}
      >
        <RxCross2 size={24} />
      </button>
      <div className="py-[10px]">
        <div className=" px-[10px] ">
          <h2 className="text-2xl -mt-[6px] font-semibold text-[#2c3e50]">
            {Modaltitle}
          </h2>
        </div>
        <div className="max-h-[90%] overflow-x-hidden overflow-y-auto px-[10px] ">
          {renderContent()}
        </div>
      </div>
    </Modal>
  );
}
export default CommonModal;
