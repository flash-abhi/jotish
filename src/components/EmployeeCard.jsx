import { motion } from "motion/react";
const EmployeeCard = ({ employee, onClick }) => {
  // console.log(employee)
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: 3,
        stiffness: 200,
        damping: 300,
        ease: "easeInOut",
      }}
      onClick={onClick}
      className="shine-effect relative bg-white/70 backdrop-blur-lg 
  border border-green-100 rounded-2xl p-6 shadow-md 
  transition-all duration-300 cursor-pointer 
  group overflow-hidden hover:bg-green-50"
    >
      {/* Color border (Left) */}
      <div className="absolute left-0 top-0 h-full w-2  bg-gradient-to-b from-green-400 to-emerald-600 rounded-l-2xl"></div>

      {/* Name div */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-green-800 group-hover:text-emerald-600 transition">
            {employee[0]}
          </h2>
          <p className="text-gray-600 mt-1">
            <span className="font-semibold text-gray-700">Position:</span>{" "}
            {employee[1]}
          </p>
        </div>

        {/* Salary div */}
        <div
          className="bg-gradient-to-r from-green-400 to-emerald-600 
        text-white px-4 py-2 rounded-xl shadow-md text-lg font-semibold"
        >
          {employee[5]}
        </div>
      </div>

      {/* Details  */}
      <div className="mt-4 space-y-1 text-gray-700">
        <p>
          <span className="font-semibold text-gray-800">City:</span>{" "}
          {employee[2]}
        </p>
        <p>
          <span className="font-semibold text-gray-800">Joining:</span>{" "}
          {employee[4]}
        </p>
        <p>
          <span className="font-semibold text-gray-800">Employee Id:</span>{" "}
          {employee[3]}
        </p>
      </div>

      {/* Navigate  */}
      <div className="mt-5 text-green-600 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all duration-300">
        View Details
        <span className="transform group-hover:translate-x-2 transition">
          →
        </span>
      </div>
    </motion.div>
  );
};

export default EmployeeCard;
