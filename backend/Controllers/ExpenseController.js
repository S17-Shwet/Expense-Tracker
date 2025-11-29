const UserModel = require("../Models/User");

const addExpenses= async (req,res)=>
{
   const body=req.body;
   const {_id}=req.user;

   try {
    
    const userData=await UserModel.findByIdAndUpdate(_id,
        {
            $push: {expenses:req.body}
        },
        {new:true} //for returning the updated documents
    );
    return res.status(200).json({
        message: "Expense Added successfully",
        success: true,
        data: userData?.expenses
    });

    
   } catch (err) {
    return res.status(500).json({
        message: "Something went wrong",
        error:err,
        success: false

    })
   }
}

const fetchExpenses= async (req,res)=>
{
    //  const body=req.body;
   const {_id}=req.user;
   console.log(_id,req.body);
   

   try {
    
    const userData=await UserModel.findById(_id).select('expenses');
    return res.status(200).json({
        message: "Fetched Expense successfully",
        success: true,
        data: userData?.expenses
    });
   } catch (err) {
    return res.status(500).json({
        message: "Something went wrong",
        error:err,
        success: false

    })
   }
}

const deleteExpenses=async (req,res)=>
{  
    // no require of body here
    //  const body=req.body;
   const {_id}=req.user;
   const {expenseId} =req.params.expenseId;
// findByIdAndUpdate is used when pulled data from fetched data and want to delete then only particular data is deleted and prev array of prev fetched data is maintained 
   try {
    
    const userData=await UserModel.findByIdAndUpdate(_id,
        {
            // pulling data that want to delete
            $pull: {expenses: {_id: expenseId}}
        },
        {new:true} //for returning the updated documents
    );
    return res.status(200).json({
        message: "Expense Deleted successfully",
        success: true,
        data: userData?.expenses
    });

    
   } catch (err) {
    return res.status(500).json({
        message: "Something went wrong",
        error:err,
        success: false

    })
   }
}

module.exports={
    addExpenses,
    fetchExpenses,
    deleteExpenses
}