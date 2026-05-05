// Arithmetic Progression formula
var sum_to_n_a = function (n) {
  if (n < 1) return 0;
  return (n * (n + 1)) / 2;
};

// Iterative approach using a for loop
var sum_to_n_b = function (n) {
  if (n < 1) return 0;

  let total = 0;
  for (let current = 1; current <= n; current += 1) {
    total += current;
  }

  return total;
};

// Recursive approach
var sum_to_n_c = function (n) {
  if (n < 1) return 0;

  return n + sum_to_n_c(n - 1);
};

console.log(sum_to_n_a(5));
console.log(sum_to_n_b(5));
console.log(sum_to_n_c(5));
