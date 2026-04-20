<?php
$name = "Alpha Kaisen";
$age = 17;
$grade= 89;


echo "My name is $name, I am $age years old, and I scored $grade% in my exams.<br>";


// grade
 if ($grade >= 90) {
    $letter = 'A';
} elseif ($grade >= 80) {
    $letter = "B";
} elseif ($grade >= 70) {
    $letter = "C";
} elseif ($grade >= 60) {
    $letter = "D";
} elseif ($grade <= 60) {
    $letter = "F";
}
echo "My Grade is $letter";
// Functions Activity Work
     // qns 1
     function Fullname ($name = "Alpha, Kaisen"); {
        echo "Am, $name! <br>"
     } 
?>