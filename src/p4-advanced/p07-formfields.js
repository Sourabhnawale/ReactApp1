import React, { useState } from 'react';

const P7FormField = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    birthdate: '',
    favoriteSubject: '',
    feedback: '',
    termsAccepted: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    console.log(name, value, type, checked)
    
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data Submitted:', formData);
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
          required
        />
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
          required
        />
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
          required
        />
      </div>

      <div>
        <label htmlFor="gender">Gender:</label>
        <select
          id="gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="birthdate">Birthdate:</label>
        <input
          type="date"
          id="birthdate"
          name="birthdate"
          value={formData.birthdate}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Favorite Subject:</label>
        <div>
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
        </div>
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
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default P7FormField;
