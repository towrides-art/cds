"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

const ContactForm = () => {
  const [error, setError] = useState(false);
  const [errorsList, setErrorsList] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    // console.log(data);
    setSubmitting(true);
    (async () => {
      const rawResponse = await fetch("https://artbroodshq.com/api/form", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          company: data.company,
          message: data.message,
          drake: "55b4f9a3-c3d7-470d-b582-bfd66a93ebdb",
        }),
      });
      const rawContent = rawResponse;
      const content = await rawResponse.json();

      if (rawContent.status === 422) {
        setError(true);
        setErrorsList(content);
        setSuccess(false);
      } else {
        setError(false);
        setErrorsList({});
        setSuccess(true);
        reset();
      }
      setSubmitting(false);
    })();
  };

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <div className="form--group">
        <label htmlFor="name">{`Your Name`}</label>
        <input
          type="text"
          placeholder="Your Name"
          {...register("name", { required: true })}
        />
        {errorsList.hasOwnProperty("name") && (
          <span className="form--error">{errorsList.name[0]}</span>
        )}
      </div>
      <div className="form--group">
        <label htmlFor="email">{`Email Address`}</label>
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />
        {errorsList.hasOwnProperty("email") && (
          <span className="form--error">{errorsList.email[0]}</span>
        )}
      </div>
      <div className="form--group">
        <label htmlFor="company">{`Company`}</label>
        <input
          type="text"
          placeholder="Company"
          {...register("company", { required: true })}
        />
        {errorsList.hasOwnProperty("company") && (
          <span className="form--error">{errorsList.company[0]}</span>
        )}
      </div>
      <div className="form--group">
        <label htmlFor="message">{`Message`}</label>
        <textarea
          placeholder="Enter your message here"
          {...register("message", { required: true })}
        ></textarea>
        {errorsList.hasOwnProperty("message") && (
          <span className="form--error">{errorsList.message[0]}</span>
        )}
      </div>
      <div className="form--group">
        <button
          type="submit"
          className="btn btn--rounded btn--primary btn--uppercase"
          disabled={submitting}
        >
          {submitting ? `Submitting ...` : `Send`}
        </button>
      </div>
      <div className="form--group">
        <p
          className={`text-green-700 font-semibold mt-4 text-center ${
            success ? `block` : `hidden`
          }`}
        >
          {`Thank you for filling out the details, we'll be in contact with you within next 24 hours.`}
        </p>
      </div>
    </form>
  );
};

export default ContactForm;
