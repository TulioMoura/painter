const c = document.getElementById("myCanvas");
const d = document.getElementById("currentColor")



const dctx = d.getContext("2d")
const ctx = c.getContext("2d");

let blockEraser = document.getElementById("blockEraser")
blockEraser.state = false

    blockEraser.addEventListener("click",()=>{
        blockEraser.state = !blockEraser.state
    })

let clearScreenBtn = document.getElementById("clearScreen")
let clearScreenPopUp = document.getElementById("clearScreenPopUp")
let clearScreenPopUpOk = document.getElementById("clearScreenPopUpOk")
let clearScreenPopUpCancel = document.getElementById("clearScreenPopUpCancel")

let importImage = document.getElementById("imageImported")

importImage.addEventListener("change",()=>{
    const FR = new FileReader()
    FR.readAsDataURL(importImage.files[0])
    FR.onloadend = function () {
        img = new Image()
        img.src = FR.result
        console.log(img.src)
        img.onload = function () {
            ctx.drawImage(img,0,0,3840,2160)
        }
        
    console.log("foi")
    }
    }
)

clearScreenBtn.addEventListener("click",()=>{
   clearScreenPopUp.setAttribute("style","display:block;")
})

clearScreenPopUpOk.addEventListener("click",()=>{
    ctx.fillStyle = "white"
    ctx.fillRect(0,0,3840,2160)
    
    clearScreenPopUp.setAttribute("style","display:none;")
})

clearScreenPopUpCancel.addEventListener("click",()=>{
    clearScreenPopUp.setAttribute("style","display:none;")
})

c.addEventListener("mousedown",(e)=>{
    if(blockEraser.state){
        let propx = 3840/ Number(e.target.clientWidth)
    let propy = 2160/ Number(e.target.clientHeight)

    x = e.offsetX * propx
    y = e.offsetY * propy
    blockEraser.x = x
    blockEraser.y = y
    }
    
})

c.addEventListener("mouseup",(e)=>{
    if(blockEraser.state){
    let propx = 3840/ Number(e.target.clientWidth)
    let propy = 2160/ Number(e.target.clientHeight)

    x = e.offsetX * propx
    y = e.offsetY * propy

    w = x - blockEraser.x
    h = y - blockEraser.y

    ctx.fillStyle = "white"
    ctx.fillRect(blockEraser.x, blockEraser.y,w,h)
    blockEraser.state = !blockEraser.state
    }
    
})


document.getElementById("download").addEventListener("click", (e)=>{
    let url = c.toDataURL();
    const element = document.createElement("a")
    element.href = url
    element.download = "image"
    element.click()
    element.remove()
})

function changePreviewColor(context,r,g,b){
    context.fillStyle = `rgb(${r},${g},${b})`
    context.fillRect(0,0,50,50)
}

const lineWidth = document.getElementById("lineWidth")

const colorR = document.getElementById("colorR")
const colorG = document.getElementById("colorG")
const colorB = document.getElementById("colorB")



c.addEventListener( 'mousemove' ,(e)=>{
    let propx = 3840/ Number(e.target.clientWidth)
    let propy = 2160/ Number(e.target.clientHeight)

    x = e.offsetX * propx
    y = e.offsetY * propy
    


    if(e.buttons == 1){
        ctx.lineWidth = lineWidth.valueAsNumber * 10
        ctx.beginPath()
        ctx.strokeStyle=`rgb(${colorR.valueAsNumber},${colorG.valueAsNumber},${colorB.valueAsNumber})`
        ctx.moveTo(x-(e.movementX* propx), y-(e.movementY * propy))
        ctx.lineTo(x,y)
        ctx.stroke()
    }
    if(e.buttons == 2){
        ctx.lineWidth = lineWidth.valueAsNumber * 40
        ctx.beginPath()
        ctx.strokeStyle = "white"
        ctx.moveTo(x-e.movementX, y-e.movementY)
        ctx.lineTo(x,y)
        ctx.stroke()
    }
    
})
lineWidth.addEventListener("input",(e)=>{
    document.getElementById("labelWidth").innerText = "Largura da Linha: "+e.target.valueAsNumber
})

colorR.addEventListener("input",(e)=>{
    document.getElementById("labelR").innerText = "R:"+e.target.valueAsNumber
    changePreviewColor(dctx, e.target.valueAsNumber, colorG.valueAsNumber,colorB.valueAsNumber)
})
colorG.addEventListener("input",(e)=>{
    document.getElementById("labelG").innerText = "G:"+e.target.valueAsNumber
    
    changePreviewColor(dctx, colorR.valueAsNumber, e.target.valueAsNumber,colorB.valueAsNumber)
})
colorB.addEventListener("input",(e)=>{
    
    document.getElementById("labelB").innerText = "B:"+e.target.valueAsNumber
    
    changePreviewColor(dctx, colorR.valueAsNumber, colorG.valueAsNumber,e.target.valueAsNumber)
    
})

changePreviewColor(dctx, colorR.valueAsNumber, colorG.valueAsNumber,colorB.valueAsNumber)