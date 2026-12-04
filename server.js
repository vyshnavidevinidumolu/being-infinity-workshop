const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());

app.use(express.static("frontend"));

var users=[
    {
        "id":1,
        "name":"john",
        "gender":"male",
        "image":"john.png"
    },
    {   
        "id":2, 
        "name":"jane",
        "gender":"female",
        "image":"jane.png"
    }
]

var nexId=3;

function findid(id){
    for(var i=0;i<users.length;i++){
        if(Number(users[i].id) === id){
            return i;
        }
    }
  return -1;
}

app.get("/api/users",function(req,res){
    return res.status(200).json(users);
})

app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findid(id);
    if(index==-1){
        return res.status(404).json({"message":"user not found with id "+id});
    }
    return res.status(200).json(users[index]);
})

app.post("/api/users",function(req,res)
{
    if(!req.body.name || !req.body.gender )
        {
        return res.status(400).json({"message":"name and gender are mandatory to create a user"});
    }
    var newUsers=
    {
        "id":nexId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image,
    }
    users.push(newUsers);
    return res.status(201).json({"message":"new user created", "createdUser":newUsers});  
        })


app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findid(id);
    if(index==-1){
        return res.status(404).json({"message":"user not found with id "+id});
    }
    var newUsers=
    {
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    return res.status(200).json({"message":"user updated successfully", "updatedUser":users[index]});    

})
app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findid(id);
    if(index==-1){
        return res.status(404).json({"message":"user not found with id "+id});
    }
    users.splice(index,1);
    return res.status(200).json({"message":"user deleted successfully"});
})


app.listen(port,function()
{
    console.log("Server is running on : http://localhost:"+port)
})