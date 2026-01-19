const axios = require('axios');
require('dotenv').config();
const URL = process.env.URL;
const REFERER = process.env.REFERER
const get_all_products = async() => {
    try {
        const AllProducts = [];
        let page = 1;
        let hasMoreProducts = true;
        let totalProducts = 0;

        console.log('🚀 Начинаем сбор ВСЕХ товаров...');

        while (hasMoreProducts) {
            try {
                const response = await axios.get(`${URL}${page}`, {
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
                        "Referer": `${REFERER}${page}`
                    }
                });
                if (response.data && response.data.products && response.data.products.length > 0) {
                    const products = response.data.products;
                    AllProducts.push(...products);
                    totalProducts += products.length;
                    
                    console.log(`✅ Страница ${page}`);
                    
                    page++;
                    
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    
                } else {
                    hasMoreProducts = false;
                    console.log(`🏁 Больше нет товаров. Сбор завершен.`);
                }
                
            } catch (error) {
                console.error(`❌ Ошибка на странице ${page}:`, error.message);
                if (error.response) {
                    console.error('Статус ошибки:', error.response.status);
                }
                hasMoreProducts = false;
            }
        }

        console.log(`📈 Итоговое количество товаров: ${totalProducts}`);

    } catch (error) {
        console.error('❌ Критическая ошибка при получении всех товаров:', error.message);
        throw error;
    }
};

module.exports = get_all_products