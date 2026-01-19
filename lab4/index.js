
require('dotenv').config();
const transformProductsData = require('./lib/transformData')
const get_page_products = require('./lib/get_page_products')
const get_all_products = require('./lib/get_all_products')

const main = async() => {
    try{
        await get_all_products();
        await get_page_products();
        await transformProductsData();
        console.log('Успех!')
    }
    catch(e){
        console.log(e)
    }
}

main()