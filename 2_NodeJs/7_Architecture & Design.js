*
---> 1. How do you structure large Node.js applications?
		1. For large-scale Node.js applications, we can follow a microservices architecture and event-driven design patterns.
		2. Microservices allow us to divide a large application into smaller, independent services, each responsible for a specific functionality.
		3. Each service is independent, can be developed using different technologies if needed, and can be deployed separately.
		4. Services communicate with each other either through synchronous HTTP APIs or asynchronous event-driven mechanisms.
		5. Synchronous API calls are blocking — if one service is down, it can affect other services.
		6. To avoid this problem, we use event-driven communication: one service emits an event, and other services listen and react to it.
		7. Asynchronous events decouple services, so if one service goes down, it does not impact others.
		8. For error handling and reliability, we can implement retry mechanisms and Dead Letter Queues (DLQs).
		9. For more complex distributed transactions, we can use the Saga pattern to revert or compensate operations if a failure occurs.
		
	--------------------------------------------------------------------------------
	
---> 2. How do you handle scalability in Node.js?
		- Basically nodeJs is single thread, but it uses an asynchronous, non blocking code. So it follow the below steps to handle the scalability.
		1. Use the Event loop
		2. Maintain the asynchronous functions.
		3. Maintain the clustering
		4. Use the caching
		5. Use the microServices / Event Driven architecture.
	
	--------------------------------------------------------------------------------	
	
---> 3. How do you manage memory leaks and performance issues in Node.js?
		1. First we have to know the what is memory Leak: Basically if any function or program store the variables, data in memory, after that we didn't refer that data anywhere, and we can't remove that data, so it will impact the avilable memory. Due to this memory leack will happend.
		2. To overcome this problame we have to reduce the global varibales and cleanUp the timers, intervel if we dont need no longer.
		
		