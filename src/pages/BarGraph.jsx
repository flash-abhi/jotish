import { useEffect, useState } from "react";
import axios from "axios";
import { MdKeyboardDoubleArrowLeft } from "react-icons/md";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useNavigate } from "react-router-dom";
import Map from "../components/Map";
import Footer from "../components/Footer";

function BarGraph() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate= useNavigate();
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(
          "https://backend.jotish.in/backend_dev/gettabledata.php",
          {
            username: "test",
            password: "123456",
          }
        );

        const allData = response.data.TABLE_DATA.data;

        const formatted = allData.map((emp) => ({
          name: emp[0],
          salary: parseInt(emp[5].replace(/[$,]/g, "")),
        }));

        setEmployees(formatted);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  // Pagination
  const totalPages = Math.ceil(employees.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = employees.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <>

      <div className="h-full bg-gradient-to-br from-green-50 via-white to-emerald-100 p-8">
        <h1 className="text-4xl font-bold text-center text-green-600 mb-6">
          Salary Distribution
        </h1>
        <div onClick={() => navigate("/list")} className="px-6 py-2 w-20 h-10 cursor-pointer rounded-xl bg-gradient-to-r 
            from-green-500 to-emerald-600 text-white 
            font-semibold shadow-md hover:shadow-lg 
            transition disabled:opacity-50">Back</div>
        <p className="text-center text-green-600 mb-8">
          Page {currentPage} of {totalPages}
        </p>

        <div
          className="bg-white/70 backdrop-blur-lg border border-green-100 
        rounded-3xl shadow-2xl p-8 max-w-6xl mx-auto"
        >
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={currentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="salary"
                fill="#10b981"
                radius={[10, 10, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pagination Buttons */}
        <div className="flex justify-center gap-6 mt-8">
          <button
            onClick={() => setCurrentPage((prev) => prev - 1)}
            disabled={currentPage === 1}
            className="px-6 py-2 rounded-xl bg-white border border-green-300 
            text-green-700 font-semibold shadow-md 
            hover:shadow-lg flex items-center cursor-pointer justify-center gap-2 transition disabled:opacity-50"
          >
            <MdKeyboardDoubleArrowLeft className="text-2xl"/> Previous
          </button>

          <button
            onClick={() => setCurrentPage((prev) => prev + 1)}
            disabled={currentPage === totalPages}
            className="px-6 py-2 rounded-xl bg-gradient-to-r 
            from-green-500 to-emerald-600 text-white 
            font-semibold shadow-md hover:shadow-lg flex items-center justify-center gap-2
            transition disabled:opacity-50 cursor-pointer"
          >
            Next <MdKeyboardDoubleArrowRight className="text-2xl"/>
          </button>
        </div>
      </div>
      <div className="mt-2">
        <Map />
      </div>
      <div className="-my-16 mx-5 mb-3">
      <Footer />
      </div>
    </>
  );
}

export default BarGraph;