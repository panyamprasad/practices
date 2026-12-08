
---> Higher Order Functions:
		1. Higher Order functions are nothing but we can declare those in two ways.
			- We can take another function as a aruguments.
			- We can return another function as a result.
		2. Basically a function can work with another functions.
		3. map() is the higher order function because it will accept the callback.
		
		Ex:
			function test(arr, callback){
				const result = [];
				
				for(let i=0; i< arr.length; i++){
					result.push(callback(arr[i], i, arr));
				}
				return result;
			}
			
			const numbers = [1,2,3,4,5];
			const double = test(numbers, (num) => num * 2);
			console.log(double);
			
	