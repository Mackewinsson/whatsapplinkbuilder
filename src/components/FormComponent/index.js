"use client";
import React, { useState } from "react";
import logo from "@/img/logo.png";
import Image from "next/image";

export const FormComponent = () => {
  const [text, setText] = useState("");
  const [number, setNumber] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [countryCode, setCountryCode] = useState("+56");
  const [error, setError] = useState({
    onlyNumbers: "Enter WhatsApp number",
  });

  const fullNumber = `${countryCode}${number}`;

  const link = `api.whatsapp.com/send?phone=${fullNumber}&text=${encodeURIComponent(
    text
  )}`;

  const countryCodes = {
    "+1": "USA/Canada (+1)",
    "+34": "España (+34)",
    "+51": "Peru (+51)",
    "+52": "México (+52)",
    "+54": "Argentina (+54)",
    "+56": "Chile (+56)",
    "+57": "Colombia (+57)",
    "+58": "Venezuela (+58)",
    // Find an API with telephone prefixes by country
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(number);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(link).then(() => {
      setCopyMessage("Copied");
      setTimeout(() => {
        setCopyMessage("");
      }, 2000);
    });
  };

  const openLinkInNewTab = () => {
    window.open(`https://${link}`, "_blank");
  };

  const handleNumberChange = (e) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      setNumber(value);
      setError({ onlyNumbers: "Enter WhatsApp number" });
    } else {
      setError({ onlyNumbers: "Write a valid number" });
    }
  };

  const handleCountryCodeChange = (e) => {
    setCountryCode(e.target.value);
  };

  const isButtonDisabled = !text || !number;

  return (
    <div className="flex min-h-full flex-col justify-center px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <Image src={logo} alt="logo" className="mx-auto h-20 w-auto" />
        <h1 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-white">
          Whatsapp Link Builder
        </h1>
      </div>
      <div className="chat chat-start mt-4">
        <p className="chat-bubble text-wrap text-xl break-words ...">{link}</p>
      </div>
      <div className="w-full mx-auto max-w-md sm:px-6 lg:px-8">
        <div className="col-10">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-center items-center w-full"
          >
            <div className="w-full mt-4 flex flex-col justify-center items-center">
              <label
                className="text-xl font-bold leading-9 tracking-tight text-white"
                htmlFor="whatsapp-number"
              >
                Whatsapp Number
              </label>
              <div className="flex w-full">
                <select
                  value={countryCode}
                  onChange={handleCountryCodeChange}
                  className="select select-bordered text-black mt-1 mr-1 w-full max-w-24 rounded-full"
                  aria-label="Country Code"
                >
                  {Object.entries(countryCodes).map(([code, label]) => (
                    <option key={code} value={code}>
                      {countryCode === code ? code : label}
                    </option>
                  ))}
                </select>
                <input
                  id="whatsapp-number"
                  className={`input input-bordered mt-1 text-black w-full max-w-md ${
                    error.onlyNumbers === "Write a valid number"
                      ? "input-error placeholder:text-red-600"
                      : ""
                  }`}
                  type="text"
                  pattern="^\d*$"
                  value={number}
                  placeholder={error.onlyNumbers}
                  onChange={handleNumberChange}
                  aria-label="Whatsapp Number"
                />
              </div>
            </div>

            <div className="w-full mt-4 flex flex-col justify-center items-center">
              <label
                className="text-xl font-bold leading-9 tracking-tight text-white"
                htmlFor="message-text"
              >
                Message
              </label>
              <textarea
                id="message-text"
                className="mt-1 text-black textarea textarea-bordered w-full max-w-md resize-none"
                placeholder="Enter text for your link"
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Message Text"
              />
            </div>
            <button
              type="button"
              onClick={copyLink}
              className="btn btn-primary w-40 mt-10"
              disabled={isButtonDisabled}
              aria-live="polite"
            >
              {copyMessage || "Copy"}
            </button>
            <button
              type="button"
              onClick={openLinkInNewTab}
              className="btn btn-secondary w-40 mt-10"
              disabled={isButtonDisabled}
              aria-live="polite"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
