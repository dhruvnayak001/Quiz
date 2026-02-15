let checkName = (event)=>
{
    event.preventDefault();
    console.log(event);
    let nameBox = document.getElementById("name");
    let s1 = nameBox.value;
    localStorage.setItem("name",s1);
    setTimeout(
        ()=>
        {
            window.location.href = "./quiz.html"
        },2000);
}