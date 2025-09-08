import React from "react";
import { useState } from "react";
import InputBox from "./components/InputBox.jsx";
import UseCurrencyinfo from "./custom-Hooks/useCurrencyInfo";
import "./App.css";

function App() {
  const [amount, setAmount] = useState();
  // const [lable, setLable] = useState();
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyinfo = UseCurrencyinfo(from);
  const options = Object.keys(currencyinfo);
  console.log(currencyinfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  }

  function convertAmount() {
    setConvertedAmount(amount * currencyinfo[to]);
  }
  
  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/6770775/pexels-photo-6770775.jpeg')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convertAmount();
            }}
          
          >
            <div className="w-full mb-1">
              <InputBox 
              label="From" 
              value={amount}
              amount={amount}
              currencyOptions={options}
              selectedCurrency={from}
              onCurrencyChange={(currency)=>{
                setFrom(currency)
              }}
              onAmountChange={(amount)=>{
                setAmount(amount);
              }}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox 
              label="To"           
              value={convertAmount}
              amount={convertedAmount}
              currencyOptions={options}
              onCurrencyChange={(currency)=>
                setTo(currency)            
              }
              onAmountChange={(amount)=>{
                setConvertedAmount(amount);
              }}
              selectedCurrency={to}
               />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
            >
              Convert {to.toUpperCase()} To {from.toUpperCase()}
               
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
