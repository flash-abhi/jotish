import { useLocation, useNavigate } from "react-router-dom";
import Webcam from "react-webcam";
import { useRef } from "react";
import Header from "../components/Header";
import { IoCameraOutline } from "react-icons/io5";

function Details() {
  const location = useLocation();
  const navigate = useNavigate();
  const webcamRef = useRef(null);

  const data = location.state;

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    navigate("/photo", { state: imageSrc });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100 p-8">
      <Header />

      <div className="text-4xl font-bold text-green-600 md:text-center my-10">
        Employee Details
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <div
          className="bg-white/70 backdrop-blur-lg border border-green-100 
        rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
        >
          <h2 className="text-3xl font-bold text-emerald-600 mb-6">
            {data[0]}
          </h2>

          <div className="space-y-4 text-gray-700 text-lg">
            <p>
              <span className="font-semibold text-gray-900">Position:</span>{" "}
              {data[1]}
            </p>
            <p>
              <span className="font-semibold text-gray-900">Employee Id:</span>{" "}
              {data[3]}
            </p>
            <p>
              <span className="font-semibold text-gray-900">City:</span>{" "}
              {data[2]}
            </p>
            <p>
              <span className="font-semibold text-gray-900">Joining Date:</span>{" "}
              {data[4]}
            </p>

            <div className="mt-6">
              <span
                className="bg-gradient-to-r from-green-500 to-emerald-600 
              text-white px-6 py-3 rounded-2xl text-xl font-semibold shadow-lg"
              >
                {data[5]}
              </span>
            </div>
          </div>
        </div>

        {/* Camera Section */}
        <div
          className="bg-white/70 backdrop-blur-lg border border-green-100 
        rounded-3xl p-8 shadow-xl flex flex-col items-center"
        >
          <h3 className="text-2xl font-semibold text-green-600 mb-4">
            Capture Employee Photo
          </h3>

          <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-emerald-300">
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="w-full"
            />
          </div>

          <button
            onClick={capture}
            className="mt-6 bg-gradient-to-r from-green-500 to-emerald-600 
            hover:from-emerald-600 hover:to-green-700 
            text-white px-8 py-3 rounded-2xl text-lg font-semibold 
            shadow-lg hover:shadow-2xl transition-all duration-300 
            hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
          >
            <IoCameraOutline className="text-2xl font-bold " /> Capture Photo
          </button>
        </div>
      </div>
    </div>
  );
}

export default Details;
