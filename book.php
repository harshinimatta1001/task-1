
<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name = trim($_POST["name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $service = $_POST["service"] ?? "";
    $date = $_POST["date"] ?? "";
    $address = trim($_POST["address"] ?? "");

    $allowed = ["cleaning", "plumbing", "electrical"];

    if (
        $name == "" ||
        !filter_var($email, FILTER_VALIDATE_EMAIL) ||
        !in_array($service, $allowed) ||
        $address == "" ||
        $date == ""
    ) {
        exit("Invalid booking details.");
    }

    echo "<h1>Booking Successful!</h1>";

    echo "<p>Name: " .
        htmlspecialchars($name) . "</p>";

    echo "<p>Email: " .
        htmlspecialchars($email) . "</p>";

    echo "<p>Service: " .
        htmlspecialchars($service) . "</p>";

    echo "<p>Date: " .
        htmlspecialchars($date) . "</p>";

    echo "<p>Thank you for booking with QuickServe.</p>";

} else {

    echo "Please submit the booking form.";

}
?>
