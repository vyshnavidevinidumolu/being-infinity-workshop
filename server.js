const express =require("express");
const app=express();
const port=process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));
var users=[
    {
        "id":1,
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "id":2,
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var nextId=3;

function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(Number(users[i].id)===id){
            return i;
        }
    }
    return -1;
}
app.get("/api/users",function(req,res){
    return res.status(200).json(users);
})
app.get("/api/users/randomuser",function(req,res){
    if(users.length===0){
        return res.status(404).json({
            "message":"No users found"
        });

    }
    var randomIndex=Math.floor(Math.random()*users.length);
    return res.status(200).json(users[randomIndex]);
})
app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var user=findIndex(id);
    if(user===-1){
        return res.status(404).json({error:"User not found with id:"+id});
    }
    return res.status(200).json(users[user]);
})
app.get("/api/users/randomuser",function(req,res){
    if(users.length===0){
        return res.status(404).json({
            "message":"No users found"
        });

    }
    var randomIndex=Math.floor(Math.random()*users.length);
    return res.status(200).json(users[randomIndex]);
})
app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({error:"At least Name and gender are required to create a new user"});
    }
    var newUser={
        "id":nextId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
    }
    // var user=req.body;
    // user.id=nextId++;
    users.push(newUser);
    return res.status(201).json({
        "message":"User created successfully",
        "user":newUser
    });
})
app.patch("/api/users/:id",function(req,res){
     var id=Number(req.params.id);
     var user=findIndex(id);
     var newUser={

        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image
     }
       if(user==-1){
        return res.status(404).json({
            "message":"User not found"
        });
       }
       if(req.body.name){
        users[user].name=req.body.name;
       }
       if(req.body.gender){
        users[user].gender=req.body.gender;
       }
       if(req.body.image){
        users[index].image=req.body.image;
       }
       return res.status(200).json({
        "message":"User updated successfully",
        "user":users[user]
       })

})
app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var user=findIndex(id);
    if(user===-1){
        return res.status(404).json({
            "message":"User not found"
        });
    }
    users.splice(user, 1);
    return res.status(200).json({
        "message":"User deleted successfully"
    });
});
app.listen(port,function(){
    console.log("Server is running on : http://localhost:"+port)
})