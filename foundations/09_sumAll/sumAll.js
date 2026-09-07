const sumAll = function(num1,num2) {
    function isValid(num) {  return Number.isFinite(num) && num > 0 && Number.isInteger(num)};

    if(!isValid(num1) || !isValid(num2)){ return "ERROR"};

        let firstnum = num1 < num2 ? num1 : num2;
        let lastnum = num1 > num2 ? num1 : num2; 
        let sum=0;
        for(let i=firstnum;i<=lastnum;i++){
            sum +=i;
}
            return sum;
            
};

// Do not edit below this line
module.exports = sumAll;
