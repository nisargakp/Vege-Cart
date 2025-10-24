let myform=document.querySelector('form')
console.log(myform);

myform.onsubmit=(e)=>{
    e.preventDefault()
    console.log("my Form")

    let inputbox=document.querySelectorAll('input')
    console.log(inputbox)

    let formData={};
    inputbox.forEach((input)=>{
        if(input.type === "radio"){
            if(input.checked === true){
                formData[input.name]=input.value

            }
        }
        else{
            formData[input.name]=input.value
        }
        

    });
    console.log(formData)

    let jsonobj=JSON.stringify(formData);
    console.log(jsonobj);

    localStorage.setItem("A13UserData", jsonobj)

    alert("User Registration Success")

    window.location.href="./login.html"
}

