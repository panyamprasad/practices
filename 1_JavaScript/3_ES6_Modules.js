
---> ES6 Features:
		1. let & const -- Blocked scoped variables
		2. Arrow Functions
		3. Template Literals (Backticks ``): It makes string concatenation.
		4. Default Parameters: We can set default values for function Parameters
		5. Destructuring (Array & Objects)
		6. Spread & Rest Operators
		7. Modules
		8. Promises
		
---> 1. What is Arrow Functions? What is different between Normal functions and Arrow functions?
			1. Arrow functions are shorter way to write the functions in javascript.
			2. In arrow functions we don't have the own this, it is loxically bond, it means it depends on where the function is defined.
			3. And In arrow we don't have own argumnets it will inherite from parent scope.
			4. We can't use constructor also in arrow functions.
			5. Especially in callbacks, array methods, and asyn operations will use the arrow functions.
			Ex:
				1. callback example:
					setTimeout(()=> {
						console.log('testing arrow');
					}, 1000);
					
				2. Array Methods Example: Array methods like:  map(), filter(), reduce()
				
					const array = [1,2,3,4,5];
					const mapping = array.map(num => num * 2);
					console.log(mapping);
					
					const filtering = array.filter(num => num % 2 === 0);
					console.log(filtering);
					
					const sum = array.reduce((count, num) => count + num, 0);
					console.log(sum);
					
				3. asyn functions:
					
					const getUsers = async () => {
						try{
							const data = await fetch("url");
							const userData = await data.json();
							console.log(userData);
						}catch(error){
							console.log(error);
						}
					}
				
				4. const obj = {
						name: "Prasad",
						test: function(){
							setTimeout(() => {
								console.log(this.name);
							}, 1000)
						}
					}
					obj.test();  // Prasad
					
					- test is regular Function
					- Inside this function this can refer as a Object
					- Then we can access the variable inside the arrow..
							
				5.	const obj1 = {
					  name: "Alice",
					  greet: () => {
						console.log(this.name);
					  }
					}
					obj1.greet(); // Undefined
					
					- Here greet itself arrow function.
					- We don't have the own this inside the arrow.
					- So we can't access the variables.

		
	--------------------------------------------------------
	
---> 2. What is Destructuring? Why use this?
		1. Destructuring means it will unpack the values from arrays and objects and assign to the variables.
		2. There are two types of Destructuring are there:
			- Object Destructuring
			- Array Destructuring
		3. Object Destructuring:
			Ex:
				const obj = {
					name: "Prasad",
					age: 38,
					address: {
						city: 'Bangalore',
						zip: 560043
					}
				}
				const {name, age, address} = obj;
				console.log(name);
			
		4. Array Destructuring:
			Ex:
				const array = ['prasad', 'panyam', 'goud', 38];
				
				const[fname,lname, name, age] = array;
				console.log(fname);
				
	--------------------------------------------------------
	
---> 3. What is the Spread Operator?
		1. Using the Spread operator we can expand the individual elements from the array and objects.
		2. There are different types of spread operators are there.
			1. copying the array
			2. merging the array
			3. copying the Object
			4. merging the Object
			
		3. Copying the array:
			const array1 = [1,2,3];
			const array2 = [4,5,6];
			const array3 = [...array1, ...array2];
			console.log(arry2);
		
		4. Merging Array:
			const arry1 = [1,2,3];
			const arry2 = [4,5,6];
			const arry3 = [...arry1, ...arry2, 7,8,9];
			console.log(arry3);
		
		5. Copying Object:
			const obj1 = {a:'a', b:'b'};
			const obj2 = {c:'c', d:'d'};
			const obj3 = {...obj1, ...obj2};
			console.log(obj3);
			
		6. Merging Object
			const obje1 = {a:'a', b:'b'};
			const obje2 = {c:'c', d:'d'};
			const obje3 = {...obj1, ...obj2, e:'e', f:'f'};
			console.log(obj3);
			
	--------------------------------------------------------
	
---> 4. What is the Rest Operator?
		1. Using the rest operator we can collect the multiple elements and make it single element.
		2. We can use the rest operator in the following scenarios:
			Function Parameters
			Object Destructuring
			Array Destructuring
		
	--------------------------------------------------------
	
---> 5. What is commonJs and ES6 modules?
		1️⃣ CommonJS
			1. Older module system for Node.js.
			2. Syntax: require() to import, module.exports / exports to export.
			3. File extension: .js
			4. Loading: Synchronous (modules are loaded at runtime).
			5. Compatibility: Works in all Node.js versions.
			6. Example:
					// math.js
					function add(a, b) { return a + b; }
					module.exports = { add };

					// app.js
					const math = require('./math');
					console.log(math.add(2, 3)); // 5
					
		2️⃣ ES6 Modules (ESM)
			1. Modern JavaScript module system (ES6 standard).
			2 Syntax: import to import, export / export default to export.
			3. File extensions: .js (with "type": "module" in package.json) or .mjs
			4. Loading: Static analysis, can be loaded asynchronously.
			5. Compatibility: Node.js 12+ (for full support), browsers too.
			6. Supports other ES6 features like arrow functions, destructuring, rest/spread operators, etc.
			7. Example:
					// math.mjs
					export function add(a, b) { return a + b; }

					// app.mjs
					import { add } from './math.mjs';
					console.log(add(2, 3)); // 5
