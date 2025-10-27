import { createContext, useEffect, useState } from "react";

export const CoinContext = createContext();
const CoinContextProvider = (props)=> {

    const [allCoin,setAllCoin] = useState([]);
    const [currency,setCurrency] = useState({
        name: "USD",
        symbol:"$"
    })
    const fetchAllCoin = async()=>{
        const options = {
            method: 'GET',
            headers:{accept:'application/json','x-cg-demo-api-key':'CG-dYWPY31P7NewXrg5kUWFRuKV'}
        };
        fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin&names=Bitcoin&symbols=btc&category=layer-1&price_change_percentage=1h',options)
         .then(response => response.json())
         .then(response => setAllCoin(response))
         .catch(err => console.error(err));
    }
    useEffect(()=>{
        fetchAllCoin();
    },[currency])
    const contextValue = {
        allCoin,currency,setCurrency

    }
    return (
        <CoinContext.Provider value={contextValue}>
            {props.children}
        </CoinContext.Provider>
    )
}

export default CoinContextProvider;

//const url = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin&names=Bitcoin&symbols=btc&category=layer-1&price_change_percentage=1h';
// headers: {'x-cg-demo-api-key': 'CG-dYWPY31P7NewXrg5kUWFRuKV'},