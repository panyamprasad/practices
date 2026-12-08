
---> Call, Apply, Bind
		- These are javascript methods, these functions are set the this manuvally when we call the function.
		
		- Call:
			1. Used to call, we can call the function with specific this context and aruguments.
			2. Aruguments will pass common saparate values.
			3. Ex:
				const user = { name : 'Prasad' };
				
				function test(city, country){
					console.log(`Hello, my name is ${this.name}, I came from ${city} and country ${country}.)`;
				}
				
				test(user, "Andhra", "India");
				
		- Apply:
			1. same as call but aruguments  will passed as in array.
			2. Ex:
				const user = { name : "Prasad" };
				
				function test(city, country){
					console.log(`Hello, my name is ${this.name}, I came from ${city} and country ${country}.)`;
				}
				
				test(user, ["Andhra", "India"]);
			
		- Bind:
			1. Using Bind we can return a new function with this context.
			2. It will not execute immediatly.
			3. It will return new function with this value.
			4. Ex:
				const user = { name : "Prasad" };
				
				function test(city, country){
					console.log(`Hello, my name is ${this.name}, I came from ${city} and country ${country}.)`;
				}
				
				const newTest = test.bind(user, 'India', 'Andhra');
				newTest();
			
		
	// Basically this three are used to control the `this` and refer to this inside the fucntion.
	