<?php
session_start();
include 'config.php';

$name = $_POST['name'];
$email = $_POST['email'];
$phone = $_POST['phonenumber'];
$country = $_POST['country'];
$people = $_POST['people'];
$hotel = $_POST['hotel'];

//for destinations
$destinations = [];
if (isset($_POST['destinations']) && is_array($_POST['destinations'])) {
    // Collect checked destinations
    $destinations = $_POST['destinations'];

    //if 'other' is selected
    if (in_array('other', $destinations) && !empty($_POST['other-destination'])) {
            // Remove "other" and add the actual destination
            $destinations = array_diff($destinations, ['other']);
            $destinations[] = $_POST['other-destination'];
        }
}
$destinations_string = implode(', ', $destinations);

$data = "SELECT * FROM contact WHERE email = '$email'";
$result = mysqli_query($conn, $data);

if (mysqli_num_rows($result) > 0){
    echo "Email already exists.";
    exit();
}
else{
    $insert = "INSERT INTO contact (username, email, phonenumber, country, hotel, numofpeople, destination) VALUES ('$name', '$email', '$phone', '$country' , '$hotel', '$people', '$destinations_string' )";
    mysqli_query($conn, $insert);
    exit();
}
?>