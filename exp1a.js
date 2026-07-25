
const express =require('express');
const app =express();
app.get('/',(req,res)=>{
    res.send('welcome to home page!');
});
app.get('/user/:userId',(req,res)=> {
     const userId=req.params.userId;
     res.send('userId:'+userId);
});
app.get('/search',(req,res)=> {
    const term=req.query.term;
const UserId= req.query.UserId;

    if(term)    {
        res.send('you searched for:' +term);

}
else if(userId){
    res.send('you searched for:' +userId);
}
else{
    res.send('you did not search for anything');
}
})
app.listen(3000,()=>{
    console.log('server running at http://localhost:3000');
});