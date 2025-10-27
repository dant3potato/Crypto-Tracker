import React, { useContext, useEffect, useState } from 'react'
import './Coin.css'
import { useParams } from 'react-router-dom'
import {CoinContext} from '../../context/CoinContext';
import LineChart from '../../components/LineChart/LineChart';

const Coin = () => {

  const {coinId} = useParams()
  const [coinData,setCoinData] = useState();
  const [historicalData,setHistoricalData] = useState();
  const {currency} = useContext(CoinContext)

  const fetchCoinData = async ()=> {
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}`;
    const options = {method: 'GET', headers: {'x-cg-demo-api-key': 'CG-dYWPY31P7NewXrg5kUWFRuKV'}, body: undefined};

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      setCoinData(data);
    }catch (error) {
      console.error(error);
    }
    useEffect(()=>{
      fetchCoinData();
    },[currency])
  }

  const fetchHistoricalData = async ()=>{
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name}&days=1`;
    const options = {
    method: 'GET',
    headers: {'x-cg-demo-api-key': 'CG-dYWPY31P7NewXrg5kUWFRuKV'},
    body: undefined
  };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      setHistoricalData(data);
    }catch (error) {
      console.error(error);
    }
  }

  if(coinData){
    return (
    <div className='coin'>
      <div className="coin-name">
        <img src={coinData.image.large} alt="" />
        <p><b>{coinData.name}({coinData.symbol.toUpperCase()})</b></p>
      </div>

      <div className="coin-chart">
        <LineChart historicalData={historicalData}></LineChart>
      </div>
      
    </div>
  )

  }
  else{
    return (
    <div className='spinner'>
      <div className="spin"></div>
      
    </div>
  )
  }
  
}

export default Coin