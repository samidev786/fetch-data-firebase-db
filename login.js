


// firebase.auth().onAuthStateChanged((user)=>{
//     if(user){
//         window.location.href = "dashboard.html";
//     }
// });
function login(e){
    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
        const auth = firebase.auth();
        auth.signInWithEmailAndPassword(email,password)
        .then(()=>{
            window.location.href = "dashboard.html"
        })
    }
