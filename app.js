document.writeln("<h2> JS ASSIGNMENT NO 3 </h2>")
// chapter 26-30
document.writeln("<h4> CHAPTER 26-30 </h4>")
// Q1
var a = +prompt("Enter positive integer :");
var round = Math.round(a);
var floor = Math.floor(a);
var ceil = Math.ceil(a);
document.writeln("Number = " + a + "<br>");
document.writeln("Roundoff Value = " + round + "<br>");
document.writeln("Floor Value = " + floor + "<br>");
document.writeln("Ceil Value = " + ceil + "<br><br>");
// Q2
var a = +prompt("Enter negative integer :");
var round = Math.round(a);
var floor = Math.floor(a);
var ceil = Math.ceil(a);
document.writeln("Number = " + a + "<br>");
document.writeln("Roundoff Value = " + round + "<br>");
document.writeln("Floor Value = " + floor + "<br>");
document.writeln("Ceil Value = " + ceil + "<br><br>");
// Q3
var num = +prompt("Enter Absolute value : ")
var sum = Math.abs(num)
document.writeln("The Absolute value of "+num+ " is " +sum+ "<br><br>")
// Q4
var diceValue = Math.floor(Math.random() * 6) + 1;
document.writeln("Dice value = " + diceValue+ "<br><br>");
// Q5
var toss = Math.random();
var coin;
if (toss < 1.5) {
    coin = "Heads";
} else {
    coin = "Tails";
}
document.writeln("Coin toss result = " + coin+"<br><br>");
// Q6
var value = Math.floor(Math.random()*100)+1;
document.writeln("Random value between 1 and 100 is "+value+"<br><br>")
// Q7
var weight = prompt("Enter your weight:");
var kg = parseFloat(weight);
document.writeln("Your weight is: " + kg + " kilograms <br><br>");
Q8
var secret = Math.floor(Math.random()*10)+1
var user = +prompt("Enter Number Between 1 and 10 ; ")
if (secret===user) {
    alert("Congratulations! You won ")
}
else{
    alert("Try again! ")
}
// chapter 31-34
document.writeln("<h4>CHAPTER 31-34 </h4> ")
// Q1
var now = new Date()
document.writeln(now+ "<br><br>")
// Q2
 var months = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
var current = new Date().getMonth()
document.writeln("Current Month : " +months[current]+"<br><br>")
// Q3
var days =["Sat", "Sun", "Mon" ,"Tue" ,"Wed" ,"Thurs" ,"Fri"]
var currentday = new Date().getDay()
document.writeln("Today is : " +days[currentday]+ "<br><br>")
// Q4
var today = new Date().getDay();
if (today === 0 || today === 6) {
    alert("It's Fun day");
} else {
    alert("It's a working day");
}
// Q5
var month = new Date().getMonth();
if (month < 16) {
    alert("First Fifteen Days Of The Month")
} else {
    alert("Last Fifteen Days Of The Month")
}
// Q6
var time = new Date()
var seconds = time.getTime()
var minutes = seconds/1000*60
document.writeln("Current date : "+time+"<br>")
document.writeln("Elapsed miliseconds since January 1,1970 : "+seconds+"<br>")
document.writeln("Elapsed minutes since January 1,1970 : "+minutes+"<br><br>")
// Q7
var time = new Date()
var hours = time.getHours()
if (hours < 12) {
    alert("Its AM!")
} else {
    alert("Its PM!")
}
// Q8
var laterDate = new Date();

laterDate.setFullYear(2020);
laterDate.setMonth(11);  
laterDate.setDate(31);

document.writeln("Later date : " + laterDate+ "<br><br>");
// Q9
var date = new Date()
date.setDate(19)
date.setMonth(5)
date.setFullYear(2015)
var today = new Date()
var days =Math.floor( (today - date)/1000*60*60*24)
document.writeln(days+ " have passed since 1st Ramzan 2015 <br><br> ")
// Q10
var date = new Date()
date.setDate(1)
date.setMonth(0)
date.setFullYear(2015)
var today = new Date()
var reference = Math.floor( (today - date)/1000)
document.writeln(date+ "<br>")
document.writeln(reference+ " seconds have since the beginning of 2015 <br><br>")
// Q11
var obj = new Date();
var hour = obj.getHours();
document.writeln("Current Date: " + obj + "<br>");
obj.setHours(hour + 1);
document.writeln("An hour ahead: " + obj + "<br><br");
// Q12
var current = new Date();
var years = new Date()                  
var reset = years.getFullYear();         
document.writeln("Current date: " + current + "<br>");
years.setFullYear(reset - 100);
document.writeln("100 years back: " + years + "<br><br>");
// Q13
var age = +prompt("Enter Your Age : ")
var Currentyear = new Date().getFullYear()
var birthyear = Currentyear - age
document.writeln("Your Birth Year is : " +birthyear+ "<br><br>")
// Q14
// Customer details
var customerName = prompt("Enter Customer Name:");
var numberOfUnits = +prompt("Enter number of units consumed:");
var chargesPerUnit = +prompt("Enter charges per unit:");
var latePaymentSurcharge = +prompt("Enter late payment surcharge:");
var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", 
"September", "October", "November", "December"];
var currentMonth = monthNames[new Date().getMonth()];

// Calculate amounts
// within due date
var netAmount = numberOfUnits * chargesPerUnit;
// after due date
var grossAmount = netAmount + latePaymentSurcharge;

// Round amounts to 2 decimal places
netAmount =(netAmount).toFixed(2) 
grossAmount =  (grossAmount).toFixed(2) 
chargesPerUnit = (chargesPerUnit).toFixed(2) 
latePaymentSurcharge = (latePaymentSurcharge).toFixed(2) 

// Display the bill
document.writeln("<h2>K-Electric Bill</h2>");
document.writeln("Customer Name: <strong>" + customerName + "</strong><br>");
document.writeln("Month: <strong>" + currentMonth + "</strong><br>");
document.writeln("Number of units: <strong>" + numberOfUnits + "</strong><br>");
document.writeln("Charges per unit: <strong>" + chargesPerUnit + "</strong><br>");
document.writeln("Net Amount Payable (within Due Date): <strong>" + netAmount + "</strong><br>");
document.writeln("Late Payment Surcharge: <strong>" + latePaymentSurcharge + "</strong><br>");
document.writeln("Gross Amount Payable (after Due Date): <strong>" + grossAmount + "</strong><br><br>");
// chapter 38-42
document.writeln("<h4>CHAPTER 38-42</h4>")
// Q1
function power(a,b){
 var num = 1
 if (b>0){
 for (var c = 1; c <= b ; c++) {
    num = num*a;
 }
}
 return num;
}
document.writeln(power(3,2)+ "<br>")
// Q2
function leapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return true;
    } else {
        return false;
    }
}

var leap = +prompt("Enter any year: ");

if (leapYear(leap)) {
    document.writeln(leap + " is a Leap Year.");
} else {
    document.writeln(leap + " is not a Leap Year.<br><br>");
}
// Q3
// peimeter function
function perimeter(a, b, c) {
    return (a + b + c) / 2;
}
// Function  area
function triangleArea(a, b, c) {
    var S = perimeter(a, b, c); 
    var area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
    return area;
}

// sides as input
var a = +prompt("Enter side a: ");
var b = +prompt("Enter side b: ");
var c = +prompt("Enter side c: ");
var area = triangleArea(a, b, c);
document.writeln("Area of the triangle is: " + area.toFixed(2)+"<br><br>");
// Q4
// Function to calculate average
function calculateAverage(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}
// Function to calculate percentage
function calculatePercentage(m1, m2, m3) {
    var totalMarks = 300; 
    var obtainedMarks = m1 + m2 + m3;
    return (obtainedMarks / totalMarks) * 100;
}
// Main function
function mainFunction() {
    // Taking input
    var m1 = +prompt("Enter marks for Subject 1: ");
    var m2 = +prompt("Enter marks for Subject 2: ");
    var m3 = +prompt("Enter marks for Subject 3: ");
    var average = calculateAverage(m1, m2, m3);
    var percentage = calculatePercentage(m1, m2, m3);
    document.writeln("Average marks: " + average.toFixed(2) + "<br>");
    document.writeln("Percentage: " + percentage.toFixed(2) + "% <br>");
}
// call function
mainFunction();
// Q5
//  indexOf function for single character
function indexOf(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i; 
        }
    }
    return -1; 
}
// input str and char
var sentence = prompt("Enter a string: ");
var character = prompt("Enter a single character to find: ");

// Call custom function
var index = indexOf(sentence, character);

if (index !== -1) {
    document.writeln("Character "+character+" found at index " +index+"<br>");
} else {
document.writeln("Character "+character+" is not found <br><br>");
}
// Q6
// Function remove vowels
function removeVowels(sentence) {
     var result = "";
    for (var i = 0; i < sentence.length; i++) {
        // Convert to lowercase 
        var cha = sentence[i].toLowerCase();
        if (cha !== 'a' && cha !== 'e' && cha !== 'i' && cha !== 'o' && cha !== 'u') {
            result = result + sentence[i]; //  non-vowels
        }
    }
    return result;
}
// Input 
var sentence = prompt("Enter a sentence (max 25 characters): ");

// Call function
var noVowels = removeVowels(sentence);
document.writeln("Original sentence: " + sentence + "<br>");
document.writeln("Sentence without vowels: " + noVowels+ "<br>");
// Q7
function Vowel(char) {
    switch (char.toLowerCase()) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            return true;
        default:
            return false;
    }
}
function countVowels(sentence) {
    var pairs = ["ae", "iu","oo"]; // to store vowel pairs
    for (var i = 0; i < sentence.length - 1; i++) {
        if (Vowel(sentence[i]) && Vowel(sentence[i + 1])) {
            pairs.push(sentence[i] + sentence[i + 1]);
        }
    }
    return pairs;
}
var sentence = prompt("Enter a sentence: ");

// Call function
var vowelPairs = countVowels(sentence);

// Display result
if (vowelPairs.length > 0) {
    document.writeln("Consecutive vowel pairs found: " + vowelPairs);
    document.writeln("<br>Total pairs: " + vowelPairs.length+"<br>");
} else {
    document.writeln("No consecutive vowel pairs found.<br>");
}
// Q8
//  km to meters
function toMeters(km) {
    return km * 1000;
}

// km to feet
function toFeet(km) {
    return km * 3280.84;
}
// km to in
function toInches(km) {
    return km * 39370.1; 
}
// km to cm
function toCentimeters(km) {
    return km * 100000; // 
}

// Main function
function mainFunction() {
    var distanceKm = +prompt("Enter the distance between two cities in kilometers: ");

    document.writeln(distanceKm + " km is equal to:<br>");
    document.writeln(toMeters(distanceKm) + " meters<br>");
    document.writeln(toFeet(distanceKm) + " feet<br>");
    document.writeln(toInches(distanceKm) + " inches<br>");
    document.writeln(toCentimeters(distanceKm) + " centimeters<br>");
}

// Call main function
mainFunction();
// Q9
// calculate overtime pay
function calculateOvertime(hoursWorked) {
    var overtimeRate = 12; 
    var overtimeHours = 0;
    if (hoursWorked > 40) {
        overtimeHours = hoursWorked - 40;
    }

    return overtimeHours * overtimeRate;
}

// Main function
function mainFunction() {
    var hoursWorked = +prompt("Enter total hours worked by the employee: ");

    var overtimePay = calculateOvertime(hoursWorked);

    document.writeln("Total hours worked: " + hoursWorked + "<br>");
    document.writeln("Overtime pay: Rs. " + overtimePay+"<br><br>");
}
mainFunction();
// Q10
//  number of notes
function calculateNotes(amount) {
    var notes100 = Math.floor(amount / 100);
    var remaining = amount % 100;

    var notes50 = Math.floor(remaining / 50);
    remaining = remaining % 50;

    var notes10 = Math.floor(remaining / 10);
    remaining = remaining % 10; 

    return {
        notes100: notes100,
        notes50: notes50,
        notes10: notes10,
        leftover: remaining
    };
}
// Main function
function mainFunction() {
    var amount = +prompt("Enter the amount to withdraw (in Rs.): ");

    var result = calculateNotes(amount);

    document.writeln("Amount to withdraw: Rs. " + amount + "<br>");
    document.writeln("100 Rs. notes: " + result.notes100 + "<br>");
    document.writeln("50 Rs. notes: " + result.notes50 + "<br>");
    document.writeln("10 Rs. notes: " + result.notes10 + "<br>");

    if (result.leftover > 0) {
        document.writeln("Remaining amount that cannot be given in these notes: Rs. " + result.leftover + "<br>");
    }
}
// Call main function
mainFunction();

