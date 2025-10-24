let myform=document.querySelector('form')
console.log(myform)

myform.addEventListener('submit',(e)=>{
    e.preventDefault();
    console.log("Form Submited")

    let input=document.querySelectorAll('input')
    console.log(input)

    let email=input[0].value;
    let password=input[1].value;
    console.log(email, password, "User EnteredData");

    let storedData=JSON.parse(localStorage.getItem('A13UserData'))
    console.log(storedData, "LocalStorage data");

    if(storedData){
        if(email===storedData.Email && password===storedData.Password){
            alert("Login Scuccessful")
            window.location.href="./homePage.html"
        }
        else{
            alert("Mismatch Data")
        }
    }
})