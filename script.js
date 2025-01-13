const c = document.getElementById("myCanvas");
const d = document.getElementById("currentColor")



const dctx = d.getContext("2d")
const ctx = c.getContext("2d");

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
    x = e.offsetX
    y = e.offsetY
    


    if(e.buttons == 1){
        ctx.lineWidth = lineWidth.valueAsNumber * 10
        ctx.beginPath()
        ctx.strokeStyle=`rgb(${colorR.valueAsNumber},${colorG.valueAsNumber},${colorB.valueAsNumber})`
        ctx.moveTo(x-e.movementX, y-e.movementY)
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
