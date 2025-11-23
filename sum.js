const sum = (...nums) => {
  return nums.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
};

console.log(sum(1, 2, 3, 4, 5)); 
console.log(sum(10, 20));       