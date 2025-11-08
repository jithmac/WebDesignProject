
function doValidateSecond(event) {
    
    let name = document.forms["form2"]["name"].value;
    let email = document.forms["form2"]["email"].value;
    let phoneNum = document.forms["form2"]["phonenumber"].value;
    //let hotel = document.forms["form2"]["hotel"].value;
    let people = document.forms["form2"]["numofpeople"].value;
    let date = document.forms["form2"]["date"].value;
    let rooms = document.forms["form2"]["rooms"].value;

    if (name == "") {
        alert ("Enter the name");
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

    /*if (hotel == "") {
        alert ("Please Select a Hotel.");
        event.preventDefault();
    }*/

    if (people == "") {
        alert ("Please Enter the Count.");
        event.preventDefault();
    }

    if (rooms == "") {
        alert ("Please Enter the number of Rooms.");
        event.preventDefault();
    }

    if (date == "") {
        alert ("Please Pick a Date.");
        event.preventDefault();
    }

}

document.forms["form2"].addEventListener("submit", doValidateSecond);