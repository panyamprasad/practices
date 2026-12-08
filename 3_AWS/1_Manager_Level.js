
---> 1. What is AWS Lambda? What is the Advantages & DisAdvantages?
		1. AWS Lambda is the serverless compute service in the AWS cloud.
		2. We can run the code without maintain any servers, aws handle everything.
		3. And Based on the event or trigger the lambda call will happen. 
		4. For different ways we can triger the Lambda functions.
			- From the API Gateway throught the route with the endpoint.
			- From the DynamoDB : If any record insert or delete we can trigger the Lambda
			- From SNS & SQS : This is asynch process here also we can configure the lambda functions once the event came to sns, the lambda will trigger.
			
		- Advantages Of Lambda Function:
			1. No need to worry about the servers.
			2. And it is more scalable, it can handle the more requests.
			3. Cost: How much we use that much only we can pay, there is no cost for ideal time.
			4. Flexibulity: It will support multiple languages like JAVA, CoBal, Node, Python etc...
			5. Integration: Using Lambda we can connect multiple aws services.
		
		- DisAdvantages of Lambda Function:
			1. Lambda Execution time is only 15 min. If it's take more than this will get the time out error.
			2. Cold Start
			3. Memory size only 10gb, if increage more than this it will throw an error.
			4. Deployment Package size 10Mb, if more than this we have to use S3 for storage.
			
		-----------------------------------------------------------------------------
		
---> 2. Coming to the Lambda: 
			Is there any way to increase the execution time more than 15min? 
			Is there any way to increase memory size more thatn 10gb? 
			Is there any way to increase deployment size more than 10mb?
			
		1. Lambda Execution Time (Timeout):
			- Max 15min we can't increase this time.
			- If want more execution time we have to split the functionality to multiple lambdas.
			- Use the step functions we can invoke multiple lambdas.
		
		2. Lambda Memory Size:
			- Max 10Gb, we can't increase it.
			- If size is more than this, we have to use the streams to load the data chunk by chunk.
			
		3. Lambda Deployment Package Size:
			- Max 10Mb, we can't increase it.
			- If we have more than this we should use the S3.
			- And use the container image it will store upto 10gb.
			
		-----------------------------------------------------------------------------
		
---> 3. Difference between S3, DynamoDB, RDS — when to use each?
		1. S3:
			- S3 means simple storage service.
			- Use this we can store the large files from Kbs to Tbs.
			- Store Videos, audios, images, documents.
			
		2. DynamoDB:
			- It is noSql database.
			- It will store the Json data as well as Key value pairs
			- It is schema less
			- It is very fast for high-traffic applications.
			- Used Event driven and microServices applications.
			
		3. RDS:
			- RDS means Relational Database System like MYSQL, PostgreSql
			- Use this we can store data in tables, rows and coloums.
			- Use the joins 
			- It is fixed schems, we have to maintain advance schema.
			- Use this when we need complex database queies and transactions
			
		-----------------------------------------------------------------------------
		
---> 4. How does API Gateway integrate with Lambda?
		1. Basically if any http request or event came from the browser/mobileApp/ any client to the API Gateway.
		2. First API Gateway decides which Lambda function is invoked for perticular request.
		3. After that Gateway verify the request details, and validate the Authentication/Authorization.
		4. If the request is not valid it will thorw an error.
		5. If it's valid routing the lambda function.
		6. And Lambda execute the business logic and connect to the other aws services like dynamoDb, s3  get the response.
		7. Collect the response and submit to the gateway.
		8. Gateway recevie the lambda response and submit to the client/browser/mobile app.
		
		-----------------------------------------------------------------------------
		
---> 5. Explain SQS vs SNS — when would you use each?
		1. SNS:
			- SNS means simple notification service, basically use this to send the notifications from one publisher to multiple subscribers.
			- We have the multiple subscribers like Lambda, SQS, SMS, Email and other services.
			- Use this send the notification.
			- Tigger the multiple services with single event.
			
		2. SQS:
			- SQS means simple Queue service. It will collect and store the events.
			- The event will store until the subscribers pull the event. Once it will pull out it will be delete.
			- Mainly use to store the event.
			- Decoupling the microservices: It means every service is independent. And each service have the saparate queue.
		
		-----------------------------------------------------------------------------

---> 6. How to design a serverless, scalable system on AWS?
		- To design and develop the serverless systm:
			1. First we have to use the AWS Lambda for implement the business logic.
			2. Use the managed database: Whether is it RDS or nosql what ever it is, we can setUp it.
			3. Use th S3 bucket for storage purpose for large files, vidoes, images.
			4. For messaging and events purpose we have to use the SQS/SNS.
			5. For Routing purpose we have to use the API Gateway, it is entiry point to the backend service, we can create, publish and manage the api's.
			6. And Monitoring and debugging purpose we have to use the cloud watch & metrics & x-ray.
			7. And Security, basically we can use the authenticaion/authorization. And IAM Roles & Policies. Use this IAM Roles policies to connect the database, sns/sqs queaus.
			
			8. Most of the thing to develop these all things we have deside the archteture and design patteran. if large applicaiton we have to chose microservices archteture, Event-driven desgin patteran.
			
		-----------------------------------------------------------------------------
		
---> 7. How do you manage environment variables and secrets in AWS Lambda?
		1. Environment varibles are used to store the configuration.
			- Database URL & Names.
			- API Endpoints
			- Region Names
			- We can define this in the serverless yaml file.
		2. Lambda can read this variables at the runtime. Using the process.env.Variable_Name in NodeJs.
		
		3. Coming to Secrets:
			- We can't define the secrets, passwords in the yaml file.
			- We can use the secret manager and store it in the cloud.
			- Lambda can read it at run time using the secretKey.
			- Make sure before fetch the secret we need IAM permissions and we have to install the secrets-manager dependency.
			- Ex: 
				- Secret Name: myApp/dbCredentials
				- Inside this we have the below details in JSON format
					{
					  "username": "admin",
					  "password": "mypassword123",
					  "host": "db.example.com"
					}
				- Inside lambda we have to pass the secretName like below and we fetch the details.
					const secretName = "myApp/dbCredentials"; // 👈 The exact secret name
					const data = await secretsManager.getSecretValue({ SecretId: secretName }).promise();
		
		-----------------------------------------------------------------------------
	
---> 8. ✅ Explanation of Recently Implemented Lambda Function (getFundList)

			1. Recently, I implemented a Lambda function to fetch the fund list.
			2. This API is designed to get the list of available funds based on inputs such as companyNumber, accountType, state, and a few other parameters.
			3. First, I performed input validation to ensure all required data is present — mainly companyNumber and accountType, which are mandatory
			4. Then, I created a session ID from the external FIS system, which is used for authentication before fetching any fund data.
			5. I used Promise.all() to fetch data in parallel from multiple sources to improve performance.
			6. The data is fetched from three different services:
			7. FIS (for company-specific fund data)
			8. USAA (from another Lambda function)
			9. Fund Rules (from a database table)
			10. Once all three responses are received, I merged the FIS and USAA fund data based on the fund rules.
			11. Then I mapped, sorted, and removed the unused or excluded funds to prepare the final fund list.
			12. Finally, the API returns the processed fund list as a response.
			13. For error handling, I used a try/catch block. For performance, I used Promise.all(). And for logging, I used our shared logger utility to log request details and process flow.
			
		-------------------------------------------------------------------------------
		
---> 9. Roles & Responsibilities in current porject?
			1. In my previous project, I worked as a backend developer mainly using NodeJs and AWS Lambda to build the restFul api's.
			2. The main responsibilities are to develop the api's, writting the unit testcases, and improve quality of code, and also review the other team members work.
			3. And also I refectoring the existing code, basically our project came from  Cognizent team, bascically that time they didn't useing the sonarQube, when its came to use client added the SonarQube, so we verify the issues, and started the fixing on it.
			4. Apart from this I have participating the grouming calls and sprint planning. And Before sprint start I groming the stories and estimating the points.
			5. And I am joining the production release call, if any issues face will co-ordinate with team members resolving the smothly.
			6. Daily we have the two standUps morning and evening, I will participate those and will discuss about the current sprint stories and progress.
			7. After evening standUp we have the technical sync call, will join there and discuss with new features stories with arechtech team, if we face any issues in current sprint those also will discuss.
			8. After techSync we have the SOS call, this call everyone should join and each team should give the daily updates to client.
				- These are my daily roles and responsibities.
		
		--------------------------------------------------------------------------------
		
