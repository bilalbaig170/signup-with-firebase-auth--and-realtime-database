function logIn(){
    let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;


  if(email == "" && password == ""){
    alert("please enter email and password")
  }

  else{
    const auth = firebase.auth();
    auth.signInWithEmailAndPassword(email,password).then((data)=>{
        console.log(data.user.uid)
    })
    .catch((err)=>{
        alert(err.massage)
    })
  }
}