function generateBiodata() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let religion = document.getElementById("religion").value;
    let caste = document.getElementById("caste").value;
    let education = document.getElementById("education").value;
    let profession = document.getElementById("profession").value;
    let contact = document.getElementById("contact").value;
    let address = document.getElementById("address").value;
    let hobbies = document.getElementById("hobbies").value;
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;
    let maritalStatus = document.getElementById("marital-status").value;
    let fatherName = document.getElementById("father-name").value;
    let motherName = document.getElementById("mother-name").value;
    let siblings = document.getElementById("siblings").value;
    let income = document.getElementById("income").value;
    let image = document.getElementById("image").files[0];

    let output = `
        <h2>Marriage Bio Data</h2>
        <p><strong>Full Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Gender:</strong> ${gender}</p>
        <p><strong>Religion:</strong> ${religion}</p>
        <p><strong>Caste:</strong> ${caste}</p>
        <p><strong>Education:</strong> ${education}</p>
        <p><strong>Profession:</strong> ${profession}</p>
        <p><strong>Contact:</strong> ${contact}</p>
        <p><strong>Address:</strong> ${address}</p>
        <p><strong>Hobbies:</strong> ${hobbies}</p>
        <p><strong>Height:</strong> ${height}</p>
        <p><strong>Weight:</strong> ${weight}</p>
        <p><strong>Marital Status:</strong> ${maritalStatus}</p>
        <p><strong>Father's Name:</strong> ${fatherName}</p>
        <p><strong>Mother's Name:</strong> ${motherName}</p>
        <p><strong>Number of Siblings:</strong> ${siblings}</p>
        <p><strong>Annual Income:</strong> ${income}</p>
    `;

    let biodataOutput = document.getElementById("biodata-output");

    if (image) {
        let reader = new FileReader();
        reader.onload = function (e) {
            biodataOutput.innerHTML = `<img src="${e.target.result}" style="max-width: 100px; border-radius: 50%;"><br>` + output;
        };
        reader.readAsDataURL(image);
    } else {
        biodataOutput.innerHTML = output;
    }

    document.getElementById("download").style.display = "block";
}

function downloadPDF() {
    let biodataContent = document.getElementById("biodata-output").innerHTML;
    let printWindow = window.open("", "_blank");
    printWindow.document.write(`
        <html>
        <head><title>Marriage Bio Data</title></head>
        <body>${biodataContent}</body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

