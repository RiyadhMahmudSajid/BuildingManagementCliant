import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';
import useAxiosSecure from '../Hooks/useAxiosSecure';
import useAuth from '../Hooks/useAuth';

const ApartmentList = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [minRent, setMinRent] = useState('');
  const [maxRent, setMaxRent] = useState('');
  const limit = 6;

  const { data = {}, isLoading, refetch } = useQuery({
    queryKey: ['apartments', currentPage, minRent, maxRent],
    queryFn: async () => {
      try {
        const min = parseInt(minRent) || 0;
        const max = parseInt(maxRent) || 999999;
        const res = await axiosSecure.get(`/apartments?page=${currentPage}&limit=${limit}&min=${min}&max=${max}`);
        return res.data;
      } catch (error) {
        console.error("Apartment fetch error:", error);
        throw error;
      }
    }
  });

  const { apartments = [], total = 0 } = data;
  const totalPages = Math.ceil(total / limit);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleApplyAgreement = async (apartment) => {
    if (!user) {

      return navigate('/login');
    }

    const agreementData = {
      userName: user.displayName || 'Unknown',
      userEmail: user.email,
      floor: apartment.floor,
      block: apartment.block,
      apartmentNo: apartment.apartmentNo,
      rent: apartment.rent,
      status: 'pending',
      room: apartment.room,
      role: 'user',
      agreementRequestDate: new Date().toISOString()
    };

    try {
      const res = await axiosSecure.post('/agreements', agreementData);
      if (res.data.insertedId) {
        Swal.fire('Applied!', 'Agreement request submitted.', 'success');
      } else {
        Swal.fire('Warning', 'You already applied for one apartment.', 'info');
      }
    } catch (error) {
      console.error('Apply error:', error);
      Swal.fire('Error', 'Something went wrong!', 'error');
    }
  };

  return (
    <div className="p-6 min-h-screen">
      {/* Search */}
      <form onSubmit={handleSearch} className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-center">
        <input type="number" placeholder="Min Rent" value={minRent} onChange={(e) => setMinRent(e.target.value)} className="input input-bordered w-40" />
        <input type="number" placeholder="Max Rent" value={maxRent} onChange={(e) => setMaxRent(e.target.value)} className="input input-bordered w-40" />
        <button type="submit" className="btn bg-orange-500 text-white">Search</button>
      </form>

      {/* Apartments */}
      {isLoading ? <p>Loading...</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {apartments.map((apt, idx) => (
            <div key={idx} className="bg-white shadow-lg rounded-lg p-4">
              <img src={apt.image} alt={apt.apartmentNo} className="rounded-md h-48 w-full object-cover" />
              <h3 className="mt-2 text-xl font-bold">Apartment {apt.apartmentNo}</h3>
              <p>Floor: {apt.floor}</p>
              <p>Block: {apt.block}</p>
              <p>Room: {apt.room}</p>
              <p className="text-orange-600 font-semibold">Rent: ৳{apt.rent}</p>
              <button
                onClick={() => handleApplyAgreement(apt)}
                className="mt-3 px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
              >
                Apply for Agreement
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center mt-8 space-x-2">
        {[...Array(totalPages)].map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentPage(idx + 1)}
            className={`px-4 py-2 rounded ${currentPage === idx + 1 ? 'bg-orange-500 text-white' : 'bg-gray-200'}`}
          >
            {idx + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ApartmentList;
