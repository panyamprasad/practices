
--->1. What is Closure? How it will use? 
		1. Closure is allows a function to access the variables or data from it's outer scope function. 
		2. Even the outer scope function execution is complete also it will get the data or variables.
		3. Because the Closure is maintain and store the data in session.
		
		Ex: 
			1. If we have one function as accountOpening with minimum balance, once this function is complete, it will return the inner functions like deposit, withdraw and balance enquiry.
			2. So this functions are get the balance details from the session using the closure.
			
		Ex: Account Opening:
		
			function createNewAccount(initialBalance){
				let balance = initialBalance;
				
				return{
					deposit: (depositAmount) => {
						balance += depositAmount;
						console.log('Amount deposited : ' + depositAmount + ', current balance is : ' + balance);
					},
					withdraw: (withdrawAmount) =>{
						if(withdrawAmount > balance){
							return console.log('Insufficient Balance');
						}else{
							balance -= withdrawAmount;
							console.log('Amount withdraw : ' + withdrawAmount + ', current balance is : ' + balance);
						}
					},
					balanceEnquiry:() => {
						console.log('Account Balance :' + balance);
					}
				}
			}
			
			const accountDetails = createNewAccount(1000);
			accountDetails.deposit(500);
			accountDetails.withdraw(2000);
		--------------------------------------------------------
		
		Ex: Closures in setTimeout:
			1. setTimeout runs after the time delay. Meanwhile the outer function execution  will complete.
			2. so the callback function still remember the outer scope varibales and data.
			
			function test(name){
				setTimeout(() => {
					console.log('Name :' + name);
				}, 1000);
				console.log('Outer function exit');
			}
			test('Prasad');
			
			3. The above function the test() is return the setTimeout, even after complete the test functions it will remember the name variable.
			
		-------------------------------------------------------
		
		Ex: Closures in async and Promises
			1. asynchronous code will execute in feature, but closures keeps the varibales and data to access from the outer scope.
			
			async function testing(id){
				const url = `https://api.example.com/user/${id}`;
				
				return new Promise(resolve => {
					setTimeout(() => {
						resolve('User data' + id);
					},1000)
				})
			}
		
		-------------------------------------------------------
		
		Ex: Removing the duplicates using the Closure:
			const array = [1,2,3,1,2,4,5,3,4,2,5,3,1]
			
			function removeDupliate(){
				const seen = new Set();
				
				return function(array){
					let result = [];
					for(let value of array){
						if(!seen.has(value)){
							seen.add(value);
							result.push(value);
						}
					}
					return result;
				}
			}
			
			const removeDup = removeDupliate();
			console.log(removeDup(array));
			
		--------------------------------------------------------
		
---> 2. Advantages & DisAdvantages of Closure?
		Advantages:
			1. Data privacy, it means hide the data from outside of the world.
			2. helps Callbacks and functional programming. It means it will useful when we working in async logic, timmers and event handler, here we can access the older variables.
		
		DisAdvantages:
			1. Memory Leak: Memoy leak is big draw back, if any function or program store the variables or objects or data in memory, after that we didnt refer that data, and we can't remove that from memory, so it will reduce the avilable space and gave the performance issue.
			
			2. Debugging: Debugging is complex because some time we didn't understand from where the variables are coming.
		
		--------------------------------------------------------
		
---> 3.	How to reduce the memory leak?
		1. Avoid the global variables
		2. Cleanup timers, intervals - because if it is no longer needed.
		
		--------------------------------------------------------
		
---> 4. Immediately Invoked Function Expression: (IIFE)
		for (var i = 1; i <= 3; i++) {
		  setTimeout(function() {
			console.log(i); // ❌ prints 4,4,4 (classic issue)
		  }, 1000);
		}
		
		- What happens:
			1. var i is function-scoped, not block-scoped.
			2. setTimeout is asynchronous, so the callback runs after 1000ms.
			3. By the time the callbacks run, the for loop has finished, and i is now 4.
			4. So every callback prints 4. ✅

		// Fix using closure
		for (var i = 1; i <= 3; i++) {
		  (function(j) {
			setTimeout(function() {
			  console.log(j); // ✅ prints 1, 2, 3
			}, 1000);
		  })(i);
		}
		
			1. IIFE creates a closure capturing the current value of i (j).
			2. Preserves the correct value for each callback. ✅

