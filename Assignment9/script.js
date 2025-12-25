// Chapter 35-38
// Q1:
function current (){
    let now = new Date()
    document.write(now);
}
current()
// Q2:
function names(){
    let firstname = prompt("Enter your first name : ")
    let lastname = prompt("Enter your last name : ")
   let fullname = firstname + lastname
    document.write(`<br>${fullname}`)
}
names()
// Q3:
function sum(a,b){
   return a + b
}
let result = sum(10,4)
document.write(`The sum is ${result}`)
// Q4:
function calculator(num1,num2,operator){
    let result;
    if (operator === "+"){
        result = num1 + num2
    }
    else if (operator === "-"){
        result = num1 - num2
    }
    else if (operator === "*"){
        result = num1 * num2
    }
    else if (operator === "/"){
        result = num1 / num2
    }
    else{
        console.log("Please enter valid operation!")
    }
    return result
}
 let answer = calculator(2,3, `*`)
document.write(`<br> Result : ${answer}`)
// Q5:
function square(x){
    return x * x
}
let results = square(2)
document.write(`<br> Square of passed argument is :  ${results}`)
// Q6:
function factorial(n){
   let fact = 1
    for (let i = 1; i <= n ; i++) {
        fact = fact * i
    }
    return fact
}
let fCTO = factorial(5)
document.write(`<br> The factorial of given number is ${fCTO}`)
// Q7:
function counting(p,q){
    while (p <= q){
        console.log(p)
        p++
    }
    return p
}
// Q8:
function angle(perp,base){

   function psquares(){
       return perp * perp
   }
   function bsquare(){
      return base * base
   }
   let hypo = Math.sqrt(psquares() + bsquare())
    return hypo

}
console.log(`The hypotenuse of right angle traingle is :  ${angle(5,6)}`)
// Q9:
let width = 10
let height = 20
function area(g,f){
    return g * f
}
let solution = area(width,height)
document.write(`<br> The Area of rectangle is : ${solution}`)
// Q10:
function palindrome(value){
    let original = value.toString()
    let reversed = original.split("").reverse().join()
    if (original === reversed){
        alert("Its palindrome!")
    }
    else{
        alert("Enter valid palindrome")
    }

}
palindrome("madam")
// Q11:
function capatilized(){
    let word = 'the quick brown fox'
    let words = word.split(" ")
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1)

    }
    return words.join(" ")
}
let example = capatilized()
document.write(`<br> Converts the first letter of each in the string : ${example}`)
// Q12:
function finallongword(str){
    let word1 = str.split(" ")
    let longest = " "
    for (let i = 0; i < word1.length; i++) {
        if (word1[i].length > longest.length){
            longest = word1[i]
        }
        
    }
    return longest
}
let answers = finallongword("Web Development Tutorial")
document.write(`<br> Longest word in "Web Development Tutorial" is : ${answers}`)
// Q13:
function check(str,letter){
    let count = 0
    for (let i = 0; i < str.length; i++) {
        if(str[i] === letter){
            count++
        }
    }
    return count
}
let answers1 = check('JSResourceS.com', 'o')
document.write(`<br> The letter occurs ${answers1} times`);
// Q14:
let pie = 3.145
function calcCircumference(radius){
    let calculation = 2 * pie * radius
    return calculation
}
function calcArea(radius1){
    let calculate = pie * (radius1*radius1)
    return calculate
}
document.write(`<br><br> <b>The Geometrizer</b>`)
let area1 = calcArea(12)
let circumference = calcCircumference(34)
document.write(`<br> The Circumference is : ${circumference}`)
document.write(`<br> The Area of circle is : ${area1}`)