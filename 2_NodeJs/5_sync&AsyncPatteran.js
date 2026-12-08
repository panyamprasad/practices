
---> 1. What is difference between synchronous and Asynchronous patterns in NodeJs?
		Synchronous:
			1. In Synchronous we can execute the code line by line.
			2. If one event start the execution until it's finish the next event will not execute.
			3. So Here code will blocking. and perfomance issues will come.
			
		Asynchronous:
			1. Using Asynchronous we can execute the multiple task symantaniosly without blocking the code.
			2. In nodeJs we have different patterns are there to handle the asynchronous process.
				- Callbacks
				- Promises
				- async/await
				
			3. CallBacks:
				1. Callback is one of the way to handle the asynchronous operations.
				2. Using callback we can create the nested callbacks, it means callbcak inside callback like that it will create.
				3. Due to this nested callbacks, callback Hell will happen.
				4. Due to this we can hard to read, debugg and maintain the code.
				
			4. Promises:
				1. To overcome the callBack hell issue nodeJs introduce the Promises.
				2. Using this we can execute the Asynchronous event in different stages like:
					- Pending : It means code is inprogress
					- Fulfilling: It means code is successfullly Executed.
					- Rejected: If face any issue.
				3. Like this it will execute. In this process it will use the then() and catch() methods for success and failure purpose.
				4. Due to the then() there will be multiple chaining will create.
				5. This is also block the code
			
			5. async/await:
				1. To overcome above two issues NodeJs using the async/await process.
				2. Using the async we can declare the function and it will return the promises.
				3. Using await we can hold the functionality until we get the response from the promises, whethere it is success of failure.
				
	------------------------------------------------------------------
	
---> 2. 
					