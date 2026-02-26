import express from "express"
import cors from "cors"
import dotenv from "dotenv"

const app = express()
dotenv.config()

app.use(express.json())
app.use(cors())

//puedes ponerle el nombre que quieras a los endpoints
app.get("/hello", (req,res) =>{ 
    res.send({message: "el servidor corre correctamente"})

})

app.get("/eche", (req,res)=>{
    res.status(200).json({
        message: "hola, mi nombre es frailejon ernesto perez"
    })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>{
    console.log("[OK] Sistema operativo. Nodo activo en puerto 3000.")
})