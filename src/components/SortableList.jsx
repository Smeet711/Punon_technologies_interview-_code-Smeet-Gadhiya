import React, { useCallback } from "react";
import { useState } from "react";

const SortableList = () => {
  const [item, setitem] = useState([]);
  const [myitem, setmyitem] = useState("");

  const addItem = useCallback(() => {
    if (!myitem.trim()) {
      return;
    }

    setitem((previtem) => [...previtem, myitem]);
    setmyitem("");
  }, [myitem]);

  const sortAsc = useCallback(() => {
    setitem((previtem) => [...previtem].sort((a, b) => a.localeCompare(b)));
  }, []);

  const sortDesc = useCallback(() => {
    setitem((previtem) => [...previtem].sort((a, b) => b.localeCompare(a)));
  }, []);

  return (
    <>
      <h1>My SortableList Component</h1>

      <input
        value={myitem}
        onChange={(e) => setmyitem(e.target.value)}
        placeholder="Enter Item"
        className="border-2 border-blue-300"
      />
      <div className="flex gap-4">
        <button className="bg-black p-2 text-white" onClick={addItem}>
          Add Item
        </button>
        <button className="bg-blue-300 p-3 text-black" onClick={sortAsc}>
          ASC
        </button>
        <button className="bg-blue-300 p-3 text-black" onClick={sortDesc}>
          DESC
        </button>
      </div>

      {/* //rendering the items  */}

      {item?.map((item,key) => (
        <>
        <ul key={key}>
            <li>{item}</li>
        </ul>
          
        </>
      ))}
    </>
  );
};

export default SortableList;
