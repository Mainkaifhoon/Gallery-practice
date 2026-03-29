import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";

const App = () => {
  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  useEffect(() => {
    getData();
  }, [index]);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`,
    );
    setUserData(response.data);
  };

  let printUserData = (
    <h3 className="text-gray-400 text-xs absolute top-1/2 left-1/2 -translate-x  -translate-y text-gray-600 font-semibold">
      Loading
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map((ele, idx) => {
      return (
        <div key={idx}>
          <Card ele={ele} />
        </div>
      );
    });
  } else {
  }

  return (
    <div className="bg-black  min-h-screen p-4 text-white overflow-auto">
      <div className="flex p-2 flex-wrap gap-5 min-h-[500px]">
        {printUserData}
      </div>
      <div className="flex    justify-center items-center p-4 gap-6">
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setUserData([]);
            }
          }}
          className=" bg-amber-400 text-black px-4 py-2 font-bold rounded  text-sm cursor-pointer active:scale-95"
        >
          Prev
        </button>

        <h4>Page {index}</h4>

        <button
          onClick={() => {
            setUserData([]);
            setIndex(index + 1);
          }}
          className=" bg-amber-400 text-black px-4 py-2 font-bold rounded text-sm cursor-pointer active:scale-95 "
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
