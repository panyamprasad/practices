
---> 1. How will do the error handling in NodeJs?
		1. Error Handling is very important, In nodeJs we can do error handling in two levels.
			- Route Level
			- Application Level
			
		2. Route Level: 
			- In this level we can use the try-catch in async functions. If something is went wrong we can send the error to the next() middleware.
		3. Application Level:
			- In this level we can use the Express middleware and we can hanlde the errors, here we can catch the errors and we send the strutured format to user.
		4. How will handle the 400, 401, 403, 500 erros?
			- For the 400, 401,403 and 500 related errors we can define the error messages in our code.
			- If any invalid request data came we send the 400 status code.
			- If User not authenticated we can send the 401 status code
			- If User authenticated but no permission we send 403 forbidden status code.
			- If any codeing or interner server error we use 500 status code.
		
		5. Centralized Error Handling:
			- Create a single error handle module and throw the custom erros anywhere from the code.
			- It will help to consistency across the app.
		
		---------------------------------------------------------------------------------
	
---> 2. How do you handle errors in asynchronous code in Node.js? Give examples using callbacks, Promises, and async/await.
		- Basically will handle the errors in two ways.
			1. Route level: using the try/catch block we can handle the errors.
			2. Application Level: This level we can use the middlewares and send the strutured format errors to client. 
		
		- And in NodeJs we can handle errors in different format based on the async pattern.
			1. callbacks
			2. Promises
			3. Async/await
			
		1. Callbacks:
			- In callbacks we can use the error first callback pattern.
			- First we verify the error then will do the business logic.
			- Ex:
				fs.readFile('file.txt', 'utf-8', (err, data) => {
					if(err){
						return;
					}
					console.log(data);
				});
			
		2. Promises:
			- In Promise we can use the .catch() method for error handling.
			- Ex:
				fetchData()
					.then(data => console.log(data))
					.catch(error => console.error(error));
				
		3. Async/await:
			- Here we can use the try catch block to handle the error.
			- Ex:
				function getData(){
					try{
						
					}catch(err){
						console.log(err);
				}
		
		4. Application-Level Error Handling: 
			- In this level we can handle the error handling using the middleware with expressJs.
			- Ex:
			
				app.post('./user/:id', async(res, req, next) => {
					try{
						const user = await fetchData('');
						if(!user){
							const err = new Error('User not found');
							err.statusCode = 401;
							throw err;
						}
						res.json(user);
					}catch(error){
						next(error);   // Here it will pass to middleware
					}
				})
				
				// Global Error handling middleware
				app.use((err, req, res, next) => {
					console.log(err.stack);
					const statusCode = err.statusCode || 500;
					res.status(statusCode).JSON({
						success: false,
						message: err.message || 'Internal Server Error',
					});
				});
			- This will provide structured format error to client.
			
		---------------------------------------------------------------------------------
		
		
	
