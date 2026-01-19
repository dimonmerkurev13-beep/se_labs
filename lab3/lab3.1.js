const fs = require('fs');
const readline = require('readline');

// Функция для генерации случайной русской строки
const generateRussianName = () => {
  const russianLetters = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
  const length = Math.floor(Math.random() * 10) + 3; // от 3 до 12 символов
  
  return Array.from({ length }, (_, i) => 
    i === 0 
      ? russianLetters[Math.floor(Math.random() * russianLetters.length)]
      : russianLetters[Math.floor(Math.random() * russianLetters.length)].toLowerCase()
  ).join('');
};

// Основная функция в функциональном стиле
const task_01 = (studentCount) => {
  const students = Array.from({ length: studentCount }, (_, index) => ({
    id: index + 1,
    lastName: generateRussianName(),
    avg: Math.round((Math.random() * 3 + 2) * 10) / 10
  }))
  .filter(student => student.lastName.length >= 3 && student.lastName.length <= 12); // дополнительная проверка

  // Вывод на экран
  console.log('Сгенерированный массив студентов:');
  console.log(JSON.stringify(students, null, 4));
  
  // Запись в файл
  fs.writeFileSync('student.json', JSON.stringify(students, null, 4), 'utf8');
  console.log('\nДанные сохранены в файл student.json');
  
  return students;
};

// Функция для запроса ввода
const askForStudentCount = () => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question('Введите количество студентов: ', (answer) => {
      rl.close();
      const count = parseInt(answer) || 5;
      resolve(count);
    });
  });
};

const main = async () => {
  try {
    const studentCount = await askForStudentCount();
    task_01(studentCount);
  } catch (error) {
    console.error('Произошла ошибка:', error);
  }
};

main();