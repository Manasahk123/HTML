
// let btn= document.querySelector("button")
// btn.onclick=function(){
//     console.log("hello mansa");
// };

// setTimeout(function(){
//     console.log("hello");
// },2000); 
// console.log("byee...");

// let input=document.createElement("input");
// let button=document.createElement("button");
// button.innerText="Click me";

// document.querySelector("body").append(input);
// document.querySelector("body").append(button);

// input.setAttribute("placeholder","username"); 
// button.setAttribute("id","btn");

// button.classList.add("#style");

saveToDbPromise("apna college")
.then((response)=>{
console.log("promise was resolved")
});
.catch((ere)=>{
console.log("promise was rejected",err);
});