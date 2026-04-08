import { useState } from 'react';
import { useForm } from "react-hook-form";
import "./Form.css";

const Form = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (data) => {
    try {
      setSuccessMsg("");
      setErrorMsg("");

      const response = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSuccessMsg("🎉 Your form was submitted successfully!");
        reset();
      } else {
        setErrorMsg("❌ Failed to save data.");
      }
    } catch (err) {
      setErrorMsg("⚠️ Error: " + err.message);
    }
  };

  return (
    <div className="form-wrapper">
      <form className='form' onSubmit={handleSubmit(onSubmit)}>
        <h2 className="form-title">Please let me know your portfolio opinion.</h2>

        <label>Your Name*</label>
        <input {...register("firstname", {
          required: "Name is required",
          minLength: { value: 3, message: "At least 3 characters" }
        })} />
        {errors.firstname && <p className='error'>{errors.firstname.message}</p>}

        <label>City</label>
        <input {...register("city")} className='I_2' />

        <label>Message</label>
        <textarea {...register("message")} rows="3" placeholder="Write your message here..." />

        <button disabled={isSubmitting} type="submit">
          {isSubmitting ? "Loading..." : "Submit"}
        </button>

        {successMsg && <p className="success">{successMsg}</p>}
        {errorMsg && <p className="error">{errorMsg}</p>}
      </form>
    </div>
  );
};

export default Form;
