import { useEffect } from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Footer() {
    const navigate = useNavigate();
    useEffect(() => {
         window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", 
    });
    },[navigate])
  return (
    <footer className="bg-gradient-to-r rounded-2xl from-green-800 via-emerald-700 to-green-900 text-white mt-16">
      
      <div className="max-w-7xl mx-auto px-8 py-12 grid md:grid-cols-3 gap-10">
        
        {/* Head Portion */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Jotish Dashboard</h2>
          <p className="text-green-100 leading-relaxed">
            A modern analytics dashboard for visualizing employee data, 
            salary distribution, and geographical insights with interactive charts.
          </p>
        </div>

        {/* Quick Links div */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-green-100">
            <li className="hover:text-white transition cursor-pointer" onClick={() => navigate("/list")}>Home</li>
            <li className="hover:text-white transition cursor-pointer" onClick={() => navigate("/chart")}>Bar Chart</li>
            <li className="hover:text-white transition cursor-pointer" onClick={() => navigate("/")}>Login</li>
          </ul>
        </div>

        {/* Contact and Social */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Connect</h3>
          <div className="flex space-x-5 text-2xl">
            <FaGithub className="hover:text-green-300 cursor-pointer transition" />
            <FaLinkedin className="hover:text-green-300 cursor-pointer transition" />
            <FaEnvelope className="hover:text-green-300 cursor-pointer transition" />
          </div>
          <p className="text-green-100 mt-4 text-sm">
            Made by Abhishek Chauhan
          </p>
        </div>
      </div>

      <div className="border-t border-white/20 text-center py-4 text-green-200 text-sm">
        &copy; {new Date().getFullYear()} Jotish Dashboard. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;