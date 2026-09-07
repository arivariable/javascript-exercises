const removeFromArray = function(arr,...nums) {
     
    for(i=arr.length-1; i>=0; i--){
        for (num of nums){
            if(arr[i]===num){
                arr.splice(i,1);
            }
        }
    }
    return arr;
};

// Do not edit below this line
module.exports = removeFromArray;
