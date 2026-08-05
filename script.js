// In-memory storage
let users = [];

const form = document.getElementById("userForm");
const table = document.getElementById("userTable");
const message = document.getElementById("message");

// Email Validation
function isValidEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Display Users
function displayUsers(){

    table.innerHTML="";

    users.forEach(user=>{

        table.innerHTML += `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.age}</td>

            <td>
                <button class="edit" onclick="editUser('${user.id}')">Edit</button>

                <button class="delete" onclick="deleteUser('${user.id}')">Delete</button>
            </td>

        </tr>
        `;

    });

}

// Save User
form.addEventListener("submit",function(e){

    e.preventDefault();

    const id=document.getElementById("userId").value;
    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const age=document.getElementById("age").value;

    if(name==""){
        message.innerText="Name is required";
        return;
    }

    if(!isValidEmail(email)){
        message.innerText="Invalid Email";
        return;
    }

    if(age<=0){
        message.innerText="Age must be greater than 0";
        return;
    }

    message.innerText="";

    if(id==""){

        users.push({
            id:crypto.randomUUID(),
            name,
            email,
            age
        });

    }else{

        let user=users.find(u=>u.id===id);

        user.name=name;
        user.email=email;
        user.age=age;

    }

    form.reset();

    document.getElementById("userId").value="";

    displayUsers();

});

// Edit User
function editUser(id){

    const user=users.find(u=>u.id===id);

    if(!user){
        alert("404 User Not Found");
        return;
    }

    document.getElementById("userId").value=user.id;
    document.getElementById("name").value=user.name;
    document.getElementById("email").value=user.email;
    document.getElementById("age").value=user.age;

}

// Delete User
function deleteUser(id){

    const index=users.findIndex(u=>u.id===id);

    if(index==-1){
        alert("404 User Not Found");
        return;
    }

    users.splice(index,1);

    displayUsers();

}