const palindromes = function (str) {
    let remove = (item)=>{
    return item != " " && item != "," && item != "." && item!= "!";
    }
return str.toLowerCase().split("").filter(remove).join("") == str.toLowerCase().split("").reverse().filter(remove).join("");
};

// Do not edit below this line
module.exports = palindromes;
