const songsModel = require("../Models/songsModel")
const storageService = require("../services/storage.service")
const id3 = require("node-id3")
async function uploadSong(req,res){
    const songBuffer = req.file.buffer
    const{mood} = req.body
    const tags = id3.read(songBuffer)

    const[songFile , posterFile] =  await Promise.all([
        storageService.uploadFile({
            buffer:songBuffer,
            filename:tags.title+".mp3",
            folder: "Cohort-2/moodify/songs"
        }),
        storageService.uploadFile({
            buffer: tags.image.imageBuffer,
            filename: tags.title+".jpeg",
            folder:"Cohort-2/moodify/posters"

        })

    ])
    const song = await songsModel.create({
        title: tags.title,
        url:songFile.url,
        posterurl:posterFile.url,
        mood
    })
    res.status(201).json({
        message:"Song Created Successfully",
        song
    })

    
}
 async function getSong(req,res){
        const{mood} = req.query
        const song = await songsModel.findOne({mood})
        if(!song){
            return res.status(404).json({
                message:"No song found for this mood"
            })
        }
         res.status(200).json({
        message:"Song Fetched Succesfully",
        song
     })
     }
    

     module.exports={
        uploadSong,getSong
     }

