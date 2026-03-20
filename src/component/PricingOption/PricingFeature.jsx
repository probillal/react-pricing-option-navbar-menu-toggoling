import { CircleCheckBig } from "lucide-react";
import React from "react";

const PricingFeature = ({ feature }) => {
  return (
    <div className="">
      <p className="flex gap-2 mt-2">
        <CircleCheckBig></CircleCheckBig> {feature}
      </p>
    </div>
  );
};

export default PricingFeature;
