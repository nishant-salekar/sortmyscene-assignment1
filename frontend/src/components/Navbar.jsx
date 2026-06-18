import { Link } from "react-router-dom";

import toast from "react-hot-toast";

function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 shadow-md">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <Link
          to="/events"
          className="text-2xl font-bold text-blue-400"
        >
          SortMyScene
        </Link>

        <div className="flex items-center gap-6">

          <Link
            to="/events"
            className="hover:text-blue-400 transition"
          >
            Events
          </Link>

          <button
            onClick={() => {

              localStorage.removeItem(
  "token"
);

toast.success(
  "Logged Out Successfully"
);

setTimeout(() => {
  window.location.href =
    "/login";
}, 1000);

            }}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;