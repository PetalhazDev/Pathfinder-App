// Questions Array
const questions = [
    {
        question: "2<sup>5</sup> * 2<sup>2</sup>",
        options: [" 2<sup>8</sup>", " 2<sup>3</sup>", " 2<sup>7</sup>", " 2<sup>2</sup>"],
        answer: "C"
      },
      {
        question: "The values of 6<sup>3</sup> is",
        options: [" 108", " 316", " 18", " 216"],
        answer: "D"
      },
      {
        question: "Simplify a<sup>5</sup> ÷ a<sup>3</sup>",
        options: [" a<sup>8</sup>", " a<sup>2</sup>", " a<sup>4</sup>", " a<sup>7</sup>"],
        answer: "B"
      },
      {
        question: "Express 4367 in its standard form",
        options: [" 4.367 * 10<sup>3</sup>", " 4.367 * 10<sup>2</sup>", " 4.367 * 10<sup>1</sup>", " 4.367 * 10<sup>-1</sup>"],
        answer: "A"
      },
      {
        question: "720, 000, 000 in standard form",
        options: [" 72.0 * 10<sup>9</sup>", " 7.2 * 10<sup>8</sup>", " 7.2 * 10<sup>7</sup>", " 7.2 * 10<sup>-7</sup>"],
        answer: "B"
      },
      {
        question: "Express 0.0000245 in standard form",
        options: [" 2.45 * 10<sup>5</sup>", " 2.45 * 10<sup>-5</sup>", " 245 * 10<sup>5</sup>", " 0.245 * 10<sup>5</sup>"],
        answer: "B"
      },
      {
        question: "Express 0.071 in standard form",
        options: [" 7.1 * 10<sup>-2</sup>", " 7.1 * 10<sup>-1</sup>", " 7.1 * 10<sup>2</sup>", " 7.1 * 10<sup>3</sup>"],
        answer: "A"
      },
      {
        question: "Express 4.3 * 10<sup>4</sup> in ordinary form",
        options: [" 4300", " 43000", " 34000", " 430"],
        answer: "B"
      },
      {
        question: "Evaluate 3<sup>0</sup> * 4<sup>0</sup> * 2",
        options: [" 3", " 4", " 24", " 2"],
        answer: "D"
      },
      {
        question: "The value of 8<sup>2</sup> is",
        options: [" 32", " 82", " 64", " 16"],
        answer: "C"
      },
      {
        question: "The value of 3<sup>3</sup> * 5<sup>2</sup> is",
        options: [" 90", " 180", " 270", " 675"],
        answer: "D"
      },
      {
        question: "Calculate value of 2<sup>3</sup> * 3<sup>2</sup> ",
        options: [" 36", " 48", " 54", " 72"],
        answer: "D"
      },
      {
        question: "Solve y<sup>3</sup> * y<sup>2</sup> * y<sup>5</sup> ",
        options: [" y<sup>30</sup>", " y<sup>10</sup>", "y<sup>0</sup>", " y<sup>4</sup>"],
        answer: "B"
      },
      {
        question: "6.28 * 10<sup>3</sup> + 9.5 * 10<sup>4</sup>  ",
        options: [" 1.0128 * 10<sup>5</sup>", " 10.128 * 10<sup>5</sup>", " 11.28 * 10<sup>5</sup>", " 18.120 * 10<sup>3</sup>"],
        answer: "A"
      },
      {
        question: "Express 6.884 * 10<sup>-3</sup> in ordinary form",
        options: [" 0.0006884", " 0.006884", " 0.06884", " 688.4"],
        answer: "B"
      },
      {
        question: "Express 4.6 * 10<sup>-5</sup> as decimal fraction",
        options: [" 0.046", " 0.0046", " 0.00046", " 0.000046"],
        answer: "D"
      },
      {
        question: "Calculate 72 * 8000, expressing the answer in standard form  ",
        options: [" 9 * 10<sup>-3</sup>", " 5.76 * 10<sup>5</sup>", " 5.76 * 10<sup>3</sup>", " 9 * 10<sup>3</sup>"],
        answer: "B"
      },
      {
        question: "Write in standard form 0.000240",
        options: [" 2.4 * 10<sup>0</sup>", " 2.4 * 10<sup>-1</sup>", " 2.4 * 10<sup>-2</sup>", " 2.4 * 10<sup>-4</sup>"],
        answer: "D"
      },
      {
        question: "Express 23,005 in standard form.",
        options: [" 2.305 * 10<sup>3</sup>", " 2.3 * 10<sup>4</sup>", " 2.3005 * 10<sup>4</sup>", " 2.3005 * 10<sup>5</sup>"],
        answer: "C"
      },
      {
        question: "Evaluate 5<sup>-2</sup>",
        options: [" 10", " 3", " 25", " 125"],
        answer: "C"
      }
  
    
  ];
  
  const quizForm = document.getElementById('quizForm');
  const questionsDiv = document.getElementById('questions');
  const resultModal = document.getElementById('resultModal');
  const scoreP = document.getElementById('score');
  const missedDiv = document.getElementById('missed');
  const closeModal = document.getElementsByClassName('close')[0];
  const sheetLink = document.getElementById('sheetLink');
  
  // Generate questions dynamically
  questions.forEach((q, index) => {
    const div = document.createElement('div');
    div.className = 'question';
    div.innerHTML = `
      <p><strong>Q${index+1}:</strong> ${q.question}</p>
      <div class="options">
        ${q.options.map((opt,i)=>
          `<label><input type="radio" name="q${index}" value="${String.fromCharCode(65+i)}" required/> (${String.fromCharCode(65+i)}) ${opt}</label>`
        ).join('')}
      </div>
    `;
    questionsDiv.appendChild(div);
  });
  
  // Handle form submission
  quizForm.addEventListener('submit', function(e){
    e.preventDefault();
    let score = 0;
    let missed = '';
    
    const surname = document.getElementById('surname').value.trim();
    const firstname = document.getElementById('firstname').value.trim();
    
    questions.forEach((q,index)=>{
      const selected = document.querySelector(`input[name="q${index}"]:checked`);
      if(selected){
        if(selected.value === q.answer){
          score++;
        } else {
          missed += `<p>Q${index+1}: Correct Answer - (${q.answer}) ${q.options[q.answer.charCodeAt(0)-65]}</p>`;
        }
      }
    });
    
    scoreP.innerText = `Hello ${firstname} ${surname}, you scored ${score}/${questions.length}.`;
    missedDiv.innerHTML = missed || "<p>All answers correct!</p>";
  
    // Google Sheets Link (adjust with your Sheet link)
    sheetLink.href = "https://docs.google.com/spreadsheets/d/1L38NIn6VmqCxqByE12dltFNNZDOv5icEFTHw9XBeNy0";
  
    // Show modal
    resultModal.style.display = "block";
  
    // Save to Google Sheet (via Google Forms)
    const formData = new FormData();
    formData.append('entry.462629437', surname); // Replace with your form field IDs
    formData.append('entry.1961252405', firstname);
    formData.append('entry.729539250', score);
  
    fetch('https://docs.google.com/forms/d/e/1FAIpQLScTigleFzO_y7urT5vYG8Xu0ii6VZ4cmh5mCnZ6PJqxAhnS9Q/formResponse', {
      method: 'POST',
      mode: 'no-cors',
      body: formData
    });
  
  });
  
  // Close modal
  closeModal.onclick = () => resultModal.style.display = "none";
  window.onclick = (e) => { if(e.target == resultModal) resultModal.style.display = "none"; }
  