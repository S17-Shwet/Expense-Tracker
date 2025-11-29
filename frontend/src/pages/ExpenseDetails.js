import React from 'react'

function ExpenseDetails({incomeAmt,ExpenseAmt}) {

    localStorage.getItem('incomeAmt,ExpenseAmt',incomeAmt,ExpenseAmt)
  return (
   <div>
     <div className='
     balance-container'>
      Your Balance is ₹ {incomeAmt - ExpenseAmt}
    </div>
    <div className='amounts-container'>
        <div className="income-item">
        <span className="label"> Income :</span>
    <span className="value income-amount">₹{incomeAmt}</span>
  </div>
  <div className="expense-item">
    <span className="label">Expense :</span>
    <span className="value expense-amount">₹{ExpenseAmt}</span>
  </div>
    </div>
   </div>

  )
}

export default ExpenseDetails