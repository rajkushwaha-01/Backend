const express = require('express')

const router = express.Router()

router.post('/create' , (req,res) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Unotherized"
        })
    }

    res.status(201).json({
        message : "Post created successfully"
    })
})


module.exports = router;