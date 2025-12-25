import React, { useState } from "react";
import  InputBox  from "./components/index.js";
import useCurrencyInfo from "./hooks/useCurrencyInfo.js";

export function NavBar() {
  return (
    <div className="container-fluid" >
      <div className="container bg-light rounded-bottom-5 shadow-lg " style={{height:'60px',paddingTop:'12px'}}> 
          <h3 className="text-center ">Currency Converter</h3>
      </div>
    </div>
  );
}
export default function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [calculatedAmount, setCalculatedAmount] = useState("");
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  
  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);
 const swap = () => {
 const temp=from;
    setFrom(to);
    setTo(temp); 
    setAmount(calculatedAmount)
    setCalculatedAmount(amount)
   
  }
  const calculateAmount = () => {
    if (!currencyInfo[to]) return;
    if( amount==="")
      { 
        alert("Please enter amount to convert");
        setCalculatedAmount("");
        return;
      } 
    else
    setCalculatedAmount(Number(amount) * currencyInfo[to]);
  }
  return (


    <>

   <div className="container-fluid  vh-100 "> 
     {/* <h2 className="text-center pt-3 "  id="currencyConverter"> Currency Converter</h2> */}
      <div className="container position-relative d-flex justify-content-center " style={{top: '10%'}}>
        <form onSubmit={(e) => {
          e.preventDefault();
          calculateAmount();
        }} className=" d-flex flex-column justify-content-center align-items-center 
                position-relative gap-3 shadow-lg py-4 rounded-4 px-4 mx-auto responsive" style={{backgroundColor: 'rgba(255, 255, 255, 0.85)',}}>
          <InputBox
            label='From'
             amount={amount}
             currencyOptions={options}
             onCurrencyChange={(currency)=>setFrom(currency)}
             selectCurrency={from}
             onAmountChange={(amount)=>setAmount(amount)}
             
          />
          <span className=" btn btn-primary px-2 py-1 position-absolute rounded-3 text-white" style={{marginBottom: '55px'}} onClick={swap}>SWAP</span>
          <InputBox
            label='To'
            amount={calculatedAmount}
            currencyOptions={options}
            onCurrencyChange={(currency)=>setTo(currency)}
            selectCurrency={to}
           amountDisabled={true}
          />
          <button type="submit" className="btn btn-primary">Convert {from.toUpperCase()} to {to.toUpperCase()}</button>

        </form>
      </div>
   </div>
    </>
  )
}