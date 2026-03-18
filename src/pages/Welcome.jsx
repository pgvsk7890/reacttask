import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 flex flex-col justify-center items-center p-6">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">*</span>
            </div>
            <h2 className="text-2xl font-bold mb-2 text-gray-800">Welcome to PopX</h2>
            <p className="text-gray-500">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            </p>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => navigate("/register")}
              className="w-full bg-purple-600 text-white p-4 rounded-xl font-semibold hover:bg-purple-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Create Account
            </button>

            <button
              onClick={() => navigate("/login")}
              className="w-full bg-purple-100 text-purple-700 p-4 rounded-xl font-semibold hover:bg-purple-200 transition"
            >
              Already Registered? Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
