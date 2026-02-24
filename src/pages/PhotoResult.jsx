import { useLocation, useNavigate } from "react-router-dom";
import { IoIosCamera } from "react-icons/io";
import Header from './../components/Header';
import { CiRepeat } from "react-icons/ci";
import { MdFileDownload } from "react-icons/md";

function PhotoResult() {
  const location = useLocation();
  const navigate = useNavigate();

  const image = location.state;

  if (!image) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <p className="text-xl text-green-700">No image found.</p>
      </div>
    );
  }

  const downloadImage = () => {
    const link = document.createElement("a");
    link.href = image;
    link.download = "employee-photo.jpg";
    link.click();
  };

  return (<>
    <div className="mt-2">
      <Header />
    </div>
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100 flex items-center justify-center p-6">
      <div className="bg-white/70 backdrop-blur-xl border border-green-100 
      rounded-3xl shadow-2xl p-8 max-w-3xl w-full text-center 
      animate-fadeIn">

        <h1 className="text-4xl flex items-center justify-center gap-2 font-bold text-green-800 mb-6">
          <IoIosCamera className="text-6xl"/> Captured Photo
        </h1>

        {/* Image Container */}
        <div className="relative group">
          <div className="absolute inset-0 rounded-3xl  blur-xl opacity-20 
          group-hover:opacity-40 transition duration-500"></div>

          <img
            src={image}
            alt="Captured"
            className="relative rounded-3xl shadow-xl border-4 
            border-emerald-300 mx-auto transition-transform 
            duration-500 group-hover:scale-105"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-6 mt-8 flex-wrap">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 flex gap-2 items-center justify-center rounded-2xl bg-white border border-green-300 
            text-green-700 font-semibold shadow-md hover:shadow-lg 
            transition-all duration-300 cursor-pointer hover:-translate-y-1"
          >
            <CiRepeat className="text-2xl font-bold"/> Retake Photo
          </button>
          <button
            onClick={downloadImage}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r 
            from-green-500 flex items-center justify-center gap-2 to-emerald-600 text-white font-semibold 
            shadow-lg cursor-pointer hover:shadow-2xl transition-all duration-300 
            hover:scale-105"
          >
            <MdFileDownload className="text-2xl "/> Download Photo
          </button>
        </div>
      </div>
    </div>
    </>
  );
}

export default PhotoResult;