document.addEventListener("mousemove", (e)=>{
    let xp = (e.clientX / window.innerWidth) * 100;
    let yp = (e.clientY / window.innerHeight) * 100;

    document.body.style.setProperty("--x", xp + "%");
    document.body.style.setProperty("--y", yp + "%");
});