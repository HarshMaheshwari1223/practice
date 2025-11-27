function sum(n1, n2)
{
    console.log(`sum = ${n1+n2}`);
}
sum(23,45);

const mul = (n1, n2)=>
{
    console.log(`multiply = ${n1*n2}`);
}
mul(23,44);


//calculate parameter
function calc(calculate) // calc higher order function
{
    calculate(23,45); //callback function 
}  
calc(sum);
calc(mul);