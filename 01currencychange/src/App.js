
import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import InputBox from './componenet/inputeBox2.jsx'
import CurrencyApi from './customhook/customehook.js'

import { useState } from 'react';


function App() {
  let[amount, setamount] =useState()
  let [TO,setTO]=useState("usd")
  let [from ,setfrom]=useState("inr")
  let [convertedamount,setconvertedamount]=useState()


  let currencyInfo = CurrencyApi(from) || {};
  let option = Object.keys(currencyInfo);


  let swap =()=>{
    setfrom(TO)
    setTO(from)
    return TO
  }

  let converted = () =>{
    setconvertedamount(amount * currencyInfo[TO] )
  }

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 rounded-4 p-4 mx-auto" style={{maxWidth:"600px"}}>
        <h2 className="text-center text-primary fw-bold mb-4">
          💱 Currency Converter
        </h2>

        <form
          onSubmit={(e)=>{
            e.preventDefault()
            // converted ()
          }}
        >
          <InputBox 
            label="From"
            amount={amount}
            currecnyoption={option}
            oncurrencyChange={(currency) => setfrom(currency)}
            selectcurrency={from}
            OnamountChange={(val) => setamount(val)}
          />

          <div className="d-flex justify-content-center my-4">
            <button 
              type="button"
              className="btn btn-outline-primary rounded-pill px-4 shadow-sm"
              onClick={swap}
            >
              ⇅ Swap
            </button>
          </div>
          
          <InputBox 
            label="To"
            amount={convertedamount}
            currecnyoption={option}
            oncurrencyChange={(currency) => setTO(currency)}
            selectcurrency={TO}
            amoutdisabled
          />

          <div className="d-grid mt-4">
            <button 
              type="button"
              className="btn btn-success fw-semibold shadow-sm rounded-3"
              onClick={converted}
            >
              Convert {from.toUpperCase()} → {TO.toUpperCase()}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
 
export default App;
