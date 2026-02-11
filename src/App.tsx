import React, { useState} from 'react'
import './App.css'

function App() {

  const[formData, setFormData]= useState({
    username:"",
    email:"",
    password:"",
    confirmPassword:"",
    message:""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
    const {name, value} = e.target;
    setFormData(prevData=>({
      ...prevData,
      [name]:value
    }))
  }

  const [errors, setErrors] = useState<{
  confirmPassword: string;
  }>({
    confirmPassword: "",
  });

  const handleSubmit =(e: React.SubmitEvent<HTMLFormElement>)=>{
    e.preventDefault();
    const newErrors={
      confirmPassword: "",
    }

    let isValid=true;

    if(formData.username == formData.password){
      newErrors.confirmPassword = "Username and password cannot be the same";
      isValid=false;
    }
    setErrors(newErrors)
    if(!isValid){
      setFormData(prevData=>({
        ...prevData,
        password:"",
      }))
    }

    if(formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
      isValid=false;
    }
    setErrors(newErrors)
    if(!isValid){
      setFormData(prevData=>({
        ...prevData,
        confirmPassword:""
      }))
      return;
    }

    if(Object.values(newErrors).some(error=>error)){
      console.log("Form has errors:", newErrors);
    } else {
      console.log("Form is valid:", formData);
    }

    // Clear all fields
  setFormData({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    message: "",
  });
  }
  return (
    <div className='space-y-12 h-screen flex flex-col items-center justify-center'>
      <form className=' flex flex-col gap-4 mx-auto' onSubmit={handleSubmit}>
        <h1 className='
        font-semibold
        text-3xl
        text-black-900
        '>Contact Form</h1>
        <hr/>
        <div>
          <label
          htmlFor='username'
          className='
          block
          text-md
          font-medium
          text-gray-900
          '>Username: </label>
          <input
          type='text'
          id='username'
          name='username'
          required
          placeholder='create your username'
          value={formData.username}
          onChange={handleChange}
          minLength={3}
          maxLength={20}
          pattern="^(?=.*[A-Z])(?=.*[a-z])(?=.*[.@_])[A-Za-z0-9.@_]+$"
          className='
          rounded-md
          border-2
          '/>
        </div>
        <p className="text-black-500 text-xs">
          Must contain 1 capital, 1 small, and speacial character(., @ and _ only).
        </p>
        <div>
          <label
          htmlFor='email'
          className='
          block
          text-md
          font-medium
          text-gray-900
          '>Email: </label>
          <input
          type='text'
          id='email'
          name='email'
          required
          placeholder='write your correct email'
          value={formData.email}
          onChange={handleChange}
          className='
          rounded-md
          border-2
          '/>
        </div>
        <div>
          <label
          htmlFor='email'
          className='
          block
          text-md
          font-medium
          text-gray-900
          '>Password: </label>
          <input
          type='text'
          id='password'
          name='password'
          required
          pattern="^(?=.*[A-Z])(?=.*[a-z])(?=.*[.@_])[A-Za-z0-9.@_]+$"
          placeholder='create your password'
          value={formData.password}
          onChange={handleChange}
          className='
          rounded-md
          border-2
          '/>
        </div>
        <div>
          <label
          htmlFor='email'
          className='
          block
          text-md
          font-medium
          text-gray-900
          '>Confirm Password: </label>
          <input
          type='text'
          id='confirmPassword'
          name='confirmPassword'
          required
          placeholder='confirm your password'
          value={formData.confirmPassword}
          onChange={handleChange}
          className='
          rounded-md
          border-2
          '/>
        </div>
        {errors.confirmPassword && (
        <p className="text-red-500 text-sm">
          {errors.confirmPassword}
        </p>
        )}
        <button
        type='submit'
        className='
        rounded-md
        bg-indigo-600
        px-3
        py-2
        text-sm
        font-semibold
        text-white
        shadow-xs
        hover:bg-indigo-500
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-indigo-600
        '>
            Submit
          </button>
          </form>
      </div>
  )
}

export default App;
