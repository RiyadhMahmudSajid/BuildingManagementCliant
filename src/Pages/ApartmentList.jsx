import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import useAxiosSecure from '../Hooks/useAxiosSecure';

const ApartmentList = () => {
  const axiosSecure = useAxiosSecure();
  const [currentPage, setCurrentPage] = useState(1);
  const [minRent, setMinRent] = useState('');
  const [maxRent, setMaxRent] = useState('');
  const limit = 6;

  const { data = {}, isLoading } = useQuery({
    queryKey: ['apartments', currentPage, minRent, maxRent],
    queryFn: async () => {
      const min = parseInt(minRent) || 0;
      const max = parseInt(maxRent) || 999999;
      const res = await axiosSecure.get(`/apartments?page=${currentPage}&limit=${limit}&min=${min}&max=${max}`);
      return res.data;
    }
  });

  const { apartments = [], total = 0 } = data;
  const totalPages = Math.ceil(total / limit);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1); // Reset to first page on new search
  };

  return (
    <div className="p-6">
      {/* 🔎 Search Filter */}
      <form onSubmit={handleSearch} className="mb-6 flex flex-col md:flex-row gap-4 items-center justify-center">
        <input
          type="number"
          placeholder="Min Rent"
          value={minRent}
          onChange={(e) => setMinRent(e.target.value)}
          className="input input-bordered w-40"
        />
        <input
          type="number"
          placeholder="Max Rent"
          value={maxRent}
          onChange={(e) => setMaxRent(e.target.value)}
          className="input input-bordered w-40"
        />
        <button type="submit" className="btn btn-primary">Search</button>
      </form>

      {/* 🏢 Apartment Results */}
      {isLoading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <>
          {apartments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {apartments.map((apt, idx) => (
                <div key={idx} className="bg-white shadow-lg rounded-lg p-4">
                  <img src={apt.image} alt={apt.apartmentNo} className="rounded-md h-48 w-full object-cover" />
                  <h3 className="mt-2 text-xl font-bold">Apartment {apt.apartmentNo}</h3>
                  <p>Floor: {apt.floor}</p>
                  <p>Block: {apt.block}</p>
                  <p className="text-orange-600 font-semibold">
                    Rent: ৳{apt.rent}
                    
                  </p>
                  <button className="mt-3 px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600">
                    Apply for Agreement
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 mt-10 text-lg">
              😕 Sorry! No apartments found in this rent range.
            </p>
          )}
        </>
      )}

      {/* 🔁 Pagination */}
      {totalPages > 1 && (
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
      )}
    </div>
  );
};

export default ApartmentList;
