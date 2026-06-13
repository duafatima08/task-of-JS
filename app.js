// chapter#01 alerts tasks //
// alert("Welcome to Javascript!")
// alert("Dua Fatima")
// // 3 different alerts //
// alert("this is first alert")
// alert("this is second alert")
// alert("this is third alert")
// alert("My favorite programming language is CSS")
//  alert("All the tasks are sucessfully uploaded!")


//chapter#02 Variable string task //
// let name = "Duafatima" 
// console.log(name)
// let city =  "karachi"
// console.log(city)
// let a = "bahria college hanif campus" 
// let b = "computer"
// console.log(a, b)
// let c = alert("I am Dua fatima from BCH Welcome to my webpage")
// name = "fatima"
// console.log(name)


//chapter#03 Variable Numbers task //
// let age = 16
// let a = 55
// let b = 45
// let c = a + b
// alert(c)
// let d = a * b
// alert(d)
 
// let ab = 33
// let cd = 44
// let de = 55
// let total = (ab + cd + de) / 3
// alert(total)
// let marks = 450
// let totalamount = 500


//chapter#04 Variables Name legal or llegal//
// legal
// let name = fatimadua
// let favsub = computer
// let b = 500
// let ab = 1000
// let learning = computercourse

// //illegal variables //
// let 2name = dua
// let &&price = 455
// let user-id = itsdua
// let var = 910
// let 579 = amount

//camelcase 
// let firstname = dua
// let lastName = fatima
// let myage = 16

// //snake_case
// let first_name = dua
// let total_marks = 450
// let my_age = 16

// //valid
// let city = karachi
// let price = 300

// // invalid
// let 4city = karachi
// let last-name = fatima


//chapter#o5 mathematics expression familiar operator
// 1. Add two numbers
// let a = 20
// let b = 10
// let add = a + b
// console.log(add)
// // 2. Subtract two numbers
// let subtract = a - b
// console.log(subtract)
// // 3. Multiply two numbers
// let multiply = a * b
// console.log(multiply)
// // 4. Divide two numbers
// let divide = a / b
// console.log(divide)
// // 5. Find remainder using modulus operator
// let remainder = a % b
// console.log(remainder)


//chapter#06 icreement and decrement / mathematics expression unfamiliar operator
// Use increment operator (++)
// let a = 5
// a++
// console.log(a)

// // Use decrement operator (--)
// let b = 10
// b--
// console.log(b)

// // postfix increment
// let x = 3
// let y = x++
// console.log(x)
// console.log(y) 

// // prefix increment
// let m = 7
// let n = ++m
// console.log(m) 
// console.log(n) 

// // Compare increment vs decrement
// let num = 5
// num++
// console.log(num) 
// num--
// console.log(num)


//chapter#o7 Eliminating Ambiguity
//Use parentheses in calculations
// let a = (5 + 3) * 2
// console.log(a)
// let b = (10 - 4) + (6 * 2)
// console.log(b)

// //  Solve mixed operations
// let answer = 5 + 3 * 2
// console.log(answer) 

// //Compare answers with and without parentheses
// let withoutParentheses = 5 + 3 * 2;
// console.log(withoutParentheses);
// let withParentheses = (5 + 3) * 2;
// console.log(withParentheses)

// // Create complex math expressions
// let complex = (10 + 5) * 2 - 8 / 4;
// console.log(complex)

// // Practice operator precedence
// let p1 = 10 + 2 * 3
// console.log(p1);
// let p2 = (10 + 2) * 3
// console.log(p2) 


//chapter#08 concatenating text strings
// Join first and last name
// let firstName = "Dua";
// let lastName = "Fatima";
// let fullName = firstName + " " + lastName;
// console.log(fullName);

// //  Create a welcome message
// let userName = "Dua"
// let message = "Welcome " + userName + "!"
// console.log(message)

// // Concatenate city and country
// let city = "Karachi"
// let country = "Pakistan"
// let location = city + ", " + country
// console.log(location)

// // Add spaces between strings
// let word1 = "JavaScript"
// let word2 = "is"
// let word3 = "hard"
// let sentence = word1 + " " + word2 + " " + word3
// console.log(sentence)

// //  Combine text and numbers
// let age = 18;
// let intro = "My age is " + age
// console.log(intro)
// let marks = 95
// let result = "Your marks are " + marks
// console.log(result)


//chaper#09 prompts
// 1. Ask user for name
// let userName = prompt("Enter your name:")
// console.log(userName)

// // Ask user for age
// let age = prompt("Enter your age:")
// console.log(age)

// // Display prompt value in alert
// let city = prompt("Enter your city:")
// alert("You live in " + city)

// // Ask for favorite color
// let color = prompt("What is your favorite color?")
// console.log(color)

// // Create two prompts and combine results
// let firstName = prompt("Enter first name:")
// let lastName = prompt("Enter last name:")
// let fullName = firstName + " " + lastName
// console.log(fullName)


//chapter#10 
// Check if age is greater than 18
// let age = 20;
// if (age > 18) {
//     console.log("You are an adult");
// }
// // Compare two numbers
// let num1 = 15;
// let num2 = 10;

// if (num1 > num2) {
//     console.log("num1 is greater");
// }

// else if (num2 > num1) {
//     console.log("num2 is greater");
// }
// //  Check password
// let password = "12345";

// if (password === "12345") {
//     console.log("Correct Password");
// }

// else if (password !== "12345") {
//     console.log("Wrong Password");
// }

// // Check if marks are passing
// let marks = 40;
// if (marks >= 33) {
//     console.log("You Passed");
// }

// else if(marks < 33) {
//     console.log("You Failed");
// }

// //  Display messages using conditions
// let temperature = 30;
// if (temperature > 25) {
//     console.log("Weather is hot");
// }
// else if (temperature <= 25) {
//     console.log("Weather is cool");
// }


// chapter#11 Comparison Operators//
//1. Compare two values using ==//
// let a = 10
// let b = 10
// console.log(a == b);  

// //2. Compare values using != //
// let x = 5
// let y = 8
// console.log(x != y); 

// //3. Practice > and < operators //
// let num1 = 20
// let num2 = 15
// console.log(num1 > num2);  
// console.log(num1 < num2);  

// //4. Uses of >= and <=
// let age = 18
// console.log(age >= 18);  
// console.log(age <= 20);

// // 5. Create Comparsion based conditions //
// let marks = 75;
// if (marks >= 50) {
//     console.log("Pass");
// } else {
//     console.log("Fail");
// }


// chapter#12 if else and else if
// 1. Create pass / fail system
// let marks = 65
// if (marks >= 50) {
//     console.log("pass in this subject")
// }
// else if (marks <= 50) {
//     console.log("fail in this subject")
// }

//2. Create grading system 
// let marks = 85
// if (marks >= 90) {
//     console.log("Your grade is A+")
// }
// else if (marks >= 80) {
//     console.log("Your grade is A")
// }
// else if (marks >= 70) {
//     console.log("Your grade is B")
// }
// else if (marks >= 60) {
//     console.log("Your grade is C")
// }
// else {
//     console.log("you are fail")
// }

//3.Compare three numbers //
// let a = 35
// let b = 28
// let c = 45
// if (a >= b && b >= a){
//     console.log("A is largest")
// }
// else if (b >= c && c >= b) {
//     console.log("b is largest")
// }
// else {
//     console.log("C is largest")
// }

//4. Check positive and negative number 
// let num = -8;
// if (num > 0) {
//     console.log("Positive Number");
// } else if (num < 0) {
//     console.log("Negative Number");
// } else {
//     console.log("Zero");
// }

// //5. Age category checker 
// let age = 16
// if (age > 50) {
//     console.log("old")
// }
// else if (age > 20) {
//     console.log("Adult")
// }
// else  {
//     console.log("younger")
// }


// Chapter 13 — Testing Sets of Conditions

// 1 Use && operator

// let age = 20
// let CNIC = true

// if (age >= 18 && CNIC) {
//     console.log("true");
// } else {
//     console.log("false");
// }

// // 2: Use || operator
// let Student = false
// let Teacher = true

// if (Student || Teacher) {
//     console.log("Access Granted");
// } else {
//     console.log("Access Denied");
// }

// //  3 Check username and password
// let username = "admin"
// let password = "12345"

// if (username === "admin" && password === "12345") {
//     console.log("Login Successful");
// } else {
//     console.log("Invalid Username or Password");
// }

// // 4 Create multiple condition checker
// let marks = 85
// let attendance = 90
// if (marks >= 50 && attendance >= 75) {
//     console.log("Pass");
// } else {
//     console.log("Fail");
// }

// //  5 Practice logical operators
// let a = true
// let b = false
// console.log(a && b);
// console.log(a || b);
// console.log(!a);


// Chapter 14 — Nested if Statements
// 1: Create nested age checker
// let age = 20;
// if (age >= 18) {
//     if (age >= 21) {
//         console.log("old");
//     } else {
//         console.log("Adult ");
//     }
// } else {
//     console.log("younger");
// }

// //  2 Create login system
// let username = "admin";
// let password = "12345";
// if (username === "admin") {
//     if (password === "12345") {
//         console.log("Login Successful");
//     } else {
//         console.log("Incorrect Password");
//     }
// } else {
//     console.log("Username Not Found");
// }

// //  3 Create marks and attendance checker
// let marks = 75;
// let attendance = 85;

// if (marks >= 50) {
//     if (attendance >= 75) {
//         console.log("Pass");
//     } else {
//         console.log("Fail Due to Low Attendance");
//     }
// } else {
//     console.log("Fail Due to Low Marks");
// }

// //  4: Use nested conditions with numbers
// let num = 15;

// if (num > 0) {
//     if (num === 0) {
//         console.log("Positive Even Number");
//     } else {
//         console.log("Positive Odd Number");
//     }
// } else {
//     console.log("Number is Zero or Negative");
// }

// //  5 Practice nested if else blocks
// let salary = 60000;
// if (salary >= 50000) {
//     if (salary >= 100000) {
//         console.log("High Salary");
//     } else {
//         console.log("Medium Salary");
//     }
// } else {
//     console.log("Low Salary");
// }


// // Chapter 15 — Arrays
// // 1: Create an array of fruits
// let fruits = ["Apple", "Banana", "Mango", "Orange"]
// console.log(fruits);

// // 2: Display first array item
// let fruitsArray1 = ["Apple", "Banana", "Mango", "Orange"]
// console.log(fruitsArray1[0]);

// // 3: Display last array item
// let fruitsArray2 = ["Apple", "Banana", "Mango", "Orange"]
//  let array2 = fruitsArray2.length-1
// console.log(array2);

// // 4: Store 5 student names in array
// let students = ["Dua", "Manahil", "Sara", "Ayesha", "fiza"]
// console.log(students);

// // 5: Create numeric arrays
// let numbers = [10, 20, 30, 40, 50]
// console.log(numbers);


// Chapter 16 — Arrays Adding and Removing Elements
//  1 Add element using push()
// let fruits = ["Apple", "Banana", "Mango"]
// fruits.push("Orange")
// console.log(fruits);

// //  2 Remove element using pop()
// let fruits1 = ["Apple", "Banana", "Mango", "Orange"]
// fruits1.pop()
// console.log(fruits1);

// //  3 Add element using unshift()
// let fruits2 = ["Banana", "Mango", "Orange"]
// fruits2.unshift("Apple")
// console.log(fruits2);

// //  4 Remove element using shift()
// let fruits3 = ["Apple", "Banana", "Mango", "Orange"]
// fruits3.shift()
// console.log(fruits3);

// // 5 Display updated arrays
// let fruits4 = ["Apple", "Banana", "Mango"]
// fruits4.push("Orange")
// fruits4.unshift("Grapes")
// console.log(fruits4);


// Chapter 17 — Arrays Removing, Inserting and Extracting
//  1: Use splice() to insert values
// let fruits = ["Apple", "Banana", "Orange"]
// fruits.splice(2, 0 , mango ) 
// console.log(fruits);

// // 2 Remove array elements using splice()
// let fruits1 = ["Apple", "Banana", "Mango", "Orange"]
// fruits1.splice(1,1)
// console.log(fruits1);

// //  3 Extract values using slice()
// let fruits2 = ["Apple", "Banana", "Mango", "Orange", "Grapes"]
// let extracted = fruits2.slice(1, 4)
// console.log(extracted);

// //  4: Create partial arrays
// let students = ["Dua", "Sidra", "manahil", "Ayesha", "Fiza"]
// let partialArray = students.slice(0, 3)
// console.log(partialArray);

// //  5 Practice array modifications
// let colors = ["Red", "Blue", "Green"]
// colors.splice(1, 0, "Yellow")  
// colors.splice(3, 1)            
// console.log(colors);


// Chapter 18 — for Loops
// // 1. Print numbers 1 to 10
// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }

// // 2. Print even numbers
// for (let i = 2; i <= 20; i += 2) {
//     console.log(i);
// }

// // 3 Print odd numbers
// for (let i = 1; i <= 20; i += 2) {
//     console.log(i);
// }

// //  4: Print multiplication table
// let number = 5;
// for (let i = 1; i <= 10; i++) {
//     console.log(number + " x " + i + " = " + (number * i));
// }

// // 5: Loop through arrays
// let fruits = ["Apple", "Banana", "Mango", "Orange"];
// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }


// Chapter 19 — for Loops, Flags, Booleans, Array Length, Break, Continue
// //  1: Use break statement
// for (let i = 1; i <= 10; i++) {
//     if (i === 6) {
//         break;
//     }
//     console.log(i);
// }

// // 2: Use continue statement
// for (let i = 1; i <= 10; i++) {
//     if (i === 5) {
//         continue;
//     }
//     console.log(i);
// }

// //  3: Create search using flags
// let fruits = ["Apple", "Banana", "Mango", "Orange"];
// let found = false;
// for (let i = 0; i < fruits.length; i++) {
//     if (fruits[i] === "Mango") {
//         found = true;
//         break;
//     }
// }
// if (found) {
//     console.log("Item Found");
// } else {
//     console.log("Item Not Found");
// }

// //  4: Use array.length in loop
// let students = ["Dua", "sadia", "Sara", "Ayesha"];
// for (let i = 0; i < students.length; i++) {
//     console.log(students[i]);
// }

// //  5: Practice Boolean variables
// let LoggedIn = true;
// if (LoggedIn) {
//     console.log("Welcome User");
// } else {
//     console.log("Please Login");
// }


// Chapter 20 — Nested for Loops

// //  1: Create star pattern
// for (let i = 1; i <= 5; i++) {
//     let stars = "";
//   for (let j = 1; j <= i; j++) {
//         stars += "*";
//     }
//  console.log(stars);
// }

// //  2: Create multiplication tables
// for (let i = 1; i <= 3; i++) {
//     console.log("Table of " + i);

//     for (let j = 1; j <= 10; j++) {
//         console.log(i + " x " + j + " = " + (i * j));
//     }
// }

// // 3: Loop through 2 arrays
// let fruits = ["Apple", "Banana", "Mango"];
// let colors = ["Red", "Yellow", "Green"];
// for (let i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
//  for (let j = 0; j < colors.length; j++) {
//         console.log(colors[j]);
//     }
// }

// // 4: Create nested counting system
// for (let i = 1; i <= 3; i++) {
//     for (let j = 1; j <= 3; j++) {
//         console.log("Outer: " + i + " Inner: " + j);
//     }
// }

// //  5: Practice nested loops
// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 5; j++) {
//         console.log(i + "," + j);
//     }
// }


// Chapter 21 - Changing Case
// 1. Convert String to Uppercase
// let name = "dua fatima" 
// let fullname = name.toUpperCase()
// console.log(fullname);

// // 2. Convert String to Lowercase
// let city = "KARACHI"
// let city2 = city.toLowerCase()
// console.log(city2);

// // 3. Compare Strings After Lowercase
// let str1 = "HELLO"
// let str2 = "hello"

// if (str1.toLowerCase() === str2.toLowerCase()) {
//     console.log("Strings are Equal");
// }
// else {
//     console.log("String are not Equal")
// }

// // 4. Format Usernames
// let username = "DUA123"
// console.log(username.toLowerCase());

// // 5. Practice Case Conversion
// let text = "Business Analytics"
// console.log(text.toUpperCase())
// console.log(text.toLowerCase());


// Chapter 22 - Strings Measuring Length and Extracting Parts
// // 1. Find String Length
// let text1 = "Pakistan"
// let text2 = text1.length
// console.log(text2);

// // 2. Extract First 5 Characters
// let text3 = "Business"
// let text4 = text3.slice(0,5)
// console.log(text4);

// // 3. Extract Last Characters
// let text5 = "Analytics"
// let text6 = text5.slice(-4)
// console.log(text6);

// // 4. Use slice()
// let text7 = "JavaScript"
// let text8 = text7.slice(4,10)
// console.log(text8);

// // 5. Create Username Formatter
// let username = "DUAFATIMA";
// let name = username.toLowerCase()
// console.log(name);


// // Chapter 23 - Finding Segments
// // 1. Find Word Position Using indexOf()
// let text = "I Love JavaScript"
// let txt = text.indexOf("JavaScript")
// console.log(txt);

// // 2. Search Inside Sentence
// let sentence = "Software Engineering is Interesting"
// let sentence2 = sentence.indexOf("Engineering")
// console.log(sentence2)

// // 3. Find Last Occurrence
// let fruit = "apple banana apple"
// let frut = fruit.lastIndexOf("apple")
// console.log(frut)

// // 4. Check if Word Exists
// let msg = "Welcome to VU"
// let message = msg.indexOf("VU")
// if (message !== -1) {
//     console.log("Word Found");
// }
// else{
//     console.log("not found")
// }

// // 5. Create Search Functionality
// let sentence3 = "JavaScript is Easy";
// let searchWord = "Easy";
// if (sentence3.indexOf(searchWord) !== -1) {
//     console.log("Word Found");
// }
// else {
//     console.log("not found")
// }


// // Chapter 24 - Finding a Character at a Location
// // 1. Use charAt()
// let text1 = "Pakistan"
// let text2 = text1.charAt(2)
// console.log(text2);

// // 2. Find First Character
// let text3 = "Business"
// let text4 = text3.charAt(0)
// console.log(text4);

// // 3. Find Last Character
// let text5 = "Analytics"
// let text6 = text5.charAt(text5.length-1) 
// console.log(text6);

// // 4. Loop Through Characters
// let text7 = "Hello";
// for (let i = 0; i < text4.length; i++) {
//     let text8 = text7.charAt(i)
//     console.log(text8);
// }

// // 5. Validate Character Input
// let input = "A"
// let input1 = input.charAt(0)
//     if (input1 >= "A" && input1 <= "Z") {
//     console.log("Uppercase Letter");
// }
// else {
//     console.log("lowerCase Letters")
// } 


// // Chapter 25 - Replacing Characters
// // 1. Replace a Word in Sentence
// let sentence = "I love Java"
// let sentence1 = sentence.replace("Java" , "Javascript")
// console.log(sentence1);

// // 2. Replace Multiple Words
// let text = "cat dog cat" 
// let txt = text.replace("cat", "lion")
// console.log(txt);

// // 3. Use replace()
// let message = "Hello World";
// let msg = message.replace("World", "Pakistan")
// console.log(msg)

// // 4. Replace Spaces with Dashes
// let title = "computer Course";
// let title2 = title.replace("", "-")
// console.log(title2)

// // 5. Create Text Formatter
// let data = "welcome to vu"
// let dta = data.replace("vu", "Virtual University")
// console.log("dta")


// // Chapter 26 - Rounding Numbers
// // 1. Use Math.round()
// let num1 = 4.6
// console.log(Math.round(num1));

// // 2. Use Math.floor()
// let num2 = 4.9
// console.log(Math.floor(num2));

// // 3. Use Math.ceil()
// let num3 = 4.1
// console.log(Math.ceil(num3));

// // 4. Compare Rounding Methods
// let num4 = 7.5;
// console.log(Math.round(num4));
// console.log(Math.floor(num4));
// console.log(Math.ceil(num4));

// // 5. Round Decimal Numbers
// let num5 = 12.78;
// console.log(Math.round(num5));


// // Chapter 27 - Generating Random Numbers
// // 1. Generate Random Number
// let randomNum = Math.random();
// console.log(randomNum);

// // 2. Generate Dice Simulator
// let dice = Math.floor
// let dice1 = Math.random() * 6 + 1;
// console.log(dice1);

// // 3. Generate OTP Code
// let otp = Math.floor
// let otpp = Math.random() * 9000 + 1000;
// console.log(otpp);

// // 4. Create Random Color Picker
// let colorNumber = Math.floor
// let colornum = Math.random() * 5 + 1;
// console.log(colornum);

// // 5. Create Random Password Starter
// let passwordStarter = Math.floor
// let password = Math.random() * 100;
// console.log(password);


// Chapter 28 - Converting Strings to Integers and Decimals
// // 1. Convert String to Integer
// let num1 = "25";
// let num2 = parseInt(num1);
// console.log(num2)

// // 2. Convert Decimal String
// let num3 = "12"
// let num4 = parseFloat(num2)
// console.log(num4)

// // 3. Add Converted Numbers
// let a = "10";
// let b = "20";
// let c = parseInt(a) + parseInt(b)
// console.log(c);

// // 4. Practice parseInt()
// let age = "18"
// let ages = parseInt(age)
// console.log(ages)

// // 5. Practice parseFloat()
// let price = "99.98";
// let finalprice = parseFloat(price)
// console.log(finalprice) 


// // Chapter 29 - Converting Strings to Numbers & Numbers to Strings
// // 1. Convert Number to String
// let num = 100;
// let num1 = String(num)
// console.log(num1)

// // 2. Convert String to Number
// let str = "200" 
// let string = Number(str);
// console.log(string)

// // 3. Combine Number and String
// let age = 20;
// let text = " Years";
// let all = age + text
// console.log(all)

// // 4. Display Converted Data Types
// let value = "50";
// console.log(typeof value);
// console.log(typeof Number(value));

// // 5. Practice Number() Function
// let marks = "85";
// let mark = Number(marks)
// console.log(mark) 


// // Chapter 30 - Controlling Length of Decimals
// // 1. Use toFixed()
// let num1 = 12.4567 
// let num2 = num1.toFixed(2);
// console.log(num2)

// // 2. Round Currency Values
// let price = 99.999 
// let currency = price.toFixed(2)
// console.log(currency)

// // 3. Display Percentages
// let percentage = 85.567
// let percent = percentage.toFixed(1) + "%"
// console.log(percent)

// // 4. Format Decimal Outputs
// let value = 45.67891
// let output = value.toFixed(3)
// console.log(output)

// // 5. Practice Decimal Precision
// let decimal = 7.123456
// let precision = decimal.toFixed(4)
// console.log(precision) 


// // Chapter 31 - Getting Current Date and Time
// // 1. Display Current Date
// let today = new Date();
// console.log(today)

// // 2. Display Current Time
// let now = new Date();
// let nower = now.getHours() + ":" + now.getMinutes() + ":" + now.getSeconds()
// console.log(nower)

// // 3. Show Current Year
// let year = new Date();
// let years = year.getFullYear()
// console.log(years)

// // 4. Show Current Month
// let month = new Date();
// let months = month.getMonth() + 1
// console.log(months)

// // 5. Create Digital Clock
// let clock = new Date();
// let clocks = clock.getHours() + ":" + clock.getMinutes() + ":" + clock.getSeconds()
// console.log(clocks)


// // Chapter 32 - Extracting Parts of the Date and Time
// // 1. Extract Day
// let date = new Date();
// let date1 = date.getDate()
// console.log(date1)

// // 2. Extract Month
// let month = date.getMonth() + 1
// console.log(month)

// // 3. Extract Year
// let year = date.getFullYear()
// console.log(year)

// // 4. Display Formatted Date
// let formateddate = date.getDate() + "/" + (date.getMonth()+1) + "/" + date.getFullYear()
// console.log(formateddate)

// // 5. Build Custom Time Format
// let time = date.getHours() + ":" + date.getMinutes() + ":" + date.getSeconds()
// console.log(time) 


// // Chapter 33 - Specifying a Date and Time
// // 1. Create Custom Date
// let customDate = new Date("December 25, 2026");
// console.log(customDate);

// // 2. Create Birthday Date
// let birthday = new Date("January 1, 2005");
// console.log(birthday);

// // 3. Compare Two Dates
// let date1 = new Date("January 1, 2025");
// let date2 = new Date("January 1, 2026");
// let dates = date1 < date2
// console.log(dates)

// // 4. Set Future Date
// let futureDate = new Date("January 1, 2030");
// console.log(futureDate);

// // 5. Display Event Countdown
// let eventDate = new Date("December 31, 2026");
// let currentDate = new Date();
// let difference = eventDate - currentDate;
// console.log(difference); 


// // Chapter 34 - Changing Elements of a Date and Time
// // 1. Use setDate()
// let date1 = new Date();
// date1.setDate(15);
// console.log(date1);

// // 2. Use setMonth()
// let date2 = new Date();
// date2.setMonth(11);
// console.log(date2);

// // 3. Use setFullYear()
// let date3 = new Date();
// date3.setFullYear(2030);
// console.log(date3);

// // 4. Modify Current Time
// let time = new Date();
// time.setHours(10);
// console.log(time);

// // 5. Build Editable Calendar Date
// let calendar = new Date();
// calendar.setDate(20);
// calendar.setMonth(5);
// calendar.setFullYear(2027);
// console.log(calendar); 


// // Chapter 35 - Functions
// // 1. Create Simple Function
// function showMessage() {
//     console.log("Hello World")
// }
// showMessage();

// // 2. Call Function Multiple Times
// function greet() {
//     console.log("Welcome")
// }
// greet();
// greet();
// greet();

// // 3. Create Greeting Function
// function greeting() {
//     console.log("Good Morning");
// }
// greeting();

// // 4. Create Math Function
// function addNumbers() {
//     let a = 20
//     let b = 40
//     let c = 20 + 40 
//     console.log(c);
// }
// addNumbers();

// // 5. Display Function Output
// function display() {
//     console.log("Function Executed Successfully");
// }
// display(); 


// Chapter 36 - Functions Passing Data
// // 1. Pass Name as Argument
// function showName(name) {
//     console.log(name);
// }
// showName("Dua");

// // 2. Pass Two Numbers
// function add(a, b) {
//     let c = a + b
//    console.log(c);
// }
// add(10, 20);

// // 3. Pass User Age
// function showAge(age) {
//     console.log(age);
// }
// showAge(19);

// // 4. Create Reusable Functions
// function welcome(user) {
//     console.log("Welcome " + user);
// }
// welcome("Dua Fatima");

// // 5. Practice Parameters
// function multiply(x, y) {
//     let z = x * y
//     console.log(z);
// }
// multiply(5, 4); 


// // Chapter 37 - Functions Passing Data Back
// // 1. Return Addition Result
// function add(a, b) {
//     return a + b;
// }
// console.log(add(5, 10));

// // 2. Return Full Name
// function fullName(first, last) {
//     return first + " " + last;
// }
// console.log(fullName("Dua", "Fatima"));

// // 3. Return Boolean Value
// function checkAge(age) {
//     return age >= 18;
// }
// console.log(checkAge(20));

// // 4. Create Calculator Function
// function calculator(a, b) {
//     return a * b;
// }
// console.log(calculator(4, 5));

// // 5. Store Returned Values
// function square(num) {
//     return num * num;
// }
// let  result = square(6);
// console.log(result)


// // Chapter 38 - Functions Local vs Global Variables

// // 1. Create Local Variable
// function test() {
//     let localVar = "Local Variable";
//     console.log(localVar);
// }
// test();

// // 2. Create Global Variable
// let globalVar = "Global Variable";
// console.log(globalVar);

// // 3. Compare Local and Global Scope
// let city = "Karachi";

// function showCity() {
//     let area = "Gulistan e johar";
//     console.log(city);
//     console.log(area);
// }
// showCity();

// // 4. Access Global Variable in Function
// let country = "Pakistan";

// function displayCountry() {
//     console.log(country);
// }
// displayCountry();

// // 5. Practice Variable Scope
// let subject = "JavaScript";

// function study() {
//     let topic = "Functions";
//     console.log(subject);
//     console.log(topic);
// }
// study();


// // Chapter 39 - switch Statements
// // 1. Create Weekday Switch
// let day = 1;
// switch(day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     default:
//         console.log("Invalid Day");
// }

// // 2. Create Month Switch
// let month = 1;

// switch(month) {
//     case 1:
//         console.log("January");
//         break;
//     case 2:
//         console.log("February");
//         break;
//     default:
//         console.log("Invalid Month");
// }

// // 3. Create Calculator Switch
// let operator = "+";

// switch(operator) {
//     case "+":
//         console.log(10 + 5);
//         break;
//     case "-":
//         console.log(10 - 5);
//         break;
//     default:
//         console.log("Invalid Operator");
// }

// // 4. Practice Default Case
// let color = "Blue";

// switch(color) {
//     case "Red":
//         console.log("Red Color");
//         break;
//     default:
//         console.log("Other Color");
// }

// // 5. Compare Switch with If Else
// let  value = 2;

// switch(value) {
//     case 1:
//         console.log("One");
//         break;
//     case 2:
//         console.log("Two");
//         break;
//     default:
//         console.log("Unknown")
// }


// Chapter 40 - while Loops

// // 1. Print Numbers Using While
// let i = 1;
// while (i <= 5) {
//     console.log(i);
//     i++;
// }

// // 2. Create Countdown
// let count = 5;
// while (count >= 1) {
//     console.log(count);
//     count--;
// }

// // 3. Print Even Numbers
// let num = 2;
// while (num <= 10) {
//     console.log(num);
//     num = num + 2;
// }

// // 4. Sum Numbers Using Loop
// let n = 1;
// let sum = 0;
// while (n <= 5) {
//     sum = sum + n;
//     n++;
// }
// console.log(sum);

// // 5. Practice Conditions
// let x = 1;
// while (x <= 3) {
//     console.log("Hello");
//     x++;
// } 
