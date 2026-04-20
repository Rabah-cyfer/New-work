<?php
	echo "Hello world!";
	$name = "John Doe";
	$age = 30;
	$price = 19.99;
	$isstudent = true;

	echo gettype($name) . "<br>"; // string

	echo $age . "<br>"; // integer
	echo $price . "<br>"; // double
	echo $isstudent . "<br>"; // boolean

	echo "My name is " . $name . " and I am " . $age . " years old.<br>";
	echo "The price of sugar is $" . $price . ".<br>";

	// This is a single line comment
	# This is another single line comment
	/* This is a multi-line comment
 that spans multiple lines
 
 */
# operators
$a = 10;
$b = 5;
echo $a + $b . "<br>"; // addition
echo $a - $b . "<br>"; // subtraction
echo $a * $b . "<br>"; // multiplication
echo $a / $b . "<br>"; // division
echo $a % $b . "<br>"; // modulus

$x = 10;
echo $x += 5 . "<br>"; //  equivalent to $x = $x + 5
echo $x -= 3 . "<br>"; // equivalent to $x = $x - 3
echo $x *= 2 . "<br>"; // equivalent to $x = $x * 2
echo $x /= 4 . "<br>"; // equivalent to $x = $x / 4
echo $x %= 3 . "<br>"; // equivalent to $x = $x % 3


# comparison 
echo var_dump(5 == "5") . "<br>";
echo var_dump(5 === "5") . "<br>";
echo var_dump(5 != "5") . "<br>";
echo var_dump(5 !== "5") . "<br>";
echo var_dump(5 > 3) . "<br>";
echo var_dump(5 < 3) . "<br>";
echo var_dump(5 >= 5) . "<br>";

# build a php page that;
# stores a student's name, age, and grade in variables
# displays a sentence like "My name is John Doe, I am 20 years old, and  I scored 88%."
# displays a sentence like " My name is [name], I am [age] years old, and I scored [grade]%."
# calculates and displays the grade as a letter grade (A, B, C, D, F) based on the percentage score using comparison.

?>