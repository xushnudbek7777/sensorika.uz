document.addEventListener("DOMContentLoaded", (e) => {
    document.querySelector("#sendBtn").addEventListener("click", (e) => {
        e.preventDefault()
        let username = document.querySelector("#username").value.trim()
        let password = document.querySelector("#password").value.trim()
        console.log(username, password);

        Users.forEach(user=>{
            if(user.username == username && user.password == password){
                localStorage.setItem("username", username)
                localStorage.setItem("password", password)
                localStorage.setItem("role", user.role)
                window.location.href = "index.html"
            }              
        })
    })
})