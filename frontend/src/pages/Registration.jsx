import React, { useState } from "react";
import Input from "../components/Input";

const Registration = () => {
  const handleRegister = () => {
    console.log(alert("hello"));
  };
  const handleChange = (event) => {
    // console.log(event.target.value);
    setRegisterUser(event.target.value);
  };
  const [registerUser, setRegisterUser] = useState({
    fullName: "",
    email: "",
    password: "",
    mobile: "",
    userName: "",
    userType: "",
  });
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <Input
        onChange={handleChange}
        value={registerUser.fullName}
        placeholder="Enter Full Name"
      />
      <Input
        onChange={handleChange}
        value={registerUser.email}
        placeholder="Enter email"
      />
      <Input
        onChange={handleChange}
        value={registerUser.password}
        placeholder="Enter Password"
      />
      <Input onChange={handleChange} placeholder="Confirm Password" />
      <Input
        onChange={handleChange}
        value={registerUser.mobile}
        placeholder="Enter Mobile Number"
      />
      <Input
        onChange={handleChange}
        value={registerUser.userName}
        placeholder="Enter User Name"
      />
      <Input
        onChange={handleChange}
        value={registerUser.userType}
        placeholder="Enter User Type"
      />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
};

export default Registration;
