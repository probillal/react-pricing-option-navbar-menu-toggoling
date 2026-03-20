import React, { use } from "react";
import PricingCard from "./PricingCard";

const PricingOption = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);
  console.log(pricingData);
  return (
    <div>
      <h2 className="text-4xl md:text-7xl p-4 mx-10">Get our member</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mx-10">
        {pricingData.map((pricing) => (
          <PricingCard key={pricing.id} pricing={pricing}></PricingCard>
        ))}
      </div>
    </div>
  );
};

export default PricingOption;
