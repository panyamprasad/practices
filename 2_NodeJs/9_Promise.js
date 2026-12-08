
---> What is the Promise? What are the those methods? Why can use those?
		Promise:
			1. Promise is used to handle the asynchronous operations without blocking the code.
			2. In Promises we have the different stages to execute the code.
				- Pending: In this stage code will be in inprogres.
				- Fulfilling: This stage code will be successfully executed and return the result.
				- Rejected: This stage if something went wrong throw the error.
			3. And Using the then() and catch() methods we can execute the code.
				- then() - Using for successfully
				- catch() - Using for failure
			4. But using the then() it will be create multiple chaining process, due to this it can be hard to read & debug the code.
		
		Methods In Promise:
			1. then() : Using for success.
			2. catch() : Using for failure 
			3. finally() : whether success or failure both senarios it will be execute.
			4. Promise.all() : Runs the many promises together, if any one fail it will returun catch.
			5. Promise.race()
			6. Promise.allSettled()
			7. Promise.any()
		
		Ex:
			function getData(){
				return Promise((resolve, reject) => {
					setTimeout(() => {
						resolve("user data");
					}, 2000);
				});
			}
			getData()
				.then((data) => console.log(data));
				.catch((data) => console.log(err));
				.finally(() => console.log("Completed"));
		--------------------------------------------------------
		
---> What is Promise.all():
		1. Promise.all() method is used to run multiple promises at the same time.
		2. And it will give the result when all promises complete.
		3. Club the all result to single array and provide the result.
		4. If any thing is fail it will throw the error.
		
		Use:
			1. If we have the multiple asynchronous tasks, that we can execute at same time. 
			2. But we have to do something after this will use the Promise.all().
		Ex: 
			1. Load the multiple api's before showing a page.
			2. Fetch the data from multiple servers.
			3. Upload mulitple files together.
			
		Coding Ex:
			let getData = new Promise((reslove) => 
				setTimeout(() => {
					resolve("GetData")
				}, 2000);
			)
			
			let getUser = new Promise((reslove) =>(
				setTimeout(() =>{
					reslove("GetUser");
				}, 30000);
			)
			Promise.all([getData,getUer])
				.then((values) =>{
					console.log(values);
				})
				.catch((error) => {
					console.log(error);
				})
		--------------------------------------------------------
		
---> What is Promise.allSettled():
		1. It is similar to all(), but if any thing fail also it will give the result for success services.
		2. It will not stop the process.
		3. if you want to know about both success and failure
	
---> What is Promise.any():
		Using the any we can get the which one is first complete the process will get it, we don't need to brother about failure.
	
---> What is Promise.race():
		Using this we get the result whather it will success or filure.
		
		