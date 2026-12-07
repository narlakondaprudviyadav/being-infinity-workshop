const express=require("express");
const app=express();
const port=process.env.PORT || 3000;
app.use(express.static("frontend"));
app.use(express.json());
console.log("I am in server.js");
const users=[
  {
    "id":1,
    "name":"John Doe",
    "gender": "Male",
    "image": "john.png"
  },
  {
    "id":2,
    "name": "Jane Smith",
    "gender": "Female",
    "image": "jane.png"
  }
];
var newid=3;
app.get("/api/users",function(req,res){
  if(users.length==0){
    return res.status(200).json(
      {message:"No users found"}
    );
  }
  res.status(200).json(users);
});

function findIndex(id){
  for(var i=0;i<users.length;i++){
    if(users[i].id==id){
      return i;
    }
  }
  return -1;
}


app.get("/api/users/randomuser", function(req, res) {

  if (users.length == 0) {
    return res.status(404).json({
      message: "No users found"
    });
  }
  var randomIndex = Math.floor(Math.random() * users.length);

  return res.status(200).json(
    users[randomIndex]
  );

});


app.get("/api/users/:id",function(req,res){
  var id=Number(req.params.id);
  var index=findIndex(id);
  if(index==-1){
    return  res.status(404).json({
      message:"User not found"
    });
  }
  return res.status(200).json(users[index]);

});
app.post("/api/users",function(req,res){

  if(!req.body.name){
    return res.status(400).json({
      message:"Name is required"
    });
  }
  if(!req.body.gender){
    return res.status(400).json({
      message:"Gender is required"
    });
  }
  if(!req.body.image){
    return res.status(400).json({
      message:"Image is required"
    });
  }

  const newUser={
    "id":newid++,
    "name":req.body.name,
    "gender":req.body.gender,
    "image":req.body.image
  }
  users.push(newUser);
  return res.status(201).json({
    message:"User added successfully",
    newUser
  })
});

app.patch("/api/users/:id",function(req,res){
  var id=Number(req.params.id);
  var index=findIndex(id);
  if(index==-1){
    return res.status(404).json({
      message:"User not found"
    });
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
  return res.status(200).json({
    message:"User updated successfully",
    user:users[index]
  });
})

app.delete("/api/users/:id",function(req,res){
  var id=Number(req.params.id);
  var index=findIndex(id);
  if(index==-1){
    return res.status(404).json({
      message:"User not found"
    });
  }
  res.status(200).json({
    message:"User deleted successfully",
    user:users[index]
    
  });
  users.splice(index,1);
})



app.listen(port,function(){
  console.log("Server is running on port: http://localhost:"+port);
});