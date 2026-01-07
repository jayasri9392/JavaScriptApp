const student_details = () => {
    console.log("student_info");
    setTimeout(() => {
        let roll_numbers = [1,2,3,4];
        console.log(roll_numbers);
        setTimeout((roll_no) => {
            const data = {
                name:"hello",
                qulification:"b.tech",
            }
            console.log(`name: ${data.name} qulification: ${data.qulification} rollnumber: ${roll_no}`);
        }, 2000,roll_numbers[1]);
    }, 2000);
} 
student_details();