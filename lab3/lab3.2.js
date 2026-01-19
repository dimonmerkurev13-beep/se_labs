const fs = require('fs');

const task_02 = () => {
  try {
    const topStudents = JSON.parse(fs.readFileSync('student.json', 'utf8'))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 5)
      .map((student, index) => ({
        position: index + 1,
        ...student
      }));

    console.log('Топ-5 студентов по рейтингу:');
    console.log(JSON.stringify(topStudents, null, 4));
    
    return topStudents;
  } catch (error) {
    console.error('Ошибка при чтении файла:', error.message);
    return [];
  }
};


task_02();