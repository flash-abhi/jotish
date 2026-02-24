import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import EmployeeCard from "../components/EmployeeCard";
import { MdOutlineLogout } from "react-icons/md";
import { BsBarChartFill } from "react-icons/bs";
import Footer from "../components/Footer";

function List() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ Async/Await API
  const fetchData = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "https://backend.jotish.in/backend_dev/gettabledata.php",
        {
          username: "test",
          password: "123456",
        }
      );

      const employees = response.data.TABLE_DATA.data;

      setData(employees);
      setFilteredData(employees);

    } catch (err) {
      console.log(err);
      setError("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value) => {
    setSearch(value);

    const filtered = data.filter(
      (item) =>
        item[0].toLowerCase().includes(value.toLowerCase()) ||
        item[2].toLowerCase().includes(value.toLowerCase())
    );

    setFilteredData(filtered);
  };

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 ">

      {/* Header */}
      <div className="flex  md:flex-row  rounded-2xl justify-between bg-green-800 px-5 py-5 items-center mb-8 gap-4">
        <h1 className="text-2xl flex gap-3 font-bold text-white">
          Jotish <div className="w-2 h-2 bg-white animate-ping rounded-full"></div>
        </h1>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/chart")}
            className="bg-emerald-600 flex items-center gap-2 text-xl cursor-pointer text-white px-2 py-2 rounded-lg shadow hover:bg-emerald-700 transition"
          >
            Graph<BsBarChartFill />
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-500 cursor-pointer flex items-center gap-2 text-xl text-white px-2 py-2 rounded-lg shadow hover:bg-red-600 transition"
          >
            Logout
            <MdOutlineLogout/>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search by name or city..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full outline-2 md:w-1/3 px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center mt-20">
          <div className="w-10 h-10 border-4 border-emerald-500 border-dashed rounded-full animate-spin"></div>
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="text-center text-red-500 font-semibold">{error}</p>
      )}

      {/* Cards Grid */}
      {!loading && !error && (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredData.map((item, index) => (
            <EmployeeCard key={index}
              employee={item}
              onClick={() =>
                navigate(`/details/${index}`, { state: item })
              }/>
          ))}

        </div>
      )}

      {/* if no Data No Results */}
      {!loading && filteredData.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No results found
        </p>
      )}
      {
        <div>
          <Footer />
        </div>
      }
    </div>
  );
}

export default List;