
let regexTester = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
let uid;
// firebase.auth().onAuthStateChanged((user)=>{
//     if(user){
//           uid = user.uid;
//           window.location.href = "dashboard.html"
//     }
// });
 function  signUp(e){
     e.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let age = document.getElementById("age").value;
    let number = document.getElementById("number").value;
    if(regexTester.test(password) == true){
        const auth = firebase.auth();
        auth.createUserWithEmailAndPassword(email,password)
        .then(async(userData)=>{
            uid = userData.user.uid;
             const database = firebase.database();
            let user = {
            name:name,
            age:age,
            email:email,
            password:password,
            phone:number,
         }
         await database.ref(`users/${uid}`).set(user);
         window.location.href = "login.html";
        })
    }
}