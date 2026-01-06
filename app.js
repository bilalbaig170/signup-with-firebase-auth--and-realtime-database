


function signUp() {
  event.preventDefault();

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let name = document.getElementById("name").value;
  let number = document.getElementById("number").value;
  let age = document.getElementById("age").value;


  var passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/


  if (email == "" && password == "") {
    alert("Enter Email and Password")
  }
  else if (email.toString().includes("@") == false) {
    alert("Please Enter Correct Email")
  }
  else if (password.length < 8) {
    alert("Password must contain 8 characters")
  }
  else if (passwordRegex.test(password) == false) {
    alert("please type strong password")
  }
  else {
    const auth = firebase.auth();
    const db = firebase.database();
    auth.createUserWithEmailAndPassword(email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        const db = firebase.database();

        console.log("UID:", user.uid);

        const userObject = {
          name,
          email,
          age,
          number
        };

        db.ref("Users/" + user.uid)
          .push(userObject)
          .then(() => {
            console.log("✅ Data successfully saved to DB");
            alert("Signup + Data Saved");
          })
          .catch((err) => {
            console.error("❌ DB Error:", err);
            alert("DB Error: " + err.message);
          });
      })
  }
}
