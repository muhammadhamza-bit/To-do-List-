		let x = JSON.parse(localStorage.getItem('myList')) || [];
		console.log(x);

		// elements ko select krna 
	let add = document.getElementById("addTaskBtn");
	let input = document.getElementById("taskInput");
	let list_for_result = document.getElementById("taskList");
	let display_error = document.getElementById('error_value');
	let clear_button = document.getElementById('clear_items');
	let show_hide_task_button = document.getElementById('toggleTasks');
	let list = x;

//create a event listner when button clicked

	add.addEventListener('click',() => {
	//when user input kre tu spaces remove krna 
	let input_value = input.value.trim();

	//create div element 
	let div = document.createElement('div');

	//create a edit button
	//button ko edit k sath sath style or border dena
	let edit_button = document.createElement('a');
	edit_button.classList.add ('edit-button');
	edit_button.style.cursor = 'pointer';
	edit_button.style.border = '1px solid black';
	edit_button.style.margin = '10px';
	edit_button.textContent = 'edit';

//create a remove button
//same as uper wale button ki trha 
	let remove_button = document.createElement('a');
	remove_button.classList.add('remove-button');
	remove_button.style.cursor = 'pointer';
	remove_button.style.border = '1px solid black';
	remove_button.style.margin = '10px';
	remove_button.textContent = 'remove';

//create a buytton jis se user gab bhi tick ko click kre tu wo task complete ho jae show hu 
	let complete_button = document.createElement('a');
	complete_button.classList.add('complete-button');
	complete_button.style.cursor = 'pointer';
	complete_button.style.border = '1px solid black';
	complete_button.style.margin = '10px';
	complete_button.textContent = 'complete';
	//agar user ne input na diya ho tu error show krna
	if(input_value === ""){
		display_error.textContent = "Error Plz enter value";
		return;
	}
	// ya tu 
	else{
		//add event listner lagana ta k user gab khali inoput enter kre 
		//tu bad me error remove ho jae
		//gab wo input me kre tab 
		input.addEventListener('click',() => {
			display_error.textContent = "";
		});
	}
	
				//remove button ki functionality
		remove_button.addEventListener('click',() => {
			// list element k andar jo bhi content ya kuch bhi save hu ga tu 
			// wo arr me save hu gae 
			let arr = list_element.textContent;
			// uss saved elemet ka index new variable me save krna 
			let newarr = list.indexOf(arr);
			//ye ai se dekhi ha 
			//for honest ye ai se condition lgwae ha 
			if (newarr !== -1) {
    		list.splice(newarr, 1); 
			}
			//
			displayTotalTasks(list);
			localStorage.setItem("myList", JSON.stringify(list));

			console.log(list);
			div.remove();
		});
				//creating an edit button 
		edit_button.addEventListener('click',() => {
			input.value =list_element.textContent;
			let arr = list_element.textContent;
			let newarr = list.indexOf(arr);
			//ye ai se dekhi ha 
			if (newarr !== -1) {
    		list.splice(newarr, 1); 
			}
			//
			displayTotalTasks(list);
			localStorage.setItem("myList", JSON.stringify(list));
			div.remove();
			
		});
		//tick button ki functionality
		complete_button.addEventListener('click',() => {
			
			list_element.style.backgroundColor = 'lightgray';
			list_element.style.textDecoration = 'line-through';
			complete_button.remove();
			edit_button.remove();
		});
		//show hide task button ki functionality
		if(list.length === 0){
			show_hide_task_button.style.display = 'none';
		}
		show_hide_task_button.addEventListener('click',() => {
			if(list.length === 0) {
				
				return;
			}
			if(list_for_result.style.display === 'none'){
				list_for_result.style.display = 'block';
				show_hide_task_button.textContent = 'Hide Tasks';
			}
			else{
				list_for_result.style.display = 'none';
				show_hide_task_button.textContent = 'Show Tasks';
			}
		});
		
		
		//appending element 
		let list_element = document.createElement('li');
		list_element.textContent = input_value;
		list.push(input_value);
		displayTotalTasks(list);
		// ye bhi ai se dekhi ha
		localStorage.setItem("myList", JSON.stringify(list));
		// tmam element ko append krna div me 
		div.appendChild(list_element);
		div.appendChild(edit_button);
		div.appendChild(remove_button);
		div.appendChild(complete_button);
		list_for_result.appendChild(div);
		input.value = "";
		//check krna k list me kya kya update hu rha ha 
		console.log(list);
		
});
	function displayTotalTasks(val) {
	let total_task_length = val.length;
	let total_task = document.getElementById('total_tasks');
	total_task.textContent = `Total Tasks: ${total_task_length}`;
	}
	displayTotalTasks(list);
	//clear button ki functionalityu
	clear_button.addEventListener('click',() => {
	localStorage.clear();
	list_for_result.innerHTML = "";
	list.splice(0,list.length);
	displayTotalTasks(list);
	error_value.textContent = "";
});
//  event.stopImmediatePropagation(); 
