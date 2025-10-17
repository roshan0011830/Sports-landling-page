console.log("hello")

let menuIcon = document.getElementById("menu");
console.log(menuIcon)

let _sidebar = document.querySelector(".sidebar");
console.log(_sidebar)

let count = 0;

const showSidebar = ()=>{
    console.log("menu click hua")
    count = count + 1;
    console.log(count);

    if(count % 2 !== 0){
        _sidebar.classList.add('visible');
    }
    else if(count % 2 === 0){
        _sidebar.classList.remove('visible');
    }


    



}

menuIcon.addEventListener("click", showSidebar)