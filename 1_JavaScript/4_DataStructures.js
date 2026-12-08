

---> 1. What are the data Structures?
		1. Data Structures are way to handle, store and organize the data.
		2. Use this we can store the data efficietly.
		3. Use this we can access and modify the data quickly.
		4. Use this we can increase the performance and memory.
		
	- There are different types of data structures are there, based on logic we can use it.
		1. Array
		2. Object
		3. map
		4. set
		5. typed Arrays
			
		- Array:
			1. Used to array we can store the list of values in order.
			2. When we have the list of items or users we can use array and will process it.
			Ex:
				const array = ['Prasad','Panyam', 'Goud'];
				array.push('Manju'); // Here 'Manju' will store in array at last.
			
			3. There are different methods support array: 
				- push, pop, reduce, filter, map
			4. Using array we can iterate, filter, sort and transform data easily.
			5. We can create array in two ways.
				// Using Literal
						const array = ['a', 'b', 'c'];
						
				// Using constructor
						const numbers = new Array(10, 20, 30);
			
			🧰 Common Array Methods (with Examples):
				- push(): Add element
						const arr = [1,2,3];
						arr.push(4);
						console.log(arr); // Output: [1,2,3,4]
					
				- pop(): Delete element from end
						const arr = [1,2,3];
						arr.pop();
						console.log(arr); // Output: [1,2]
					
				- shift(): Delete first element
						const arr = [1,2,3];
						arr.shift();
						console.log(arr); // Output: [2,3]
				
				- unshift(): Add first element
				- length(): gives the number of elements
				- includes(): verify the element is present or notify
				- indexOf(): Find the element position
						const arr = [1,2,3,4];
						console.log(arr.indexOf(3)); // Output: 4
				
				- forEach(): run the for each element.
						const arr = [1,2,3];
						arr.forEach(value => console.log(value)); 
					
				- map(): Transform elements from one arr to another array.
						const arr = [1,2,3,4,5];
						const newArr = arr.map(value => value);
						console.log(newArr); // Output: [1,2,3,4,5]
				
				- filter(): retrun the new array with only matching elements.
						const arr = [10,23,43,34,25,34,56,54];
						const newArr = arr.filter(value => value > 35); // Output: [43,56,54]
				
				- reduce(): reduce array to a single value.
						const newArr = arr.reduce((value, n) => value+n);
						
				- sort(): Sorting the elements to assending order
				- reverse(): Desending order
						const arr = [10,23,43,34,25,34,56,54];
						const newArr = arr.sort();
						console.log(newArr); // OutPut: [10, 23, 25, 34, 34, 43, 54, 56]

						const newArray = newArr.reverse();
						console.log(newArray); // OutPut: [56, 54, 43, 34, 34, 25, 23, 10]
					
				- join(): Convert to array to String
						const arr = [10,23,43,34,25,34,56,54];
						const newArr = arr.join('');
						console.log(newArr); // OutPut: 1023433425345654
						
				- split(): Convert to string to array
						const newArray = newArr.split();
						console.log(newArray); // OutPut: [ '1023433425345654' ]
				
		--------------------------------------------------------------------------------------	
		
		- Object:
			1. Object is the key value pair structure
			2. Used to fetch the data bases on key.
				Ex:
					const obj = {id: 1, name: 'Prasad', city: 'Bangalore'}
					console.log(obj.name); // Output: 'Prasad'
					
		--------------------------------------------------------------------------------------	
		
		- Set:
			1. Used to store the unique values.
			2. Remove the duplicates from array or string.
				Ex:
					const array = [10,10,20,32,34, 20,32,34,45,54,45];
					const newArray = [...new Set(array)];
					console.log(newArray); // Output : [ 10, 20, 32, 34, 45, 54 ]
					
					const string = "PanyamPrasadGoud"
					const newString = [...new Set(string)].join('');
					console.log(newString); // Output: PanymrsdGou
					
		--------------------------------------------------------------------------------------
		
---> 2. What is the difference between mutable and immutable data structures?
		- Mutable:
			1. Mutable means we can change the data directly.
			2. It means we can editable/update the data.
			
			Ex:
				let nums = [1,2,30];
				nums.push(4);
				console.log(nums);
				
			3. Examples of mutable:
				- Objects
				- array
				- Map & set
			
		- Immutable:
			1. Immutable means we can't modify and updata the data.
			2. Instend of we can reassign the value.
			
			Ex:
				let name = 'Prasad';
				let reName = name.toUpperCase();
				
			3. Exampels of Immutable :
				- String
				- boolean
				- Numbers
				