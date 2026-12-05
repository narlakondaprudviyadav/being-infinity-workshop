const users=[
  {
    "name":"John Doe",
    "gender": "Male",
    "image": "john.png"
  },
  {
    "name": "Jane Smith",
    "gender": "Female",
    "image": "jane.png"
  }
];
var curid=0;
function toggleUser(){
  if(curid===0){
    curid=1;
  }
  else{
    curid=0;
  }
  let un=document.getElementById("user-name");
  let ug=document.getElementById("user-gender");
  let ui=document.getElementById("user-image");
  un.innerText=users[curid].name;
  ug.innerText=users[curid].gender;
  ui.src=users[curid].image;
};
function randomUser(){
    fetch("https://randomuser.me/api")
    .then(function(res){ 
      return res.json()
    })
    .then(function(data){
      let un=document.getElementById("user-name");
      let ug=document.getElementById("user-gender");
      let ui=document.getElementById("user-image");
      un.innerText=data.results[0].name.first+" "+data.results[0].name.last;
      ug.innerText=data.results[0].gender;
      ui.src=data.results[0].picture.large;
      });
};