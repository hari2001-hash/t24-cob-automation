// import React, { useState } from 'react';
// import './Forms.css';
// import Grid from './Grid';

// const Form = () => {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');

//   const handleUsernameChange = (event) => {
//     setUsername(event.target.value);
//   };

//   const handlePasswordChange = (event) => {
//     setPassword(event.target.value);
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     // Here you can add your login logic, e.g., send login request to server
//     console.log('Username:', username);
//     console.log('Password:', password);
//   };

//   return (
//     <div className="login-container">
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label htmlFor="username">Username:</label>
//           <input
//             type="text"
//             id="username"
//             name="username"
//             value={username}
//             onChange={handleUsernameChange}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="password">Password:</label>
//           <input
//             type="password"
//             id="password"
//             name="password"
//             value={password}
//             onChange={handlePasswordChange}
//             required
//           />
//         </div>
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// export default Form;




import React, { useState } from 'react';
import SelectBox from '../Selectbox/Cobselectbox';
import './Forms.css';
import Grid from '../Test2/Grid';

const Form = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedCOB, setSelectedCOB] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [isHoliday, setIsHoliday] = useState(true);
  const [errors, setErrors] = useState({
    date: false,
    time: false,
    cob: false
  });

  const handleUsernameChange = (event) => {
    setUsername(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleDatePickerChange = (event) => {
    const selectedDate = event.target.value;
    // Add your date validation logic here
    setSelectedDate(selectedDate);
    setErrors((prevErrors) => ({
      ...prevErrors,
      date: selectedDate === ''
    }));
  };

  const handleTimeChange = (event) => {
    const selectedTime = event.target.value;
    // Add your time validation logic here
    setSelectedTime(selectedTime);
    setErrors((prevErrors) => ({
      ...prevErrors,
      time: selectedTime === ''
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Here you can add your login logic, e.g., send login request to server
    console.log('Username:', username);
    console.log('Password:', password);
    console.log('Selected Date:', selectedDate);
    console.log('Selected Time:', selectedTime);
    console.log('Selected COB:', selectedCOB);
    console.log('Is Holiday:', isHoliday);
  };

  return (
    <div className="form-container">
      <h2>Scheduler Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={selectedDate}
            onChange={handleDatePickerChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="time">Time:</label>
          <input
            type="time"
            id="time"
            name="time"
            value={selectedTime}
            onChange={handleTimeChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="cob">COB:</label>
          <SelectBox
            className="SelectBox"
            onChange={(selectedValue) => setSelectedCOB(selectedValue)}
          />
        </div>
        <button className="button" type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Form;
