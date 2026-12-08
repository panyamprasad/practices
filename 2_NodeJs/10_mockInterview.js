

---> 1. Suppose you have a CPU-intensive task (e.g., image processing or large JSON parsing).
		How would you handle it in Node.js without blcking the event loop?
		
		- When working with CPU-Intensive tasks in NodeJs  - Such as imageProcessing or Large JSON parsing. These are block the event loop.
		- There are several strategies to prevent that:
		
		1. Using Worker Threads:
			1. It will allow the javeScript to run multiple work threads.
			2. Each work thread has its own event loop
			3. This keeps main thread free to handle client requests.
		
		2. Use Streams for Large Data:
			1. Instend of loading the full data at once to memory use the stream will load chunk by chunk.
		
		3. Use the s3 multipart upload, it is perfect for large files.
		4. Use the cluster, we can create the multiple processes using the same cpu ports.
		
		-----------------------------------------------------------------------------------
		
---> How to Generate the JWT Token and what are the required to generate token?

		import jwt from 'jsonwebtoken';

		async function generateToken(){
			const payload = {
				userId: 1001,
				email: 'helloprasad88@gmail.com',
				role: 'admin'
			}
			const secretKey = process.env.SECRET_KEY;
			try{
				const token = jwt.sign(payload, secretKey, {expiresIn : '1h'});
				return token;
			}catch(err){
				console.log(err);
			}
		}

		app.post('./login', (req, res) => {
			const user = {id: 1001, email: 'helloprasad88@gmail.com', role: 'admin'};
			const token = generateToken(user);

			res.json({
				message: 'Login  successfully',
				token: token
			});
		});
		
		------------------------------------------------------------
	
---> Fetch the data from two services and club to one response

		import fetch from 'fetch';

		async function fetchData(){
			const usersLink = 'https://api.serviceA.com/users';
			const ordersLink = 'https://api.serviceB.com/orders';

			try{
				const promises = [fetch(usersLink), fetch(ordersLink)];
				const result = Promise.allSettled(promises);

				const response = {
					users : [],
					orders : [],
					errors : []
				};

				if(result[0].status === 'fulfilled'){
					response.orders = await result[0].value.json();
				}else{
					response.errors.push({
						service: 'Service A',
						message: result[0].reason.message
					});
				}

				if(result[1].status === 'fulfilled'){
					response.users = await result[1].value.json();
				}else{
					response.errors.push({
						service: 'Service B',
						message: result[1].reason.message
					});
				}

				return response;
			}catch(err){
				console.log(err);
			}
		}
	
	-------------------------------------------------------------------------
	
---> find duplicates

		const arr = [1,2,3,4,2,3,5,6,1];
		
		function findDuplicates(arr){
			const seen = new Set();
			const duplicate = new Set();
			
			for(let val of arr){
				if(seen.has(val)){
					duplicate.add(val);
				}else{
					seen.add(val);
				}
			}
			return [...duplicate];
		}
		
		console.log(findDuplicates(arr));
		
	---------------------------------------------------------------------------
	
---> 
