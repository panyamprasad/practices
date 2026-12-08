
---> 1. Serverless Framework Explanatino? How it will work? How will configure this?
		1. Serverless Framework is a nodeJe tool. 
		2. We can use this easily deploy, configure, and Manage the AWS services and Lambda based applications.
		3. It will Automatically create the Lambda functions
		4. Create the Api Gateway Routes
		5. Create the tables
		6. Automatically we can configure the event like SNS/SQS 
		7. Insted of manuvaly we can give the IAM roles and permissions 
		
		Typical Serverless Architecture:
			Client --> Api Gateway --> Lambda --> DynamoDB (Read/Write)
											  --> SNS topic (Publish Event) --> [Lambda Subsciber]
											  --> SQS Queue for Async calls
											  --> [S3 Bucket] (Upload / Trigger event)
											 
---> 2. How will create Lambda function using serverless.yaml?
		1. In yaml file we have the functions section, here we can define one or more lambda functions.
		2. Inside the lambda function we define the handler name, it is define the function path.
		3. Under the events we can define the https method: Like post/get/put what we required.
		4. And we can define the endpoint also like /users, /user/{id} like that.
		5. And If we need to give the CORS access we can define cors also. It will provide the access for other Domins/ports.
		6. And in yaml we have the IAM secion there we can provide the roles and permissions.
		
--->	Similarly we can configure the SNS trigger in yaml:  For Example if we trigger any lambda through the SNS 
		1. First we can define the lambda name under the functions.
		2. Under events, insted of http method we can add the sns trigger.
		3. We can either create a new SNS topic or else we can use the Existing topic ARN.
		4. When message or event publish to sns this lambda will trigger.
		
		Similar to we can configure the dynamoDB also.
		
		Once we deploy this file automatically Lambda, apiGateway, dynamoDB tables, SNS topic everything will be created automatically.
		There is no manuval work on this.
		
---> When you deploy, the Serverless Framework internally uses AWS CloudFormation (not CDK) to create and manage the resources
	
	--------------------------------------------------------------------------
	
---> Manuvaly How will create the web API:
		1. First we have to write the Lambda function with business logic.
		2. Create a lambda function in aws console and upload the code or zip file.
		3. Use the test option we can test the lambda in the console.
		4. If we want to test through the API Gateway, We should creat HTTP or RestApi from apiGateway.
		5. Define the routes like /users, and define the methods like get/post etc.
		6. And deploy the API to dev and it will provide the url.
		7. If we want to access the api URL in browser we can enable the CORS.
		8. And the lambda needs the IAM permissions for dynamoDb or s3 bucket accesss, we should add that configuration also.
		
	--------------------------------------------------------------------------
	
---> Serverless Framework Advantages & DisAdvantages:
		1. Bsically serverless framework means, we don't bother about the server, we just write the code and deploy it. Everything will create automatically.
		2. And it will supplort multiple Clouds like AWS, Azure etc.
		3. Payment also how much we use that much only we can pay.
		4. Auto Scaling: It means if many users came it scale up otherwise it will down.
		5. Faster deploymnet: Ussing yaml we can deploy easily we don't have any manuval work
		6. Eazy integration: we can integrate multiple services easily.
		
	DisAdvantages:
		1. Clod start.
		2. Execution time only 15min
		3. Debugging is complex: Local it will be hard, we have to debug through the cloudWatch
		4. 
