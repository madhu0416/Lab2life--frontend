import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Subscription() {
  const location = useLocation();
  const navigate = useNavigate();

  const doctor = location.state?.doctor;

  const handleSubscribe = () => {
    sessionStorage.setItem("lab2life_subscription", "true");
    alert("Subscription activated successfully.");

    if (doctor) {
      alert(`Now you can consult with ${doctor.name}`);
    }

    navigate(-1);
  };

  return (
    <div className="pt-32 px-4 md:px-10 pb-16">
      <div className="max-w-3xl mx-auto bg-[#1c1f27] border border-gray-800 rounded-3xl p-8 md:p-10 shadow-2xl text-center">
        <h1 className="text-4xl font-bold mb-4">Subscription Required</h1>

        <p className="text-gray-300 mb-8">
          Online doctor consultation is a premium feature. Please subscribe to
          continue and connect with our specialists.
        </p>

        <div className="bg-[#111318] border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-semibold text-orange-400 mb-3">
            Lab2Life Premium
          </h2>
          <p className="text-gray-300 mb-2">✔ Unlimited doctor consultations</p>
          <p className="text-gray-300 mb-2">✔ Priority support</p>
          <p className="text-gray-300 mb-2">✔ Personalized guidance</p>
          <p className="text-3xl font-bold mt-4">₹499 / month</p>
        </div>

        <button
          onClick={handleSubscribe}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 py-3 rounded-xl font-semibold text-lg hover:scale-[1.01] transition"
        >
          Subscribe Now
        </button>
      </div>
    </div>
  );
}