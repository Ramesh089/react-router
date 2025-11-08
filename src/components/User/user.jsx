import React from 'react';
import { useParams } from 'react-router-dom';

function User() {
  const { id } = useParams();

  return (
    <div className="bg-gray-500 text-white py-4 px-4 rounded-md">
      User ID: {id}
    </div>
  );
}

export default User;

