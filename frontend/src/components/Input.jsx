import React from "react";

const Input = ({ placeholder, onChange, value }) => {
  return (
    <div>
      <input
        type="text"
        name=""
        id=""
        placeholder={placeholder}
        onChange={onChange}
        value={value}
      />
    </div>
  );
};

export default Input;
