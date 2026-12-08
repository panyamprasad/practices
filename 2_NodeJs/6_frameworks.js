
---> What is the Frameword? What are different frameworks in NodeJs?
		1. Framesworks are provide structure, organization and common utilites for develop web applicaitons and web api's.
		2. It is help develper to build applications in faster.
		3. Advantages:
			a. Productvity
			b. Communinity
			c. Security
			d. Performance
		4. In nodeJs ExpressJs is popular framework.
		
	-----------------------------------------------------------------

---> ExpressJs:
		1. ExpressJs is a simple and powerful framework in nodeJs.
		2. It is help us to build web servers and web api's.
		3. ExpressJs provide routing, middleware to build web applicaitons in faster and cleaner way without using the plain http methods.
	
	-----------------------------------------------------------------
	
---> Why Choose ExpressJs?
		I'd choose expressJs because we can build web applications in simple and faster way using the rounting and middleware's without using the plain http methods. And it's have the huge npm modules.
			1. simple and fast
			2. routing -- Handle multiple url's
			3, middleware -- Use the auth, logging, and error handling
			4. fixable -- use small and largs apps
			5. ecoSystem -- It has the huge Npm pacakges
			
	-----------------------------------------------------------------
			
---> Middleware:
		1. Middleware is a function in expressJs. It will run between request and response.
		2. It will modify the request and run the logic (like authentication or logging) and it's decide whther should continue or stop the execution.
		3. The middleware pattern is 3 parameters (req, res, next).
		4. There are different types of the middleware's are there in expressjs.
			1. Build-in middleware : It has differnt build-in middleware are there like 
				- express.json(), 
				- express.static().
			
			2. Third-party middleware: These are extrnal packages, we should install using npm.
				- Cors: Using this enable the cors to allow or restrict the API access from different domines.
				
			3. Error handling middleware : Error handling will define with four aruguments (res, req, err, next)
			
			4. Custom middleware : If we need we can crate our own custom middlewares for logging purpose and authenticaiton.
	
	-----------------------------------------------------------------
	
---> What is Cors? - Cors Origin Resouce shring
		1. By default browers block the request coming form different domain/ ports for security purpose.
		2. So backend should give the permission to access the request.
		3. In Serverless we can add each and every http event, we should add the CORS property as true.
		4. Inside the Lambda function manual way, we should add in headers.
		5. In Express before routing we should Enable the Cors.
		
		🟢 6. When does CORS apply?
				1. Only in browsers not in tools like postman or cURL.
				2. Ex:
					FrontEnd --> https://app.example.com
					BackEnd: --> https://api.example.com
				3. So the back end will restrict the frontEnd request unless we enable the CORS in backend.
				
		🟢 7. There are three main headers are there:
			1. Access-Control-Allow-Origin : Here we can delcare the domin.
			2. Access-Control-Allow-Methods : Lists allowed http methods like post/put/get
			3. Access-Control-Allow-Headers : Here we can declare the specific custom headers like Content-Type, it will allow the browser to send the proper request like applciation/json, applicaiton/pdf or image etc...
			