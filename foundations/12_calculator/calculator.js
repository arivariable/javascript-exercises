const add = function(a,b) {
	return a+b;
};

const subtract = function(a,b) {
  return a - b ;
};

const sum = function(array) {
	return array.reduce((accum,item) => {
    accum += item;  // longcut
  return accum;
  },0)
};

const multiply = function(array) {

  return array.reduce((accum,item)=>accum *= item);

};

const power = function(a,b) {
  return a ** b;
	
};

const factorial = function(a) {

if(a<0){return 1};
let facto = 1;
for(let i=2;i<=a;i++){
  facto *=i;
}
return facto;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
