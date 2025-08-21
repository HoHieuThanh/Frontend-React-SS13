import React, { useState } from "react";

const UpdateState: React.FC = () => {
  const [company, setCompany] = useState<string>("Rikkei Academy");

  const handleChange = () => {
    setCompany("Rikkei Soft");
  };

  return (
    <div>
      <h2>Tên công ty: {company}</h2>
      <button onClick={handleChange}>Change</button>
    </div>
  );
};

export default UpdateState;
