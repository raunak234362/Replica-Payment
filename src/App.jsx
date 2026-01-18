import React from 'react'
import './App.css'

function App() {


  return (
    <>
      <div className=' min-h-screen flex flex-col items-center justify-center text-gray-800 '>


        <div className='flex flex-col text-left text-white mb-4'>
          Paying to
          <br />
          <span className='text-orange-500'>Homefood</span>
        </div>
        <div className='bg-white rounded-lg p-4 z-50'>
          <div className='text-left'>

            <h2 className='font-bold text-2xl'>Hi Prasad Naik,</h2>
            <h4>9999999999</h4>
          </div>
          <hr className='space-y-5' />
          <div className='flex justify-between items-center m-4 gap-5'>

            <p className='text-gray-500 font-semibold'>Order Order12312 orderNumber</p>
            <span className='text-xs'>View Order</span>

          </div>

          <div>
            <div className='flex justify-between m-4 gap-5'>

              <p>Order Value</p>
              <span>₹ 5,00,000</span>
            </div>
            <div className='flex justify-between m-4 gap-5 ttext-xs'>

              <p>Discount</p>
              <span>₹ 20000</span>
            </div>
          </div>
          <div className='w-full bg-red-400/50 right-0 rounded-l-xl flex items-end justify-end m-4 gap-5 p-2 text-xs'>
            Total saving of 0.4% on this order
          </div>
          <hr />
          <div className='flex justify-between m-4 gap-5 font-bold'>
            <p>Payable Amount</p>
            <span>₹ 4,98,000.00</span>
          </div>


        </div>
        <div className='py-16 bg-yellow-50 w-xl rounded-lg p-4 -mt-8 text-left text-gray-800'>
          <p>Select Payment Method</p>
          <div className='flex flex-col gap-5'>
            <PaymentOption icon="upi" label="UPI" />
            <PaymentOption icon="wallet" label="Wallet" />
          </div>
          <p className='mt-10 text-center'>Powered by <span className='font-bold text-2xl'>SWIFT</span><span className='text-2xl'>PAY</span></p>
        </div>

      </div>



    </>
  )
}

function PaymentOption({ icon, label }) {
  return (
    <div className='flex items-center justify-between p-4 border rounded-xl cursor-pointer hover:bg-gray-50'>
      <div className='flex items-center gap-3'>
        {icon === "upi" && (
          <img src="/upi.png" alt="upi" className='w-8 h-8' />
        )}
        {icon === "wallet" && (
          <img src="/wallet.png" alt="wallet" className='w-8 h-8' />
        )}
        <span className='font-medium'>{label}</span>
      </div>
    </div>
  )
}

export default App
