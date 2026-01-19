const fs = require('fs');

const task_05 = () => {
  return fs.promises.readFile('student.json', 'utf8')
    .then(data => JSON.parse(data))
    .then(students => {
      // Используем reduce для вычисления общего среднего балла
      const totalAvg = students.reduce((sum, student) => sum + student.avg, 0) / students.length;
      
      return { students, totalAvg };
    })
    .then(({ students, totalAvg }) => {
      // Фильтруем студентов с баллом выше среднего и сортируем по возрастанию
      const aboveAverageStudents = students
        .filter(student => student.avg > totalAvg)
        .sort((a, b) => a.avg - b.avg);

      return { aboveAverageStudents, totalAvg };
    })
    .then(({ aboveAverageStudents, totalAvg }) => {
      console.log('📊 СТУДЕНТЫ С РЕЙТИНГОМ ВЫШЕ СРЕДНЕГО');
      console.log('═'.repeat(60));
      console.log(`📈 Средний балл группы: ${totalAvg.toFixed(2)}`);
      console.log(`🎯 Студентов выше среднего: ${aboveAverageStudents.length}`);
      console.log('═'.repeat(60));

      // Выводим в структурированном виде с отступами по 4 пробела
      console.log('\nСписок студентов (отсортирован по возрастанию рейтинга):');
      console.log(JSON.stringify(aboveAverageStudents, null, 4));

      return { aboveAverageStudents, totalAvg };
    })
    .catch(error => {
      console.error('❌ Ошибка при чтении файла:', error.message);
      return { aboveAverageStudents: [], totalAvg: 0 };
    });
};

task_05();