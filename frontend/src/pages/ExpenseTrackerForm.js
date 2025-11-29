
import { handleError } from '../utils';
import React, { useState } from 'react';

function ExpenseTrackerForm({addExpenses}) {
 
     const[expenseInfo,setExpenseInfo]=useState({text:'',amount: ''});

      const handleChange = (e) => {
        const { name, value } = e.target;
        console.log(name, value);
        const copyExpenseInfo = { ...expenseInfo };
        copyExpenseInfo[name] = value;
        setExpenseInfo(copyExpenseInfo);
    }

    const handleExpense=(e)=>
    {
        // prevent refresh
        e.preventDefault();
      console.log(expenseInfo);
    //   extract info
      const {text,amount}=expenseInfo;
      if(!text || !amount){
        handleError('Please add Expense Details');
        return;
      }
      setTimeout(()=> {
        setExpenseInfo({text:'', amount: ''})
      }, 1000)
      addExpenses(expenseInfo);
      setExpenseInfo({amount:'',text:''})
    }

  return (
     <div className='container'>
                <h1 className='formtitle'>Expense Tracker</h1>
                <form onSubmit={handleExpense}>
                    <div>
                        <label className="expensedesc"htmlFor='text'>Expense Description</label>
                        <input
                            onChange={handleChange}
                            type='text'
                            name='text'
                            placeholder='Enter your Expense Description...'
                            value={expenseInfo.text}
                        />
                    </div>
                    <div>
                        <label className="amtdesc" htmlFor='amount'>Amount</label>
                        <input
                            onChange={handleChange}
                            type='number'
                            name='amount'
                            placeholder='Enter your amount, Expense(-ve) Income (+ve)...'
                            value={expenseInfo.amount}
                        />
                    </div>
                    <button type='submit'>Add Expense</button>
                    
                </form>
               
            </div>
        )
  
}

export default ExpenseTrackerForm