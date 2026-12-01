console.log("hello");

// const studentName= "rachit";
// const city= "Delhi";
// const college= "Zenith";
// const rollNumber= "245";



// const student={
//     name: "Rachit",city:"delhi",college:"Zenith",rollNumber:"245"
// };
// console.log(student);
// console.log(typeof student);




// //READ
// console.log(student.name)
// console.log(student["name"])          

// //CREATE
// student.country=("India");
// // student["country"]="India"

// console.log(student);

// //UPDATE
// student.city="Mumbai"
// student["college"]="KRMU"

// console.log(student)


// const product={
//     title:"monitor",
//     price:7000
// };
// console.log(product);


// product.price=9000;


// const keyboard=product;
// keyboard.title="Keyboard";
// console.log(keyboard);

// console.log(product);

//DELETE

// delete product.title;
// delete product["price"]





// const fruitsArr=["mango" , "apple"];
// console.log(fruitsArr);
// const fruitsObj={
//     0:"mango",
//     1:"apple"
// };
// console.log(fruitsObj);
// console.log(typeof fruitsArr);
// console.log(typeof fruitsObj);

// console.log(fruitsArr[0]);
// fruitsArr[20]="Apple";
// console.log(fruitsArr);

// const data={
//     products: [ {
//         id:32,title:"Name",price:420
//     }],total:123,skip:25,limit:10
// };

// const {products}=data;
// console.log(data);
// console.log(total);
// console.log(skip);
// console.log(products);

// const[product0]=products;
// console.log(product0);




//Loops




// console.log("-------------WHILE LOOP------------------");
// console.log("Hello")
// let i=1;
// while(i<11){
//     console.log(2*i)
//     i++;
// }




// console.log("-------------DO-WHILE LOOP------------------");//Runs atleast once
// let j=0
// do{
//     console.log("Hello")
//     j++
// }while(j>5)



// let k=1
// do{
//     console.log(2*k)
//     k++
// }while(k<=10)







// console.log("---------------INPUT FROM USER------------------")//PROMPT
// let name=prompt("Enter name")//takes input from the browser
// let age=prompt("What is your age")
// alert(`Hello ${name} and my age is ${age}`)//Displays output on the browser
// console.log(`Hello ${name} and my age is ${age}`)
// console.log(typeof name)
// console.log(typeof age)

// console.log("---------------NUMBER METHOD--------------------")
// let age_num=Number(age)//Convert String to Integer
// console.log(age_num)
// console.log(typeof age_num)

// console.log("--------------PARSE FUNCTION---------------------")
// age_int=parseInt(age)
// age_float=parseFloat(age)
// console.log(age_int)
// console.log(age_float)
// console.log(typeof age_float)
// console.log(typeof age_int)

// console.log("-------------MATH FUNCTION----------------------")
// console.log(Math.round(431.234))
// console.log(Math.round(431.534))
// console.log(Math.ceil(43.56))
// console.log(Math.floor(43.99999))
// console.log(Math.min(15,2342,13.1311))
// console.log(Math.max(1973,1233123,123.1311))













// let total=0
// let add="Yes"
// do{
//     let title=prompt("Enter item")
//     let price=prompt("Enter price of item")
//     price=parseFloat(price)
//     total=total+price
//     console.log("Item_name",title)
//     console.log("Item_Price",price)
//     add=prompt("Add another item (Yes/No)")
// }while(add=="Yes")
// alert(total)





// num=parseInt(prompt("Enter no of Scores"))
// let m=0
// let av=0
// let n=0
// while(m<num){
//     n=parseInt(prompt("Enter a Score"))
//     av=av+n
//     m++
// }
// alert(av/num)










console.log("-------------FUNCTIONS------------------")
// function greet(name){
//     return `Hello ${name}`;
// }
// console.log(greet("Rachit"));

// function greet2() {
// console.log("Hello, welcome to class!");
// }
// greet2();





// ---------------------------------------------------------------

// console.log("START")
//     function usd(amount,item){
//     return Math.round(amount*100)+` ${item}`;
// }
// console.log(usd(6.99,"kiwi"))
// console.log(usd(3.99,"banana"))
// console.log("END")






// ---------------------------------------------------------------

// function add(a, b) {
// console.log(a+b)
// }
// let result = add(2, 3);
// console.log(result);
// console.log(add(10, 20) * 2);





// ---------------------------------------------------------------

// function add1(a, b) {
// return a + b;
// }
// let result1 = add1(2, 3);
// console.log(result1);
// console.log(add1(10, 20) * 2);




// ---------------------------------------------------------------

// function check() {
// return "done";
// console.log("Will this print?");
// }
// console.log(check());





// ---------------------------------------------------------------

// function introduce(name, city) {
// console.log(`${name} lives in ${city}`);
// }
// introduce("Ajay");
// introduce("Ajay", "Pune", "India");




// ---------------------------------------------------------------

// function welcome(name = "Guest") {
// console.log(`Welcome, ${name}!`);
// }
// welcome("Ravi");
// welcome();






// ---------------------------------------------------------------

// function greet(name="Rachit",city="Delhi"){
//     console.log(`Hello ${name} from ${city}`);
// }
// greet("Rachit","Mumbai");
// greet("Rachit");
// greet(undefined,"Pune");
// greet("Ajay");
// greet();





// ---------------------------------------------------------------

// function cubeNumber(num){
//     return num*num*num;
// }
// let n=prompt("Enter a number to find its cube");
// alert(cubeNumber(parseFloat(n)));





// ---------------------------------------------------------------

// function isAdult(age){
//     if(age>=18){
//         return true
//     }
//     else{
//         return false
//     }
// }
// let ag=prompt("Enter your age to check if you are an adult or not");
// if(isAdult(parseInt(ag))){
//     alert("You are an adult");
// }
// else{
//     alert("You are not an adult");
// }





// ---------------------------------------------------------------

// function calculate_BMI(weight,height){
//     let bmi=weight/(height*height);
//     return bmi;
// }
// let w=prompt("Enter your weight in kg");
// let h=prompt("Enter your height in meters");
// alert(`Your BMI is ${calculate_BMI(parseFloat(w),parseFloat(h))}`);





// ---------------------------------------------------------------

// function gradeFromMarks(marks){
//     if(marks>=90){
//         return "A";
//     }
//     else if(marks>=80){
//         return "B";
//     }
//     else if(marks>=70){
//         return "C";
//     }
//     else {
//         return "F";
//     }
// }
// n=prompt("Enter your marks to find your grade");
// alert(`Your grade is ${gradeFromMarks(parseFloat(n))}`)






// ---------------------------------------------------------------

// function applyDiscount(price, isMember = false){
//     if(isMember){
//         return price-(price*0.1);
//     }
//     else{
//         return price;
//     }
// }
// let p=prompt("Enter the price of the item");
// let m=prompt("Are you a member? (Yes/No)");
// alert(`The final price is ${applyDiscount(parseFloat(p),m=="Yes")}`);







// ----------------------------------------------------------------

// function countvowel(str){
//     let count=0;
//      str=str.toLowerCase();
//     for (let i=0;i<str.length;i++){
//         if(str[i]=="a" || str[i]=="e" || str[i]=="i" || str[i]=="o" || str[i]=="u"){
//             count++;
//         }
//     }
//     return count;
// }
// n=prompt("Enter a string to count the number of vowels in it");
// alert(`The number of vowels in the string is ${countvowel(n)}`);






// ----------------------------------------------------------------

// function square(n){
//     return n*n;
// }
// function cube(n){
//     return n*n*n;
// }
// function sumOfSquaresAndCubes(num){
//     let sum=0;
//     sum=square(num)+cube(num);
//     return sum;
// }

// no=prompt("Enter a number")
// alert(`The sum of square and cube of a Number is ${sumOfSquaresAndCubes(parseFloat(no))} `)






// ------------------------------------------------------------------

// function isPositive(n){
//     if(n>=0){
//         return true
//     }
//     else{
//         return false
//     }
// }
// function AbsoluteValue(n){
//     return Math.abs(n)
// }
// function safeSquareRoot(n){
//     if(isPositive(n)){
//         return Math.sqrt(n)
//     }
//     else{
//         return Math.sqrt(AbsoluteValue(n))
//     }
// }
// let n= prompt("Enter a number to find sqrt")
// alert(safeSquareRoot(parseFloat(n)))







// -------------------------------------------------------------------------

// function findmax(arr){
//     let max=0
//     for (let i=0;i<arr.length;i++){
//         if(arr[i]>=max){
//             max=arr[i]
//         }
//     }
//     return max
// }
// alert(findmax([1,2,19,4]))







// -----------------------------------------------------------------------------

// function sum(arr){
//     let s=0
//     for (let i=0;i<arr.length;i++){
//         s=s+arr[i].price
//     }
//     return s
// }
// const products = [
// { title: "Pen", price: 10 },
// { title: "Notebook", price: 45 },
// { title: "Bag", price: 500 }
// ];
// alert(sum(products))







// -------------------------------------------------------------------------------







// console.log("------------------------ JS - Variables and Data Types------------------------------")

// console.log("Hello World my name is");
// age=24;
// console.log(age);
// name="Rachit";
// console.log(name);
// x=null
// console.log(x)
// y=undefined
// console.log(y)
// isfollow=false
// console.log(isfollow)




// let name ="Rachit"
// console.log(name)
// let age =18
// console.log(age)




// let age=24
// console.log(typeof age)
// let name="Rachit"
// console.log(typeof name)\
// isfollow=true
// console.log(typeof isfollow)
// let x
// console.log(x)
// console.log(typeof x)



// let x=BigInt("1244567876545678765")
// let y=Symbol("Hello!")
// console.log(x)
// console.log(y)






// const student={
//     fullName:"Rachit",age:18,city:"Kanpur"
// }
// console.log(student.fullName)
// console.log(student.age)
// console.log(student.city)
// console.log(student)
// console.log(typeof student)
// student.age=student.age+1
// console.log(student.age)







// const obj={
//     name:"Ball_Pen",
//     rating:4,
//     price:270,
//     offer:5
// }
// console.log(obj)










// console.log("-----------------Operators and Conditional Statements-----------------")





// let a=5
// let b=2
// let c=a+b
// let d=a-b
// let e=a*b
// let f=a/b
// let g=a%b
// let h=a**b
// a=a+1
// b=b-1
// console.log("a+b=",c)
// console.log("a-b=",d)
// console.log("a*b=",e)
// console.log("a/b=",f)
// console.log("a%b=",g)
// console.log("a**b=",h)
// console.log("a =",a)
// console.log("b =",b)

// console.log(a==b)
// console.log(a!=b)
// console.log("2"==2)
// console.log("2"===2)




// console.log(5>3 && 4>3)
// console.log(5>3 || 1>3)
// console.log(!(1>3))




// let age=15
// if(age>18){
//     console.log("Can vote")
// }
// else{
//     console.log("Cannot vote")
// }




// let mode="dark"
// let color;
// if(mode==="dark"){
//     color="Black"
// }
// else if(mode==="white"){
//     color="White"
// }
// else{
//     color="None"
// }
// console.log(color)





// let age=2
// let result=age>18?"can vote":"cannot vote"
// console.log(result)






// color="blue"
// switch(color){
//     case "black":
//         console.log("Black")
//         break;
//     case "white":
//         console.log("White")
//         break;
//     case "blue":
//         console.log("Blue")
//         break;
//     default:
//         console.log("None of the above")
// }











// let num=prompt("Enter a number")
// if(num%5==0){
//     alert(num,"Multiple of 5")
// }
// else{
//     alert(num,"Not a multiple of 5")
// }





// let marks=prompt("Enter marks")
// if(marks>=80){
//     console.log(marks,"A")
// }
// else if(marks>=70){
//     console.log(marks,"B")
// }
// else if(marks>=60){
//     console.log(marks,"C")
// }
// else if(marks>=50){
//     console.log(marks,"D")
// }
// else{
//     console.log(marks,"F")
// }








// console.log("------------------------Loops and Strings------------------------")
// for(let i=1;i<=5;i++){
//     console.log("My name")
// }   
// console.log("Loop ended")

// let sum=0
// for(let i=1;i<=100;i++){
//     console.log("i =",i)
//     sum=sum+i
// }
// console.log(sum)





// let i=1
// while(i<=5){
//     console.log("Hello")
//     i=i+1
// }








// let i=10
// do{
//     console.log("i =",i)
//     i=i+1
// }while(i<=5)







// let size=0
// str="hello"
// for (let val of str){
//     console.log(val)
//     size=size+1
// }
// console.log(size)











// let student={
//     name:"Rachit",age:18,city:"Kanpur"
// }
// for (let val in student){
//     console.log(val,student[val])
// }










// for(let i=1;i<=100;i++){
//     if(i%2==0){
//         console.log(i)
//     }
// }









// cv=54
// while(cv>0){
//     n=prompt("Enter a number")
//     if(n==cv){
//         console.log("Correct Number")
//         break
//     }
//     else{
//         console.log("Guess Again")
//     }
// }










// let str="Rachit Gupta"
// console.log(str.length)
// console.log(str[str.length-1])
// s1=str.toUpperCase()
// s2=str.toLowerCase()
// s3=str.trim()
// console.log(s1,s1.length)
// console.log(s2,s2.length)
// console.log(s3,s3.length)
// console.log(str.slice(0,5))
// console.log(s1.concat( s2))
// str=str.replace("a","b")
// console.log(str)
// console.log(str.charAt(1))



// name=prompt("Enter your name")
// console.log("@"+name+name.length)








// console.log("---------------------Arrays------------------------")
// let marks=[84,96,98,87,75]
// console.log(marks)
// console.log(typeof marks)
// for (let i=0;i<marks.length;i++){
//     console.log("Marks of ",i+1," student = ",marks[i])
// }
// marks[2]=88
// console.log(marks)





// arr=[85,97,44,37,76,60]
// let sum=0
// for (let i=0;i<arr.length;i++){
//     sum=sum+arr[i]
// }
// console.log(`Average = ${sum/arr.length}`)





// arr=[250,645,300,900,50]
// for (let i=0;i<arr.length;i++){
//     arr[i]=arr[i]*0.9
//     console.log(`Final value of item ${i+1} = ${arr[i]}`)
// }
// console.log(arr)








// arr=[1,2,3,4,5]
// console.log(arr)
// arr.push(12)
// console.log(arr)
// a1=arr.pop()
// console.log(arr)
// console.log(a1)
// console.log(arr.toString())
// arr2=[6,7,8,9,10]
// arr3=arr.concat(arr2)
// console.log(arr3)
// arr.unshift(7)
// console.log(arr)
// arr.shift()
// console.log(arr)




// arr=[1,2,3,4,5,6,7,8,9]
// console.log(arr.slice(0,5))
// arr.splice(2,4,101,102)
// console.log(arr)






// arr=["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"]
// arr.shift()
// arr.splice(1,1,"Ola")
// arr.push("Amazon")
// console.log(arr)





// console.log("--------------------Functions and Methods--------------------")

// function add(x,y){
//     sum=x+y
//     return sum
// }
// a=add(3,5)
// console.log(a)





// const arrowSum = (a,b) =>{
//     console.log(a+b)
// }
// arrowSum(3,5)





// const arrowMul=(a,b)=>{
//     console.log(a*b)
// }
// arrowMul(3,5)








// function vowels(str){
//     let count=0
//     str=str.toUpperCase()
//     for(let i=0;i<str.length;i++){
//         if(str.charAt(i)=="A" ||str.charAt(i)=="E" ||str.charAt(i)=="I" ||str.charAt(i)=="O" ||str.charAt(i)=="U"  ){
//             count=count+1
//         }
//     }
//     return count
// }
// let c=vowels("Ello")
// console.log(c)








console.log("----------------------DOM------------------------")

// let heading=document.getElementById("heading")
// console.log(heading)
// let js=document.getElementsByClassName("JS")
// console.log(js)
// let hello=document.getElementsByClassName("hello")
// console.log(hello)
// let button=document.getElementsByTagName("button")
// console.log(button)

// let heading=document.querySelector("h1")
// let heading2=document.querySelectorAll("h1")
// console.log(heading)
// console.log(heading2)






// let div=document.querySelector("div")
// console.dir(div)
// let heading=document.querySelector("h1")
// console.dir(heading)

// let heading=document.querySelector("h2")
// heading.innerText="Hello World My name is Rachit"

let div=document.querySelectorAll(".box")
console.log(div)
div[0].innerText="new val 1"
div[1].innerText="new val 2"
div[2].innerText="new val 3"
