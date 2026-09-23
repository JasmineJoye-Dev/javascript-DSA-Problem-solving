function gradingStudents(grades) {
    let result = [];

    for (let i = 0; i < grades.length; i++) {
        let grade = grades[i];

        let MultipleOf5 = Math.ceil(grade / 5) * 5;
        if (MultipleOf5 - grade < 3) {
            result.push(MultipleOf5);
        } else {
            result.push(grade);
        }
    }


    return result;
}

console.log(gradingStudents([6, 44, 77, 33]));

