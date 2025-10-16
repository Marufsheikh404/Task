// Problem-11
let num
if(num % 3 === 0 && num % 7 ===0){
    console.log(`multiple of 3 and 7`);
    
}
else if(num %3 ===0){
    console.log('multiple by 3');
    
}
else if(num %7 ===0){
    console.log('multiple by 7');
    
}
else{
    // console.log('not multiple');
}

// problem-12
let a 
let b
let oper
if(oper == '*'){
    const multi = a *b;
    console.log(multi);
}
else if(oper == '+'){
    const add = a + b;
    console.log(add);
    
}
else if(oper == '-'){
    const add = a - b;
    console.log(add);
    
}

else if(oper == '/'){
    const add = a / b;
    console.log(add);
    
}
else if(oper == '%'){
    const add = a % b;
    console.log(add);
}

// problem-14
let silde1 
let silde2
let silde3 
if((silde1+silde2> silde3) || (silde2+ silde3 > silde1)){
    console.log('triangle');
}
else{
    // console.log('not triangle');
}

// problem-15
let sp 
let cp 
if(sp> cp){
    // console.log('profit');
}else{
    // console.log('loss')
}

// problem -18
let p 
if(p % 2 !== 0 && p >0){
    console.log('odd and positive');
}
else if(p % 2 !== 0 && p<0){
    console.log('odd and negitive');
    
}
else if(p %2 !== 0){
    console.log('odd');
}
else if(p > 0){
    console.log('positive');
}
else{
    // console.log('not odd and positive');
}
