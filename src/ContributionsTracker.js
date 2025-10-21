import React, { useState } from 'react';
import { Plus, Users, Wallet, Trash2, Search } from 'lucide-react';

export default function ContributionsTracker() {
  const [contributions, setContributions] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [department, setDepartment] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const totalContributions = contributions.reduce((sum, c) => sum + c.amount, 0);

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
    setContributions(contributions.filter(c => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Contributions Dashboard</h1>
          <p className="text-gray-600">Track and manage money contributions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Contributions</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">₦{totalContributions.toLocaleString()}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <Wallet className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Contributors</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{contributions.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add Contribution Form */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add Contribution
            </h2>
            <form onSubmit={addContribution} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contributor name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Department name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₦)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Contribution
              </button>
            </form>
          </div>

          {/* Contributions List */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">Recent Contributions</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by name or department..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-64"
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
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{contribution.name}</p>
                      <p className="text-sm text-gray-500">{contribution.department} • {contribution.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="text-lg font-bold text-green-600">
                        ₦{contribution.amount.toLocaleString()}
                      </p>
                      <button
                        onClick={() => deleteContribution(contribution.id)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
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
