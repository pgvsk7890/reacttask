import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const user = JSON.parse(localStorage.getItem("currentUser") || "null");
  const [image, setImage] = useState(() => localStorage.getItem("profileImage") || "");
  const navigate = useNavigate();

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result;
      setImage(base64);
      localStorage.setItem("profileImage", base64);
    };
    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("profileImage");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-purple-600 h-32"></div>
      <div className="max-w-2xl mx-auto px-4 -mt-16">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-end gap-4 mb-6">
            <div className="relative">
              <img
                src={image || "https://via.placeholder.com/100"}
                alt="profile"
                className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
              />
              <label className="absolute bottom-0 right-0 bg-purple-600 text-white p-2 rounded-full cursor-pointer hover:bg-purple-700 transition shadow">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input type="file" onChange={handleImage} className="hidden" accept="image/*" />
              </label>
            </div>

            <div className="pb-2">
              <h4 className="text-xl font-bold text-gray-800">{user?.name || "Guest"}</h4>
              <p className="text-gray-500">{user?.email || "No email on file"}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-500 uppercase font-semibold">Phone</p>
                <p className="text-gray-800 font-medium">{user?.phone || "N/A"}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-xs text-gray-500 uppercase font-semibold">Company</p>
                <p className="text-gray-800 font-medium">{user?.company || "N/A"}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 uppercase font-semibold">Agency</p>
              <p className="text-gray-800 font-medium">{user?.isAgency || "N/A"}</p>
            </div>
          </div>

          <p className="text-gray-600 mt-6 leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.
          </p>

          <button
            onClick={handleLogout}
            className="w-full mt-6 bg-red-50 text-red-600 p-3 rounded-xl font-semibold hover:bg-red-100 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
