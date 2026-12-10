function gradeFind(grade) {
    if( grade >= 90 ) return 'A'; // returns A if 90+
    else if( grade >= 75 && grade <= 89 ) return 'B'; // returns B if between 75 and 89
    else if( grade >= 50 && grade <= 74 ) return 'C'; // return C if between 50 and 74
    else return 'F'; //retruns F for the rest
}

let grade = 78;
console.log(`Grade score ${grade} is a ${gradeFind(grade)}`);