import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { APIUrl, handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';
import ExpensesTable from './ExpensesTable';
import ExpenseTrackerForm from './ExpenseTrackerForm';
import ExpenseDetails from './ExpenseDetails';

function Home() {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [expenses,setExpenses]=useState([]);
    const [ExpenseAmt, setExpenseAmt]=useState(0);
    const [incomeAmt, setIncomeAmt]=useState(0);
    
    const navigate = useNavigate();
    useEffect(() => {
        setLoggedInUser(localStorage.getItem('loggedInUser'))
    }, [])

    // made useffect hook that update firstly and update like add or delete then call this useeffect


       const handleLogout = (e) => {
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        handleSuccess('User Loggedout');
        setTimeout(() => {
            navigate('/login');
        }, 1000)
    }

    useEffect(()=>{
// extract amount from expense info
const amounts=expenses.map((item)=> item.amount);
console.log(amounts);

const income=amounts.filter(item=>item > 0).reduce((acc,item) => (acc+=item),0);
console.log('income',income);

// -5000 * -1=5000//to show expense as positive
const exp=amounts.filter(item=>item < 0).reduce((acc,item) => (acc+=item),0) *-1 ;
console.log('exp',exp);

setIncomeAmt(income);
setExpenseAmt(exp);
    },[expenses])
  
        // passing expenseId as a req param
    const handleDeleteExpense= async (expenseId)=>
        {
        try {
            const url = `${APIUrl}/expenses/${expenseId}`;
            const headers = {
                headers: {
                    'Authorization': localStorage.getItem('token'),
                    'Content-Type': 'application/json'
                },
                method: 'DELETE',
                
            }
            const response = await fetch(url, headers);
            // if token get expired or unauthorized
            if(response.status===403)
            {  
                localStorage.removeItem('token')
                navigate('/login');
                return;
            }
            const result = await response.json();
            console.log(result.data);
            setExpenses(result.data);
            handleSuccess(result.message);
        } catch (err) {
            handleError(err);
        }
    }

 
    const fetchExpenses = async () => {
        try {
            const url = `${APIUrl}/expenses`;
            const headers = {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            }
            const response = await fetch(url, headers);
            // if token get expired or unauthorized
            if(response.status===403)
            {  
                localStorage.removeItem('token');
                navigate('/login');
                return;
            }
            const result = await response.json();
            console.log(result.data);
            setExpenses(result.data);
        } catch (err) {
            handleError(err);
        }
    }
    // useEffect(() => {
    //     fetchExpenses();
    // }, [])


    
    const addExpenses = async (data) => {
        try {
            const url = `${APIUrl}/expenses`;
            const headers = {
                headers: {
                    'Authorization': localStorage.getItem('token'),
                    'Content-Type': 'application/json'
                },
                method: 'POST',
                body: JSON.stringify(data)
            }
            const response = await fetch(url, headers);
            // if token get expired or unauthorized
            if(response.status===403)
            { localStorage.removeItem('token');
                navigate('/login');
                return;
            }
            const result = await response.json();
            console.log(result.data);
            setExpenses(result.data);
            handleSuccess(result.message);
        } catch (err) {
            handleError(err);
        }
    }
   useEffect(() => {
        fetchExpenses()
    }, [])


    return (
        <div>
            <button className="logout-button" onClick={handleLogout}>Logout</button>
        <div className='user-section'>
            <h1>Welcome {loggedInUser}</h1>
            
            </div>
            <ExpenseDetails incomeAmt={incomeAmt} ExpenseAmt={ExpenseAmt}/>
            <ExpenseTrackerForm  addExpenses={addExpenses}/>
            <ExpensesTable expenses={expenses} handleDeleteExpense={handleDeleteExpense}/>
            
            <ToastContainer />
        </div>
    )
}

export default Home