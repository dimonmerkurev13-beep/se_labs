const fs = require('fs').promises;

const transformProductsData = async () => {
  try {

    const data = await fs.readFile('productsAll.json', 'utf-8');
    const products = JSON.parse(data);
    
    const transformedProducts = products.map(product => {
      const size = product.sizes && product.sizes[0];
      const price = size ? size.price : { basic: 0, product: 0 };
      
      const characteristics = {
        цвет: product.colors && product.colors[0] ? product.colors[0].name : 'не указан',
        вес: `${product.weight} кг`,
        объем: `${product.volume} м³`,
        категория: product.entity || 'не указана',
        поставщик: product.supplier || 'не указан',
        id: product.id
      };
      
      return {
        бренд: product.brand || 'Не указан',
        название: product.name,
        количество_оценок: product.feedbacks || 0,
        оценка_поставщика: product.supplierRating || 0,
        ссылка: `https://www.wildberries.ru/catalog/${product.id}/detail.aspx`,
        цена_текущая: price.product ? price.product / 100 : 0, 
        цена_базовая: price.basic ? price.basic / 100 : 0, 
        характеристики: characteristics
      };
    });
    
    const outputData = JSON.stringify(transformedProducts, null, 2);
    await fs.writeFile('products.json', outputData, 'utf-8');
    
    console.log(`Данные успешно преобразованы!`);
    console.log(`Обработано товаров: ${transformedProducts.length}`);
    console.log(`Сохранено в файл: transformed_products.json`);
    
    return transformedProducts;
    
  } catch (error) {
    console.error('Ошибка при преобразовании данных:', error.message);
  }
};


module.exports = transformProductsData