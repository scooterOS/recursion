# recursion


### fibonacci.js

I used 3 different methods to solve the n-th Fibonacci number:
* iterative method
* recursive method
* algebraic method (extends to negative Fibonacci numbers)

_Note: fib(0) is considered to be 0. The math checks out better._


### merge-sort.js

The algorithm goes as follows:
* mergeSort() broke the array into sub-arrays and recursively called itself in merge()
* merge() merged the two given sub-arrays into a new sorted array
  * insertSorted() is a helper function that inserts a value before the first array element it's less than
  * popLesser() is a helper function that reads the first value of 2 arrays and pops/returns the smaller one