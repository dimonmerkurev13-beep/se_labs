const axios = require('axios');
const fs = require('fs').promises;
require('dotenv').config();
const PAGE_COUNT = process.env.PAGE_COUNT
const URL = process.env.URL;
const REFERER = process.env.REFERER
const get_page_products = async () => {
  try {
    const AllProducts = []
    for (let i = 1; i <= PAGE_COUNT; i++){
        const response = await axios.get(`${URL}${i}`, {
            headers: {
                "accept": "*/*",
                "accept-language": "ru,en;q=0.9",
                "deviceid": "site_f63e2b2811754f778e3f394a57393930",
                "priority": "u=1, i",
                "sec-ch-ua": "\"Chromium\";v=\"140\", \"Not=A?Brand\";v=\"24\", \"YaBrowser\";v=\"25.10\", \"Yowser\";v=\"2.5\"",
                "sec-ch-ua-mobile": "?1",
                "sec-ch-ua-platform": "\"Android\"",
                "sec-fetch-dest": "empty",
                "sec-fetch-mode": "cors",
                "sec-fetch-site": "same-origin",
                "x-queryid": "qid108947776176409059020251125172853",
                "x-requested-with": "XMLHttpRequest",
                "x-spa-version": "13.14.1",
                "x-userid": "0",
                "cookie": "x_wbaas_token=1.1000.6b72887df1ee4f979f30b530653d9ebf.MHw5Mi4yNTUuMTM1LjEzN3xNb3ppbGxhLzUuMCAoV2luZG93cyBOVCAxMC4wOyBXaW42NDsgeDY0KSBBcHBsZVdlYktpdC81MzcuMzYgKEtIVE1MLCBsaWtlIEdlY2tvKSBDaHJvbWUvMTQwLjAuMC4wIFlhQnJvd3Nlci8yNS4xMC4wLjAgU2FmYXJpLzUzNy4zNnwxNzY1MzAwMTg5fHJldXNhYmxlfDJ8ZXlKb1lYTm9Jam9pSW4wPXwwfDN8MTc2NDY5NTM4OXwx.MEUCIQD62rhl9zefHrg3JSjQX4OIH9WdwoBfs0BVnaKKsQuKjAIgLD7ETBCJl79vSg+gfv3gATflBv79bbEFnWMGxyBmfs0=; _wbauid=1089477761764090590",
                "Referer": `${REFERER}${i}`
            }
        });
        AllProducts.push(...response.data.products)
        if (i < PAGE_COUNT) {
            console.log('Ожидание 5 секунд перед следующей страницей...');
            await new Promise(resolve => setTimeout(resolve, 5000));
        }

    }
    
      const JsonData = JSON.stringify(AllProducts, null, 2)
      await fs.writeFile('productsAll.json', JsonData, 'utf-8');
    }

   catch (error) {
    console.error('Ошибка при получении данных:', error.message);
        if (error.response) {
        console.error('Статус ошибки:', error.response.status);
        console.error('Данные ошибки:', error.response.data);
        }
  }
};

module.exports = get_page_products