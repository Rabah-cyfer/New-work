
<?php
# conditional statements
# if, else, elseif
$age = 34;
$status = ($age >= 18) ? "Adult" : "Minor";
echo "You are an $status.<br>";


# switch statement
# best used when you have multiple conditions to check against a single variable
$day = "Monday";
switch ($day) {
    case "Monday":
        echo " Start of the week.";
        break;
    case "Friday":
        echo "Almost the weekend.";
        break;
    case "Saturday":
        echo "It's the weekend!";
        break;
    default:
        echo "Invalid day.";
}


# loops
# for loop
for ($i = 1; $i <= 5; $i++) {
    echo "The value of i is: $i <br>";
}
# while loop
$count = 1;
while ($count <= 5) {
    echo "The count is: $count <br>";
    $count++;
}
# do-while loop
$num = 10;
do {
    echo "The number is: $num <br>";
    $num++;
} while ($num <= 15);
$num = 10;

do {
    echo "The number is: $num <br>";
    $num--;
} while ($num >= 5);

# foreach loop
# best used to iterate over arrays and collections
$fruits = ["Apple", "Banana", "Cherry"];
foreach ($fruits as $fruit) {
    echo "I like $fruit <br>";
}

# for associative arrays (key-value pairs)
$student = [
    "name" => "Alice",
    "age" => 22,
    "city" => "New York"
];
foreach ($student as $key => $value) {
    echo "$key: $value <br>";
}

# break and continue
# break exits the loop entirely.
for ($i = 1; $i <= 10; $i++) {
    if ($i == 5) {
        break; // exits the loop when i is 5
    }
    echo "The value of i is: $i <br>";
}
# continue skips the current iteration and moves to the next one.
for ($i = 1; $i <= 10; $i++) {
    if ($i % 2 == 0) {
        continue; // skips even numbers
    }
    echo "The value of i is: $i <br>";
}

# nested loops
# loops inside loops useful for tables, grids, or multi-dimensional arrays
for ($row = 1; $row <= 3; $row++) {
    for ($col = 1; $col <= 3; $col++) {
        echo "row: $row, col: $col; <br>";   OR
        echo "row: $col) &nbsq; ;";  // $nbsq; is a non- breaking space for formatting
    }
    echo "<br>"; // new line after each row
}

/* print numbers 1 to 30 but, 
- for multiple of 3 print " Fizz"
- for multiple of 5 print " Buzz"
print "FizzBuzz" for multiples of both 3 and 5
*/
/* use nested loops to print a 10x10 multiplication table */


?>
