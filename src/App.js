import { useState } from "react";

export default function HeartDiseasePredictionApp() {
  const [result, setResult] = useState("");

  const handlePrediction = () => {
    // Demo prediction logic
    const randomPrediction =
      Math.random() > 0.5 ? "High Risk" : "Low Risk";

    setResult(randomPrediction);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Section */}
        <div className="bg-gradient-to-br from-red-500 to-pink-600 text-white p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4 leading-tight">
            Heart Disease Prediction System
          </h1>

          <p className="text-lg opacity-90 mb-6">
            Machine Learning-Based Cardiovascular Risk Assessment using the Framingham Dataset.
          </p>

          <div className="space-y-4 text-base">
            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
              ✔ Predict heart disease risk instantly
            </div>

            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
              ✔ Supports clinical decision-making
            </div>

            <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm">
              ✔ Powered by Machine Learning Algorithms
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="p-8 md:p-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Patient Health Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Age
              </label>

              <input
                type="number"
                placeholder="Enter age"
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Gender
              </label>

              <select className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400">
                <option>Select</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            {/* Smoking */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Smoking Status
              </label>

              <select className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400">
                <option>Select</option>
                <option>Smoker</option>
                <option>Non-Smoker</option>
              </select>
            </div>

            {/* Cigarettes */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cigarettes Per Day
              </label>

              <input
                type="number"
                placeholder="e.g. 5"
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* SysBP */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Systolic BP
              </label>

              <input
                type="number"
                placeholder="Enter SysBP"
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* DiaBP */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Diastolic BP
              </label>

              <input
                type="number"
                placeholder="Enter DiaBP"
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* Cholesterol */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cholesterol
              </label>

              <input
                type="number"
                placeholder="Enter cholesterol"
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* Glucose */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Glucose
              </label>

              <input
                type="number"
                placeholder="Enter glucose level"
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* BMI */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                BMI
              </label>

              <input
                type="number"
                placeholder="Enter BMI"
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

            {/* Heart Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Heart Rate
              </label>

              <input
                type="number"
                placeholder="Enter heart rate"
                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-400"
              />
            </div>

          </div>

          {/* Prediction Button */}
          <button
            onClick={handlePrediction}
            className="mt-8 w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-2xl transition duration-300 shadow-lg"
          >
            Predict Heart Disease Risk
          </button>

          {/* Result Box */}
          {result && (
            <div
              className={`mt-6 p-4 rounded-2xl text-center font-semibold ${
                result === "High Risk"
                  ? "bg-red-100 border border-red-300 text-red-700"
                  : "bg-green-100 border border-green-300 text-green-700"
              }`}
            >
              Prediction Result: {result}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}