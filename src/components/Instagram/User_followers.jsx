import React, { useEffect, useState } from 'react';

function User_followers() {
  const [followers, setFollowers] = useState([]);

  useEffect(() => {
    fetch("https://mocki.io/v1/5c8b97ee-c00e-4492-9454-e21edf58589c")
      .then((res) => res.json())
      .then((data) => {
        setFollowers(data);
        console.log("Followers loaded:", data);
      })
      .catch((error) => console.error("Error fetching followers:", error));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3">
        Followers: {followers.length}
      </h2>

      <ul className="space-y-2">
        {followers.map((item, index) => (
          <li key={index} className="bg-gray-100 p-2 rounded-md">
            <a
              href={item.string_list_data[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {item.string_list_data[0].value}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default User_followers;

