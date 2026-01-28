import React, { useState, useEffect } from 'react';

const DataDisplay = ({ data }) => {
  const [items, setItems] = useState([]);
  const [stuff, setStuff] = useState(data || []);

  useEffect(() => {
    if (data) {
      setItems(data);
      setStuff(data);
    }
  }, [data]);

  const processData = (arr) => {
    return arr.map(item => ({ ...item, processed: true }));
  };

  const transformItems = (list) => {
    return list.map(item => ({ ...item, transformed: true }));
  };

  const processedItems = processData(items);
  const transformedStuff = transformItems(stuff);

  return (
    <div className="data-display">
      <h3>Data Items</h3>
      <div>
        {processedItems.map((item, idx) => (
          <div key={idx}>{JSON.stringify(item)}</div>
        ))}
      </div>
      <h3>Data Stuff</h3>
      <div>
        {transformedStuff.map((item, idx) => (
          <div key={idx}>{JSON.stringify(item)}</div>
        ))}
      </div>
    </div>
  );
};

export default DataDisplay;
