
---> 1. How to Maintain the security in nodeJs? Where to store the tokens? 
		1. Present interconneted world API security is not optional it’s mandatory.
		2. The main goal of security are.
			- 1. Identification
			- 2. Access control
			- 3. Data Protection.
		3. So the security we can maintain using the JWT tokens, like
			- 1. Authentication
			- 2. Authorization
			
		4. Authentication: Authentication means it will identify the user identity.
		5. Authorization: After user identity, based on the user data we can provide and give the access or permission to the user.
		
	How the Authentication & Authorization will work:
		1. If any user login the server or website using the credentials, server verify the user details and genarate the JWT token useing the JSON web token dependency.
		2. The server send this token to the browser or client, and it will store in session memory or secrite memory.
		3. After every request the client should send this along with request headers.
		4. Server verify the token, if it is valid, the request will moving forword to backend.
		5. Based on the request server collect the response and give back to the client or browser.
		6. Like this the authentication will work.
		
	Storage of JWT token:
		1. But storage is main important, basically to store the token in session it's not preferable.
		2. So better to we can genarate the token and give to browser via HTTP-only cookie.
		3. And Always use the strong secret keys.
		4. Because it will not accessed via javaScript. And it is protect from XSS attacks.
		5. And browser stroe the securly, and automatically it will send on every api request.
		
	------------------------------------------------------------------------------
	
---> 2. Different Types of Authntications?
		Types of Authentications:
			- Basic Authentication
			- Session Based Authentication
			- Token Based Authentication
			- OAuth 2.0
			
		Basic Authentication:
			1. Here user send the user details via base64 encoded format.
			2. It is simple but not secure
			3. Useful for simple API's, not in producation public APIs.
			
		Session Based Authentication:
			1. Here after user login with credentials, server store the credentials and genarate the SessionID.
			2. And it will give to the user, after every request the user should use this ID.
			3. Server verify the Id and give the response.
			4. Uses:
				- In treditional web api's like login, dashboard etc..
				- When we control both frontend  and backend will use this.
			
		Token Based Authentication:
			1. Here after login user Server take the details and create the JWT Token.
			2. This token includes user data like userID, Role, expire time and SerectKey.
			3. And server give this token to browser or user via HTTP cookie only
			4. And the browser store this token after every request it will send via headers.
			5. Server verify the token and give the proper response.
			6. Uses:
				- Basically it will use in microServices
			
		OAuth 2.0:
			1. OAuth 2.0 used when we want to login through the third party applicaitons, like Google, Facebook or any other, we don't need to use the user data, we can directly access the response.
			2. In NodeJs we can use the Passoort.js library, and cofigure the strategy, redirect to login and get the token and user info.
			3. Benefits of No password storage, secure and eazy to integrate.
			
	------------------------------------------------------------------------------

---> 3. What is different between JWT & Coginito?
		1. Both are same there is no difference, using for security purpose.
		2. But Using the JWT, we can manuvally handle the everything, create, verification, refresh token, storage everything.
		3. But Using coginto everything will takecare in cloud, there is no manuvall work.
		
	------------------------------------------------------------------------------
	
---> 4. What is difference between Access Token and Refresh Token?
		1. Basically when we genarate the token that time both access and refresh tokens will genarate and provide to user.
		2. Difference is access token has the only 15 to 20 min expire time, but refresh have 7 to 30 days expire time is there.
		3. Once access token time complete we use the refresh token and re-genarate the access token.
		4. Benifit of this it will ignore the sign process. Due to this session will continue.
		
	------------------------------------------------------------------------------
	
---> 5. Password Stroage Security?
		1. Password stroage is very importent, and it is critical.
		2. Never store the plain passwords in database.
		3. Always use the hasing mechanisam and we should convert the password into irreversable string, and should store.
		4. Hasing mechanisam means we can use the bcrypt or Orgon2 and we convert the password.
		5. Ex:
			const bcrypt = require('bcrypt');
			async function test(){
				const convertPassword = await bcrypt.hash('MyPassword$123', 10);
				console.log('CovertedPass : ', convertPassword);
				const isMatch = await bcrypt.compare('MyPassword$123', convertPassword);
				console.log("Is Match : ", isMatch);
			}
			test();
	
	------------------------------------------------------------------------------

---> 6. How do you secure a Node.js API?
		1. First we have to use the Authentication & Authorization tokens.
		2. Then we have to maintain the Data Protections : It means
			- Saved the senstive data using the hashing mechanisam, ecypting
			- Always validate the input data.
		3. Allow the CORS configuration only trusted domains.
		4. Avoid to show the unnecesarry information.
		5. Session Managemnet - Insted of store the token or session id in session we should use the HTTP-Only, Secure
	
	-------------------------------------------------------------------------------
	
---> 7. How to Generate the JWT Token and what are the required to generate token?
		1. To generate the token we need three main things.
			- Payload --> It includes user data like userID, Email, Role like....
			- Secret key --> It is look like strong password.
			- JWT library --> Used this we can generate the token.
		
		2. When user login successfully, the server create the JWT token using the user data and secretKey.
		3. 1st we have to install jwtwebtoken
			- npm install jsonwebtoken
		4. generate the token function like below:
		
			import jwt from 'jsonwebtoken';

			function generateToken(){
				const payload = {
					userId: '1001',
					email: 'helloprasad88@gmail.com',
					role: 'admin'
				}
				const secretKey = process.env.SECRET_KEY;
				try{
					const token = jwt.sign(payload, secretKey, {expiresIn = '1h'});
					return token;
				}catch(err){
					console.log(err);
				}
			}
			
		5. Send the token to client like below:
			
			app.post('./login'. (req, res) => {
				const user = {id: 10001, email:'helloprasad88@gmail.com', role: 'admin'};
				const token = generateToken(user);
				
				res.json({
					message: 'Login successfully',
					token: token
				});
			});
			
		6. After every request client send this request in the header.
		
	-------------------------------------------------------------------------------
	
---> 8. How to verify the token when we recevied from client?
		1. The client send the token in header to server.
		2. The server uses the same secret key that it used when the token was originally generated.
		3. The token itself has three parts:
			- Header → contains the algorithm and token type
			- Payload → contains user data (like userId, email, etc.)
			- Signature → ensures the token hasn’t been changed
		4. The server then recreates a new signature using:
			- the header
			- the payload
			- and the same secret key
		5. The server compares the new signature with the signature inside the token.
		6. ✅ If both signatures match, the token is valid and the request is allowed.
		   ❌ If they don’t match, it means the token was modified or invalid, and the request is rejected.
		   
		   const decoded = jwt.verify(token, secretKey);

	-------------------------------------------------------------------------------
	
---> 9. What is difference between http & https?
		1. Http is not secure, but https is Secure
		2. http not encrypt the data, in https data is encrypted.
		3. In http data is not protection, but in https data is protected because we can encrypt the data.
	
	-------------------------------------------------------------------------------
	
---> 10. JWT security from Serverside & Client Side?
		
		- Server side Security:
			1. Always use the strong secretKey. And should we keep this secretKey in the environment varibales instend of hardcode.
			2. Don't store the sensitive data in token, always should use id, email or role. Because we are not encrypted just encoded the jwt.
			3. Maintian the expire time min 15 max 1hr. Because if it's haking it will be expire.
			4. We have to verify the token each and every request.
			5. Use the refresh token for example if access token expire will use refresh will regenarate the token. (Optional).
		
		- Client side Security:
			1. Store the token in security place. Better to use the http-only cookie because javaScript can't access it.
			2. Avoid to store tokens in localStorage.
			3. Always use the https because it will secure and it will encypted the data during the transmission.
			4. Use refresh tokens carefully.
			5. Clear the tokens after signout.
			6. And set the secure cookie flgs.
	
	--------------------------------------------------------------------------------
	
		
