const express = require('express');
const router = express.Router();
const database = require('../sql/database.js');
const fs = require('fs/promises');
const fs2 = require('fs');

//!Multer
const multer = require('multer'); //?npm install multer
const path = require('path');
const { request } = require('http');

const storage = multer.diskStorage({
    destination: (request, file, callback) => {
        callback(null, path.join(__dirname, '../uploads'));
    },
    filename: (request, file, callback) => {
        callback(null, Date.now() + '-' + file.originalname); //?egyedi név: dátum - file eredeti neve
    }
});

const upload = multer({ storage });
// const content = {
//     nev:"Rácz Bence"
// }
// JSON.parse(content)
// fs2.writeFileSync(path.join(__dirname, '../files/adatok.json'), content, 'utf8');

const writeJSONFile = async(filePath, content)=>{
    try{
        const raw = JSON.stringify(content,null,2);
        await fs.writeFile(filePath, raw, 'utf8');
        return 'A file sikeresen elmentve!'
    }catch(error){
        throw new Error('Hiba!')
    }
}
const writeTextFile = async (filepath,content)=>{
    try{
        await fs.writeFile(filepath,content,'utf8');
        return 'File sikeresen elmentve!'
    }catch(error){
        throw new Error('Hiba!');
    }
}

const readText = async (filepath)=>{
    try{
        const text = await fs.readFile(filepath,'utf8')
        return text;
    }catch(error){
        throw new Error('OLvasási hiba!');
    }
}

const readJSON = async(filePath)=>{
    try{
        const text = await fs.readFile(filePath,'utf8')
        return JSON.parse(text)
    }catch(error){
        throw new Error('Olvasási hiba!')
    }
}

//!Endpoints:
router.get('/readJson', async (request,response)=>{
    try{
        
        const utvonal = path.join(__dirname,'../files/adatok.json');
        const content = await readJSON(utvonal);
        response.status(200).json({
            message:content
        })
    }catch(error){
        response.status(500).json({
            message:"Hiba!"
        })
    }
})


router.get('/readText', async(request,response)=>{
    try{
        const utvonal = path.join(__dirname,'../files/adatok.txt');
        const text = await readText(utvonal)
        response.status(200).json({
            message: text
        })
    }catch(error){
        response.status(500).json({
            message:"Hiba történt!"
        })
    }
});

router.post('/writeText', async (request,response)=>{
    try{
        const text = request.body.nev;
        const utvonal = path.join(__dirname,'../files/adat.txt');
        const message = await writeTextFile(utvonal,text);
        response.status(200).json({
            message:message
        })
    }catch(error){
        response.status(500).json({
            message:"Hiba!"
        })
    }
})
router.post('/writeJson', async (request,response)=>{
    try{
        const adat = request.body.nev;
        const utvonal = path.join(__dirname,'../files/adatok.json')
        const message = await writeJSONFile(utvonal,adat)
        response.status(200).json({
            content: message
        })
    }catch(error){

    }
})


//?GET /api/test
router.get('/test', (request, response) => {
    response.status(200).json({
        message: 'Ez a végpont működik.'
    });
});

//?GET /api/testsql
router.get('/testsql', async (request, response) => {
    try {
        const selectall = await database.selectall();
        response.status(200).json({
            message: 'Ez a végpont működik.',
            results: selectall
        });
    } catch (error) {
        response.status(500).json({
            message: 'Ez a végpont nem működik.'
        });
    }
});

module.exports = router;
