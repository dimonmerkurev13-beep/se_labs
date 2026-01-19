const fs = require('fs');

const task_04 = () => {
  try {
    const sortedStudents = JSON.parse(fs.readFileSync('student.json', 'utf8'))
      .sort((a, b) => b.avg - a.avg);

    const firstBelow40 = sortedStudents.find(student => student.avg < 4.0);
    const lastAbove40Index = sortedStudents.findIndex(student => student.avg < 4.0) - 1;
    const lastAbove40 = lastAbove40Index >= 0 ? sortedStudents[lastAbove40Index] : null;

    console.log('Первый с рейтингом < 4.0:', firstBelow40);
    console.log('Последний с рейтингом ≥ 4.0:', lastAbove40);

    return { firstBelow40, lastAbove40 };
  } catch (error) {
    console.error('Ошибка:', error.message);
    return { firstBelow40: null, lastAbove40: null };
  }
};

task_04();