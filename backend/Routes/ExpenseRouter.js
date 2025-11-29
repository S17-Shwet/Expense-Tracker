const { fetchExpenses, addExpenses, deleteExpenses } = require('../Controllers/ExpenseController');
const express=require('express')
const router = (express).Router();


// fetch all the expenses of user based on user-id
router.get('/',fetchExpenses);

// add expenses
router.post('/',addExpenses);

// delete expense
router.delete('/:expenseId',deleteExpenses);


module.exports=router;