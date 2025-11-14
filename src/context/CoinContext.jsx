import { createContext, useEffect, useState } from "react";

export const CoinContext = createContext(null);

const CoinContextProvider = (props) => {
  const [allCoin, setAllCoin] = useState([]);
  const [currency, setCurrency] = useState({
    name: "usd",
    symbol: "$",
  });

  const fetchAllCoin = async () => {
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}`;
    const options = {
      method: "GET",
      headers: {
        "x-cg-demo-api-key": `${import.meta.env.VITE_COINGECKO_API_KEY}`,
      },
      body: undefined,
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      setAllCoin(data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchAllCoin();
  }, [currency]);
  const context_value = {
    allCoin,
    currency,
    setCurrency,
  };
  return (
    <CoinContext.Provider value={context_value}>
      {props.children}
    </CoinContext.Provider>
  );
};

export default CoinContextProvider;
