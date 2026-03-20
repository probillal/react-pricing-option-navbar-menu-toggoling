import React from "react";
import PricingFeature from "./PricingFeature";

const PricingCard = ({ pricing }) => {
  console.log(pricing);
  const { plan, price, features, duration } = pricing;
  return (
    <div className="flex flex-col border bg-cyan-500 border-2 rounded-2xl p-4 my-4">
      <h2 className="text-5xl">Plan: {plan}</h2>
      <h4 className="text-2xl">
        Price: {price}/{duration}
      </h4>
      <div className="mt-4 bg-cyan-600 p-4 rounded-2xl flex-1">
        {features.map((feature, index) => (
          <PricingFeature key={index} feature={feature}></PricingFeature>
        ))}
      </div>
      <button className="btn bg-cyan-700 w-full mt-4">Subscribe</button>
    </div>
  );
};

export default PricingCard;
