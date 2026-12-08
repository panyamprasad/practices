
--->1. How to increase Performace in NodeJs? What are those?
		1. We have to use asynchronous functions and non blocking code.
			- Basically nodeJs is single threaded, even it will handle the multiple asynchronous operations without blocking the code using the event loop.
			
		2. We have to use Caching: 
			- Caching means local stroage, instend of every time fetching the data from db or services we have to store the data in memory and use it Due to this we can stop the db calls and improve the performace. (Redis).
			
		3. Optimize the Database Queries:
			- We have to reduce the database queries and we should use the Index insted of scaning the full table.
			- And Use the pagination, it will handle the large data, and every time it will get limitted records.
			
		4. Use the Clustering:
			- Basically nodeJs runs single CPU core by default.
			- Clustering means it will create multiple processes using CPU cors, and handle the multiple event symantanisoly.
		
		5. Maintain the Layers:
			- Due to this we can reduce the functionality and maintain the unique code and every lambda we have to use Layers.
			- Benefit of reduces duplication and deployment size, increase the performance.
		
	------------------------------------------------------------------------------
	
--->2. What is Event loop in NodeJs?
		1. Event loop is the core mechanism in NodeJs, it allow to handle the asynchronous operations without blocking the code execution.
		2. There are different phases are the to execute the code in event loop.
			- Timer Phase: In this phase the event loop will execute the setTimeout() and setInterverl() events.
			- Input callBacks: In this phase the event loop will execute the input event such as reading the file.
			- Pull Phase: This phase it will check new input event and execute it.
			- Check Phase: This phase it will execute setImmediate() event.
			- MicroTasks: This is the important phase because here it will execute the all asynchronous tasks like Promices, async/await functionality.
			
		3. The event loop is never end until the main loop is terminated.
		4. In Event loop code execute like:
			- First synchronous task will execute
			- Second micro tasks will execute. ( Promises, async/await )
			- Third Macro tasks will execute. ( setTimeout, setInterval, setImmediate)
			
--->3. Event loop also blocking will happen if I have the 10 promises calls 11th one sync call came and at 12th macroTask came I mean setTimeout.
		
		- This senario the code will execute 1st sync then micro and macro tasks will execute.
		- If in the event loop if we have the heavy synchronous work, it will be block the code.
			- Ex:
				console.log("Start");

				setTimeout(() => console.log("Timeout"), 0);

				for (let i = 0; i < 10; i++) {
					console.log("Processing " + i);
				} // heavy sync work

				console.log("End");
			
		- If the promises or asynchronous tasks like fetch, db call, any services calls, it will hold the process and execute the remaing event, here there is no blocking.
			- Ex:
				console.log("Start"); // 1️⃣ Synchronous

				setTimeout(() => {
				  console.log("setTimeout callback"); // 4️⃣ Macrotask
				}, 0);

				Promise.resolve().then(() => {
				  console.log("Promise then callback"); // 3️⃣ Microtask
				});

				async function fetchData() {
				  console.log("Inside async function"); // 2️⃣ Synchronous (function body start)
				  const data = await Promise.resolve("Data loaded"); // waits here
				  console.log(data); // 5️⃣ After microtasks (resolved promise)
				}

				fetchData();

				console.log("End"); // 2️⃣ (still sync)
	
	------------------------------------------------------------------------------
	
---> 4. How do you monitor and optimize Node.js applications in production?
		1. To monitor the NodeJs Application we can use the tools Like:
			- CloudWatch
			- XRay
			- Metrics
		2. Use this we can find the logs, CPU usage, Memory Usage, response times everything. If any thing went wrong will find fix the issues.
		
		3. For Optimization purpose, always we have to follow the Modularization code. Write the small and reusable functions.
		4. Use the ESlint or SonarQube to follow the coding standareds.
		5. Always use the asynchronous oprations to develop the functionality.
		6. Use the caching to increae the performance.
		7. Optimize the Database Queries insted of full table scan.
	
	------------------------------------------------------------------------------
	
---> 5. How do you implement worker threads or clustering in Node.js?
		Cluster:
			1. Basically nodeJs is single thread and it will use single cpu core by default.
			2. Using the cluster we can create the multiple processes using the same cpu port.
			3. So it can be handle multiple tasks parallel.
			
		Worker Thread:
			1. Basically use this for heavy tasks like file processing, image Processiong , large calculations.
			2. Insted of blocking the main loop, it will use the different thread.
			
	