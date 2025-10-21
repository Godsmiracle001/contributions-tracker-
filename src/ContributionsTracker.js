import React, { useState, useEffect } from 'react';
import { Plus, Users, Wallet, Trash2, Search, Clock, LogIn, LogOut, Shield } from 'lucide-react';

export default function ContributionsTracker() {
  const [contributions, setContributions] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [department, setDepartment] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [showLoginForm, setShowLoginForm] = useState(false);

  const totalContributions = contributions.reduce((sum, c) => sum + c.amount, 0);

  // Timer logic
  useEffect(() => {
    const calculateTimeLeft = () => {
      const deadline = new Date('2025-11-05T23:59:59');
      const now = new Date();
      const difference = deadline - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  // Filter contributions based on search term
  const filteredContributions = contributions.filter(contribution =>
    contribution.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contribution.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addContribution = (e) => {
    e.preventDefault();
    if (name && amount && parseFloat(amount) > 0 && department) {
      setContributions([
        ...contributions,
        {
          id: Date.now(),
          name,
          amount: parseFloat(amount),
          department,
          date: new Date().toISOString().split('T')[0]
        }
      ]);
      setName('');
      setAmount('');
      setDepartment('');
    }
  };

  const deleteContribution = (id) => {
    if (isAdmin) {
      setContributions(contributions.filter(c => c.id !== id));
    }
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    // Simple password check - in a real app, this would be more secure
    if (adminPassword === 'admin123') {
      setIsAdmin(true);
      setShowLoginForm(false);
      setAdminPassword('');
    } else {
      alert('Invalid admin password');
    }
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setShowLoginForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-3 sm:p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
            <div className="text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">Contributions Dashboard</h1>
              <p className="text-sm sm:text-base text-gray-600">Track and manage money contributions</p>
            </div>
            <div className="flex items-center gap-2">
              {isAdmin ? (
                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <div className="flex items-center gap-1 text-green-600">
                    <Shield className="w-4 h-4" />
                    <span className="text-xs sm:text-sm font-medium">Admin</span>
                  </div>
                  <button
                    onClick={handleAdminLogout}
                    className="flex items-center gap-1 px-2 sm:px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-xs sm:text-sm"
                  >
                    <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowLoginForm(true)}
                  className="flex items-center gap-1 px-2 sm:px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-xs sm:text-sm"
                >
                  <LogIn className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Admin Login</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Countdown Timer */}
        <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8 text-white">
          <div className="flex items-center justify-center mb-3 sm:mb-4">
            <Clock className="w-6 h-6 sm:w-8 sm:h-8 mr-2 sm:mr-3" />
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold">Contribution Deadline</h2>
          </div>
          <p className="text-center text-red-100 mb-4 sm:mb-6 text-sm sm:text-base">Deadline: November 5th, 2025</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold">{timeLeft.days}</div>
              <div className="text-xs sm:text-sm opacity-90">Days</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold">{timeLeft.hours}</div>
              <div className="text-xs sm:text-sm opacity-90">Hours</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold">{timeLeft.minutes}</div>
              <div className="text-xs sm:text-sm opacity-90">Minutes</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold">{timeLeft.seconds}</div>
              <div className="text-xs sm:text-sm opacity-90">Seconds</div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-gray-500 text-xs sm:text-sm font-medium">Total Contributions</p>
                <p className="text-2xl sm:text-3xl lg:text-5xl font-bold text-gray-800 mt-1 break-all">₦{totalContributions.toLocaleString()}</p>
              </div>
              <div className="bg-green-100 p-2 sm:p-3 rounded-full ml-2">
                <Wallet className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-gray-500 text-xs sm:text-sm font-medium">Contributors</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">{contributions.length}</p>
              </div>
              <div className="bg-blue-100 p-2 sm:p-3 rounded-full ml-2">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Admin Login Modal */}
        {showLoginForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl p-4 sm:p-6 w-full max-w-sm sm:max-w-md">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Admin Login
              </h3>
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Admin Password</label>
                  <input
                    type="password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm sm:text-base"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm sm:text-base"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLoginForm(false)}
                    className="flex-1 bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600 transition-colors font-medium text-sm sm:text-base"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Add Contribution Form - Admin Only */}
          {isAdmin && (
            <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              Add Contribution
            </h2>
            <form onSubmit={addContribution} className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contributor name"
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm sm:text-base"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Department name"
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm sm:text-base"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Amount (₦)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full px-3 sm:px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm sm:text-base"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                Add Contribution
              </button>
            </form>
            </div>
          )}

          {/* Contributions List */}
          <div className={`${isAdmin ? 'lg:col-span-2' : 'lg:col-span-3'} bg-white rounded-xl shadow-lg p-4 sm:p-6`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
              <h2 className="text-lg sm:text-xl font-bold text-gray-800">Recent Contributions</h2>
              <div className="relative w-full sm:w-auto">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name or department..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-full sm:w-64 text-sm sm:text-base"
                />
              </div>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredContributions.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  {searchTerm ? 'No contributions found matching your search' : 'No contributions yet'}
                </p>
              ) : (
                filteredContributions.map((contribution) => (
                  <div
                    key={contribution.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 sm:p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors gap-2 sm:gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 text-sm sm:text-base truncate">{contribution.name}</p>
                      <p className="text-xs sm:text-sm text-gray-500">{contribution.department} • {contribution.date}</p>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end">
                      <p className="text-base sm:text-lg font-bold text-green-600">
                        ₦{contribution.amount.toLocaleString()}
                      </p>
                      {isAdmin && (
                        <button
                          onClick={() => deleteContribution(contribution.id)}
                          className="text-red-500 hover:text-red-700 transition-colors p-1"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
