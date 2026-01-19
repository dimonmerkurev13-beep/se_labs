const fs = require('fs');

const task_03 = () => {
  return fs.promises.readFile('student.json', 'utf8')
    .then(data => JSON.parse(data))
    .then(students => students
      .sort((a, b) => {
        // Сначала по убыванию рейтинга
        if (b.avg !== a.avg) {
          return b.avg - a.avg;
        }
        // Если рейтинг одинаковый - по фамилии по возрастанию
        return a.lastName.localeCompare(b.lastName, 'ru');
      })
    )
    .then(sortedStudents => {
      console.log('Студенты, отсортированные по рейтингу (убывание) и фамилии (возрастание):');
      console.log(JSON.stringify(sortedStudents, null, 4));
      return sortedStudents;
    })
    .catch(error => {
      console.error('Ошибка при чтении файла:', error.message);
      return [];
    });
};
task_03();