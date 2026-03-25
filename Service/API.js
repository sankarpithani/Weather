const testData = require('../Config/testdata.json')
const axios = require("axios")
const URL = testData.URL.trim()
const key = testData.API_key
let location = testData.location

async function getWeather(){
    try{
const RES = await axios.get(`${URL}/current.json?key=${key}&q=${location}`)
return RES.data
    }catch(error){
        // Re-throw so the caller (index.js) can decide how to handle/log it.
        throw error
    }
}

module.exports = { getWeather }

