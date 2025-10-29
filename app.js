
// Answer1

var name = "Sufiyan Shahid ", age = 17, country = " Pakistan";

console.log(name + age + country);

// Answer2
// 5 LEGAL VARIABLES
var userName;

var $price;

var _age;

var firstName;

var Country;

// 5 ILLEGAL VARIABLES

var 123name;     // starts with a number

var user name;   // space not allowed

var @email;      // special character @ not allowed

var var;         // "var" is a reserved keyword

var first-name;  // hyphen (-) not allowed

// Answer3

// a) Heading
  var heading = "Rules for naming JS variables";

  // b, c, d, e) Rules
  var rule1 = "Variable names can only contain letters, numbers, $ and _. \nFor example: $my_1stVariable";
  var rule2 = "Variables must begin with a letter, $ or _. \nFor example: $name, _name or name";
  var rule3 = "Variable names are case sensitive.";
  var rule4 = "Variable names should not be JS reserved keywords.";

  // Combine all in one variable name as message
  var message = heading + "\n\n" + rule1 + "\n\n" + rule2 + "\n\n" + rule3 + "\n\n" + rule4;

  // Display alert
  alert(message);

  // Also display in console
  console.log(message);
