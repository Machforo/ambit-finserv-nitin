<?php

// Set the response headers
header('Content-Type: application/json');

// Retrieve the 'slug' parameter from the GET request
$slug = $_GET['slug'];
//$image = $_GET['image'];
$name = $_GET['name'];

// Define the JSON data
$data = [
    "name" => $name,
    "short_name" => $name,
    "start_url" => $slug,
    "display" => "standalone",
    "background_color" => "#FFFFFF",
    "icons" => [
        [
            //"src" => "https://finvestcards.ambit.co/portal/ui/assets/images/common/logo1.png",
            "src" => "https://finvestcards.ambit.co/business-cards/assets/images/common/logo1.png",
            "sizes" => "512x512",
            "type" => "image/png"
        ]
    ]
];

// Convert the data to JSON
$json = json_encode($data);

// Output the JSON response
echo $json;
