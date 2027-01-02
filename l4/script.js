
$(document).ready(function(){

    // 1. Load tasks from local storage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let selectedTaskId = null;
    let editMode = false;

    displayTasks();


    // 2. Display tasks
    function displayTasks(){

        $("#taskList").empty();

        tasks.forEach(function(task){

            let li = $("<li></li>");

            li.addClass("list-group-item");
            li.attr("id", "task-" + task.id);
            li.text(task.title);

            if(task.id === selectedTaskId){
                li.addClass("active");
            }

            $("#taskList").append(li);

        });

    }


    // 3. Add new task or update existing task
    $("#addBtn").click(function(){

        let taskTitle = $("#taskInput").val().trim();

        if(taskTitle === ""){
            alert("Please enter a task");
            return;
        }

        if(editMode === true){

            let task = tasks.find(function(t){
                return t.id === selectedTaskId;
            });

            if(task){
                task.title = taskTitle;
            }

            editMode = false;
            selectedTaskId = null;

            $("#addBtn").text("Add Task");

        }

        else{

            let newTask = {
                id: Date.now().toString(),
                title: taskTitle,
                completed: false
            };

            tasks.push(newTask);

            selectedTaskId = null;

        }

        localStorage.setItem("tasks", JSON.stringify(tasks));

        $("#taskInput").val("");

        displayTasks();

    });


    // 4. Select a task
    $("#taskList").on("click", "li", function(){

        selectedTaskId = $(this).attr("id").replace("task-", "");

        editMode = false;

        $("#taskInput").val("");

        $("#addBtn").text("Add Task");

        displayTasks();

    });


    // 5. Edit selected task
    $("#editBtn").click(function(){

        if(selectedTaskId === null){
            alert("Please select a task first");
            return;
        }

        let task = tasks.find(function(t){
            return t.id === selectedTaskId;
        });

        if(task){

            $("#taskInput").val(task.title);

            editMode = true;

            $("#addBtn").text("Save Changes");

        }

    });


    // 6. Delete recently created task
    $("#deleteBtn").click(function(){

        if(tasks.length === 0){
            alert("No task available to delete");
            return;
        }

        let deletedTask = tasks.pop();

        if(selectedTaskId === deletedTask.id){

            selectedTaskId = null;

            $("#taskInput").val("");

            editMode = false;

            $("#addBtn").text("Add Task");

        }

        localStorage.setItem("tasks", JSON.stringify(tasks));

        displayTasks();

    });

});
