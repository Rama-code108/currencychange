
import { useState, useEffect } from "react";

let CurrencyApi = (currency) => {
  const [data, setdata] = useState({});

  useEffect(() => {

    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
      .then((res) => res.json())
      .then((res) => setdata(res[currency]))
    //   .catch((err) => console.error("API Error:", err));

  }, [currency]); // dependency array me currency

  return data;
};

export default CurrencyApi;



