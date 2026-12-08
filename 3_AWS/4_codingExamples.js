
---> Coding Examples:
	
	
	-- Remove duplicate from String & Array
	
		-- String	
				let str = 'aabbccddee';
				let result = '';
				for(let val of str){
					if(!result.includes(val)){
						result += val;
					}
				}
				console.log(result);
		
		// Using In-build method remove duplicate from str:
				const uniqueValue = [...new Set(str)].join('');
				console.log(uniqueValue);
		
		-- Array
				let array = [1,2,3,1,2,3,4,5,6,7];
				let res = [];
				for(let val of array){
					if(!res.includes(val)){
						res.push(val);
					}
				}
				console.log(res);
		
		//Using in-build method remove duplicate from Array:
				const uniqueArray = [...new Set(array)];
				console.log(uniqueArray);
	
		
		//Convert str to Array
				const arr = str.split('');
				console.log('ConvertStr to array ' +arr);
			
		//Convert Array to str
				const strRes = arr.join('');
				console.log('Convert Array to Str ' +strRes);