let n;
let string = prompt(n);
let stack=[];
let reverse="";
for(let i=0; i<string.length; i++){
   stack.push(string[i])
}
for(let i=stack.length; i>0; i--){
    reverse=reverse+stack.pop();
}
console.log(reverse)
