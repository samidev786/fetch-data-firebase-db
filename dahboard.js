firebase.auth().onAuthStateChanged((user)=>{
    if(user){
       let uid = user.uid;
       const database = firebase.database();
       database.ref("users/"+uid).once("value") // access data from specific address of database
       .then((copiedData)=>{  //once method return copy of data which we were trying to access 
        let UserObj = copiedData.val();  // val method convert copied data to usable js object
        let name = UserObj.name;
        let email = UserObj.email;
        let password = UserObj.password;
        let age = UserObj.age;
        let phone = UserObj.phone;

    let nameInput = document.getElementById("name");
    let emailInput = document.getElementById("email");
    let passwordInput = document.getElementById("password");
    let ageInput = document.getElementById("age");
    let numberInput = document.getElementById("number");

    nameInput.innerText = name;
    emailInput.innerText = email;
    passwordInput.innerText = password;
    ageInput.innerText = age;
    numberInput.innerText = phone;
       })
    }
    else{
        window.location.href = "signUp.html"
    }
});