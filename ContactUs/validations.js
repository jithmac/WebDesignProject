
function doValidateForm1(event) {

    let name = document.forms["form1"]["name"].value;
    let email = document.forms["form1"]["email"].value;
    let phoneNum = document.forms["form1"]["phonenumber"].value;

    if (name == "") {
        alert ("Enter the name!");
        event.preventDefault();
    }

    if (email == "") {
        alert ("Please Enter the Email.");
        event.preventDefault();
    }
    
    if (phoneNum == "" || phoneNum.length !== 10){
        alert ("Please Enter a Valid Phone NUmber.");
        event.preventDefault();
    }
}

document.forms["form1"].addEventListener("submit", doValidateForm1);
