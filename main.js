// Лабораторная работа №2. Анализ успеваемости
const grades = [
  { name: "Макар", score: 85 },
  { name: "Денис", score: 92 },
  { name: "Анна", score: 78 },
  { name: "Даша", score: 88 },
  { name: "Студент_X", score: 45 }
];
// средний балл
function calculateAverage(data) {
  let total = 0;
  for (const s of data) {
    total += s.score;
  }
  return total / data.length;
}
// имя студента с максимальным баллом
function findTopStudent(data) {
  let top = data[0];
  for (const s of data) {
    if (s.score > top.score) {
      top = s;
    }
  }
  return top.name;
}
// имена тех, у кого балл ниже проходного
function filterFailed(data, passScore) {
  const failed = [];
  for (const s of data) {
    if (s.score < passScore) {
      failed.push(s.name);
    }
  }
  return failed;
}
// добавляет каждому студенту буквенную оценку
function addLetterGrade(data) {
  return data.map(function (s) {
    let letter;
    if (s.score >= 90) {
      letter = "A";
    } else if (s.score >= 75) {
      letter = "B";
    } else {
      letter = "C";
    }
    return { name: s.name, score: s.score, letter: letter };
  });
}
// итог
console.log("Средний балл группы:", calculateAverage(grades));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Не сдали:", filterFailed(grades, 60));
console.log("С буквенными оценками:", addLetterGrade(grades));
