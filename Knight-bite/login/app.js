let loginpage=(e)=>{
    e.preventDefault()

    let user =e.target[0]
    let pswd=e.target[1]

    let credentials={
        username :"sunil@gmail.com",
        password :'sunil123'

    }
    let userBool=user.value===credentials.username
    let pswdBool=pswd.value===credentials.password
    if( userBool && pswdBool ){
        window.location.href='C:/Users/Sunil/Desktop/Web/css/portfoli/index.html'
    }
    else{
        // console.log("invalid credential")
        user.style.border='solid 2px red'
        pswd.style.border='solid 2px red'
    }
}

let display =document.getElementById('display')
let generatedOTP=(e)=>{
    let randomNum=Math.random()*10000 
    let otp= Math.floor(randomNum);
    (otp>999) ? display.innerText=otp:genearatedOTP()
}
let handleSubmit=(e)=>{
    e.preventDefault()
    let res=document.getElementById('res')
    let inputField=e.target[0]
    if(inputField.value===display.innerText){
        inputField.style.border='solid 2px green'
        res.innerText='Login Success'
        res.style.color='green'
    }
    else{
        inputField.style.border='solid 2px red'
        res.innerText='Invalid '
    }
}