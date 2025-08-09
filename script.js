document.getElementById('ageForm').addEventListener('submit', function (e) {
  e.preventDefault(); 

  const dobInput = document.getElementById('dob').value;
  const resultDiv = document.getElementById('result');
  const resultBox = document.getElementById('resultBox');

  if (!dobInput) {
    resultDiv.innerText = "Please enter your date of birth.";
    resultBox.classList.remove('hidden');
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  if (dob > today) {
    resultDiv.innerText = "Please enter a valid date.";
    resultBox.classList.remove('hidden');
    return;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    months += 12;
    years--;
  }

  resultDiv.innerText = `You are ${years} years, ${months} months, and ${days} days old.`;
  resultBox.classList.remove('hidden');
});
