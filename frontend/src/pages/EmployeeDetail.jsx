import { useEffect, useState } from "react";
import API from "../API/api";
import { useParams, useNavigate, Link } from "react-router-dom";

function EmployeeDetail() {
  const { id } = useParams();
  const [emp, setEmp] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await API.get(`employees/${id}/`);
        setEmp(res.data);
      } catch (error) {
        console.error("Failed to fetch employee", error);
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await API.delete(`employees/${id}/`);
        navigate("/employees");
      } catch (error) {
        console.error("Failed to delete employee", error);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500 text-lg">Loading employee details...</div>
      </div>
    );
  }

  if (!emp) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">Employee not found</p>
          <Link to="/employees" className="text-blue-600 hover:underline">Back to Employees</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link 
          to="/employees"
          className="inline-block mb-6 text-blue-600 hover:text-blue-800 font-semibold"
        >
          ← Back to Employees
        </Link>

        {/* Employee Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-12 text-white">
            <h1 className="text-4xl font-bold mb-2">{emp.name}</h1>
            <p className="text-blue-100">{emp.role}</p>
          </div>

          {/* Details */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Information */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Email</h3>
                  <p className="text-lg text-gray-900 mt-2">{emp.email}</p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Department</h3>
                  <div className="mt-2">
                    <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold">
                      {emp.department}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Position</h3>
                  <p className="text-lg text-gray-900 mt-2">{emp.role}</p>
                </div>
              </div>

              {/* Stats/Info Section */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Employee Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Employment Status</span>
                    <span className="font-semibold text-green-600">Active</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Department</span>
                    <span className="font-semibold text-gray-800">{emp.department}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Role</span>
                    <span className="font-semibold text-gray-800">{emp.role}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-gray-50 px-8 py-6 flex gap-4 justify-end border-t border-gray-200">
            <Link 
              to="/employees"
              className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              Close
            </Link>
            <button 
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              Delete Employee
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetail;