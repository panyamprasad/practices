
---> 1. What is the file system?
		1. Fs is the in-build feature in NodeJs, useing this we can read, write, update and delete the files.
		2. It will work both synchronous and asynchronous process.
		3. Ex:
			import fs from 'fs';
			
			function getFile(){
				try{
					const readFile = fs.readFile('--filePath--', 'utf-8');
					console.log(readFile);
				}catch(error){
					console.log('Error :' + error);
				}
			}
			getfile();
			
	------------------------------------------------------
	
---> 2. What are the Streams? What is the use of Streams?
		1. Stream is nothing but it is one of the way to handle the file. 
		2. Useing the stream we can read the file or load the data chunk by chunk insted of loading full at a time.
		3. Basically we can use this for large files like audio/video/big data files.
		4. There are different types of Streams are There:
			- Readable Stream
			- Writable Stream
			- Duplix (Both Read & Write)
			- Transform ( Modify the data ).
			
			const readFile = fs.createReadStream('', 'utf-8');
			
			readfile.on('data', (chunk) => {
				console.log(chunk.length);
			});
			
			readFile.on('end', () => {
				console.log('End');
			});
			
	--------------------------------------------------------

---> 3. What is different between readFile(), createReadStream() ?
		1. Both are using to read the file from the path.
		2. But using the .readFile(), we can featch the full file at a time. And it is useful for small files.
		3. Using the createReadStream(), we can featch the file chunk by chunk insted of load full file or data at once. It will use for large files.
		
	--------------------------------------------------------
	
---> 4. What is different between buffer & Stream?
		Buffer:
			1. Buffer is the temparory storage.
			2. It will hold the binary data in the stroage.
			3. Once it is done it will start the process.
			
		Stream:
			1. Stream is like a pipeline
			2. It will load the data chunk by chunk insted of load at a time.
			3. use for large files.
			
	--------------------------------------------------------
		
	
		