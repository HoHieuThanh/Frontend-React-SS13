import React, { useState } from "react";
import Children_Comp_5 from './Children_Comp_5';

const Parent_Comp_5: React.FC = () => {
  const [product] = useState({
    id: 1,
    name: "Bưởi ba roi",
    price: "12.000 đ",
    quantity: 6,
  });

  return (
    <div>
        <Children_Comp_5 product={product}/>
    </div>
  );
};

export default Parent_Comp_5;
