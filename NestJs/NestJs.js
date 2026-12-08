--->1. What is NestJs?
		- NestJs is a progressive NodeJs framework, Use this we can build effictive, scalable server side applications.
		- It will support typeScript, and it will provide the features like static typing and decorators.
		- It will use the modular architecture, and it will segregate the functionality as modules like controllers, services etc.
		- It will inspired by Angular architecture.
		- And It will includes a powerfull dependency Injection system, and it will manage the dependecies along with different components.
		
	   What we can build using NestJs:
		- Use this we can build the Restful API.
		- Graphql API's
		- MicroServices
		- Real time applications
		
---> 2. NestJs Architecture?
		- NestJs is build around three core building blocks.
			- modules
			- controllers
			- Providers(Services)
		
		- Modules:
			- Modules are the building blocks of the NestJs applications.
			- Every application have at lease one root module.
			- And additionaly if we need new feature modules, we can create and organize those.
			- Module is combined of multiple components like ( Controllers, Services, providers).
			
		- Controller:
			- Controller is used to handle the incoming http requests and return the responses.
			- It will define the routes and Each transfer to business logic to services.
			- Each controller is associated with a specific route prefix.
			- In controllers we have the different types fo decorators like	
				- @Controller()
				- @Get()
				- @Post()
				- @Param()
				- @Body()
				- @Query()
			
		- Providers(Services):
			- Services are responsible for business logic and data handling.
			- It have the @Injectable decarator and can be Injected into controllers or other providers.
			
---> 3. Dependency Injection?
		- Dependency Injection is a design pattern, where a class recevies its dependecies from the outside instead of creating them itself.
		
	
---> 4. Postgres:
		- UserName: postgres
		- Password: admin1234
		- Port: 5432
		
---> 5. How we can create a repositary from an Entity.. and we can inject that repositary in service.
---> 6. Cascading:
		Cascading is the feature of TypeORM, it will automatically perform relational operations like saving, updating, deleting on associated entities when we perform those operations on the parent entity.
		
---> 7. Eager Loading:
		Eager Loading is the feature in typeORM, it will fetch the an entity from the database, it will get the related entities like one to one, one to many and many to many realtion entity data also will fetch without having the specific login in the query.