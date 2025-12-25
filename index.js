const http = require("http")
const fs = require("fs")
const path = require("path")
const getBodyData = require("./util")
const uuid = require("uuid")


// Asosiy sahifa / --> Bu asosiy sahifa
//GET /students --> Barcha studentlarni ko'rish
//POST /students --> Yangi student yaratish
//PUT /students/:id --> Studentni yangilash
//DELETE /students/:id --> Studentni o'chirish


const server = http.createServer((req,res)=>{
    if(req.url === "/"){
        res.end("<h1> Asosiy Sahifa </h1>")
    } else if(req.url ==="/students" && req.method ==="GET"){
        // Barcha studentlarni olish
        fs.readFile(path.join(__dirname,"Database","data.json"),
        {},(err,data)=>{
            if(err) throw err
            res.writeHead(200,{"Content-Type":"application/json"})
            res.end(data)
        })

       
    } else if(req.url ==="/students" && req.method==="POST"){
        // Yangi student yaratish
     fs.readFile(path.join(__dirname, "Database", "data.json"),
           async (err, data) => {
            // file o'qishda xatolik bo'lsa qaytaradi
                if (err) throw err 

                //fayldagi malumotni olish ARRAY
                let students = JSON.parse(data)

                //Frontend dan kelgan malumot
                let newStudentBody = await getBodyData(req)

                //JSON dan JS ga o'tkazish
                let {name,age,group} = JSON.parse(newStudentBody)

                //Yangi student malumotlarini 1ta obyektga yig'ish
                let newStudent = {
                    id:uuid.v4(),
                    name,
                    age,
                    group
                }
                //Yangi studentni massivga qo'shish
                students.push(newStudent)

                let response = JSON.stringify(newStudent)

                //Yangi studentni faylga saqladik
                fs.writeFile(path.join(__dirname,"Database","data.json"),JSON.stringify(students),{},(err)=>{
                    if(err) throw err
                })
                // Front ga ma'lumot jo'natish
                res.writeHead(201,{"Content-Type":"application/json"})
                res.end(response)



            })   
    } 
})

server.listen(3000, ()=>{
    console.log("Server 3000 portda ishlayapti");
})