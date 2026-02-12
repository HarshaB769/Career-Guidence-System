// frontend/app.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('career-form');
    const submitBtn = document.getElementById('submit-btn');
    const resultsContainer = document.getElementById('results-container');
    const careerTitle = document.getElementById('career-title');
    const careerDescription = document.getElementById('career-description');
    const courseList = document.getElementById('course-list');

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevent default form submission

        // 1. Get form data
        const studentData = {
            name: document.getElementById('name').value,
            age: document.getElementById('age').value,
            interests: document.getElementById('interests').value,
            strengths: document.getElementById('strengths').value,
            hobbies: document.getElementById('hobbies').value,
        };

        // 2. Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Analyzing...';
        resultsContainer.classList.add('hidden');

        try {
            // 3. Send data to the backend API
            const response = await fetch('http://localhost:3000/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(studentData),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const result = await response.json();
            
            // 4. Display the results
            displayResults(result);

        } catch (error) {
            console.error("Error fetching recommendation:", error);
            careerTitle.textContent = 'Error';
            careerDescription.textContent = 'Could not fetch recommendation. Please make sure the backend server is running and try again.';
            courseList.innerHTML = '';
            resultsContainer.classList.remove('hidden');
        } finally {
            // 5. Reset button state
            submitBtn.disabled = false;
            submitBtn.textContent = 'Analyze & Recommend';
        }
    });

    function displayResults(data) {
        careerTitle.textContent = data.career;
        careerDescription.textContent = data.description;
        
        // Clear previous course list
        courseList.innerHTML = '';
        
        // Populate new course list
        data.courses.forEach(course => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = course.url;
            a.textContent = course.name;
            a.target = '_blank'; // Open in a new tab
            li.appendChild(a);
            courseList.appendChild(li);
        });
        
        // Show the results section
        resultsContainer.classList.remove('hidden');
    }
});