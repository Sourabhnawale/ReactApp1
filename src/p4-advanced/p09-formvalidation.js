import React, { useState } from 'react';

const P9FormValidation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    birthdate: '',
    favoriteSubject: '',
    feedback: '',
    termsAccepted: false,
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    birthdate: '',
    favoriteSubject: '',
    termsAccepted: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = 'Name is required';
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formData.email || !emailPattern.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (formData.age < 18 || formData.age > 100) {
      newErrors.age = 'Age must be between 18 and 100';
    }

    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }

    if (!formData.birthdate) {
      newErrors.birthdate = 'Birthdate is required';
    }

    if (!formData.favoriteSubject) {
      newErrors.favoriteSubject = 'Please select a favorite subject';
    }

    if (!formData.termsAccepted) {
      newErrors.termsAccepted = 'You must accept the terms and conditions';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0; // returns true if no errors
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log('Form Data Submitted:', formData);
      // Proceed with form submission (e.g., sending data to an API)
    } else {
      console.log('Validation failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />
        {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}
      </div>

      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />
        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
      </div>

      <div>
        <label htmlFor="age">Age:</label>
        <input
          type="number"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          min="18"
          max="100"
        />
        {errors.age && <span style={{ color: 'red' }}>{errors.age}</span>}
      </div>

      <div>
        <label htmlFor="gender">Gender:</label>
        <select
          id="gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        {errors.gender && <span style={{ color: 'red' }}>{errors.gender}</span>}
      </div>

      <div>
        <label htmlFor="birthdate">Birthdate:</label>
        <input
          type="date"
          id="birthdate"
          name="birthdate"
          value={formData.birthdate}
          onChange={handleChange}
        />
        {errors.birthdate && <span style={{ color: 'red' }}>{errors.birthdate}</span>}
      </div>

      <div>
        <label>Favorite Subject:</label>
          <label>
            <input
              type="radio"
              name="favoriteSubject"
              value="math"
              checked={formData.favoriteSubject === 'math'}
              onChange={handleChange}
            />
            Math
          </label>
          <label>
            <input
              type="radio"
              name="favoriteSubject"
              value="science"
              checked={formData.favoriteSubject === 'science'}
              onChange={handleChange}
            />
            Science
          </label>
          <label>
            <input
              type="radio"
              name="favoriteSubject"
              value="history"
              checked={formData.favoriteSubject === 'history'}
              onChange={handleChange}
            />
            History
          </label>
          {errors.favoriteSubject && <span style={{ color: 'red' }}>{errors.favoriteSubject}</span>}

      </div>

      <div>
        <label htmlFor="feedback">Feedback:</label>
        <textarea
          id="feedback"
          name="feedback"
          value={formData.feedback}
          onChange={handleChange}
          placeholder="Enter your feedback"
          rows="4"
          cols="50"
        ></textarea>
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            name="termsAccepted"
            checked={formData.termsAccepted}
            onChange={handleChange}
          />
          Accept Terms and Conditions
        </label>
        {errors.termsAccepted && <span style={{ color: 'red' }}>{errors.termsAccepted}</span>}
      </div>

      <button type="submit" >
        Submit
      </button>
    </form>
  );
};

export default P9FormValidation;
