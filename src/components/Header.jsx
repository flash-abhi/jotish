import { NavLink, useNavigate } from "react-router-dom";
import { MdOutlineLogout } from "react-icons/md";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <header className="relative mx-2  rounded-xl top-0 z-50 bg-white/70 backdrop-blur-lg border-b border-green-100 shadow-md">
      <div className=" mx-2 px-6 py-4 flex justify-between items-center">

        {/* Logo  */}
        <h1 onClick={() => navigate("/list")} className="text-2xl animate-bounce cursor-pointer font-bold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
          Jotish
        </h1>

        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          
          <NavLink
            to="/list"
            className={({ isActive }) =>
              isActive
                ? "text-emerald-600 border-b-2 border-emerald-600 pb-1"
                : "hover:text-emerald-600 "
            }
          >
            List
          </NavLink>

          <NavLink
            to="/chart"
            className={({ isActive }) =>
              isActive
                ? "text-emerald-600 border-b-2 border-emerald-600 pb-1"
                : "hover:text-emerald-600 transition"
            }
          >
            Bar Chart
          </NavLink>

          <button
            onClick={handleLogout}
            className="bg-gradient-to-r flex gap-2 items-center from-green-500 to-emerald-600 
            text-white px-4 py-2 rounded-xl shadow-md cursor-pointer
            hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Logout<MdOutlineLogout className="text-xl" />
          </button>
        </nav>

      </div>
    </header>
  );
}

export default Header;