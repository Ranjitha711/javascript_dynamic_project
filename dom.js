 let images_path=[
    "img1.jpg",
    "img2.jpg",
    "img3.jpg",
    "img4.jpg"
]
const img=document.getElementById('img')
const button=document.getElementById('btn')
button.onclick=()=>{
    let index=Math.trunc(Math.random()*images_path.length)
    img.src=images_path[index]
}

