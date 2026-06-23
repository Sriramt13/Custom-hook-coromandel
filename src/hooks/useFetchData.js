import { useEffect, useState } from "react";

function useFetchData(file) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(file)
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((error) => {
        console.error("Failed to fetch data:", error);
        setData([]);
      });
  }, [file]);

  return data;
}

export default useFetchData;
