 function generateReport() {

            const student = {
                name: document.getElementById("name").value,

                subjects: {
                    math: Number(document.getElementById("math").value),
                    english: Number(document.getElementById("english").value),
                    science: Number(document.getElementById("science").value)
                },

                calculateTotal() {
                    return this.subjects.math + this.subjects.english + this.subjects.science;
                }
            };

            const total = student.calculateTotal();
            const average = total / 3;

            let grade;
            if (average >= 80) grade = "A";
            else if (average >= 70) grade = "B";
            else if (average >= 60) grade = "C";
            else if (average >= 50) grade = "D";
            else grade = "F";

            document.getElementById("result").innerHTML = `
                Name: ${student.name} <br>
                Total Marks: ${total} <br>
                Average: ${average.toFixed(2)} <br>
                Grade: ${grade}
            `;
        }