// backend/nlp.js
const natural = new require('natural');
const path = require('path');
const fs = require('fs');

// Load the career dataset
const datasetPath = path.join(__dirname, '..', 'data', 'career_dataset.json');
const careerData = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));

// Initialize the tokenizer
const tokenizer = new natural.WordTokenizer();

function analyzeResponses(studentResponses) {
    // Combine all text responses into a single string
    const combinedText = `${studentResponses.interests} ${studentResponses.strengths} ${studentResponses.hobbies}`.toLowerCase();
    
    // Tokenize the text (split into individual words)
    const tokens = tokenizer.tokenize(combinedText);
    
    // Calculate scores for each career path
    const careerScores = {};
    careerData.forEach(career => {
        careerScores[career.career] = 0;
        career.keywords.forEach(keyword => {
            if (tokens.includes(keyword)) {
                careerScores[career.career]++;
            }
        });
    });

    // Find the career with the highest score
    let bestCareer = null;
    let maxScore = -1;

    for (const career in careerScores) {
        if (careerScores[career] > maxScore) {
            maxScore = careerScores[career];
            bestCareer = career;
        }
    }
    
    // If no keywords matched, return a default response
    if (maxScore === 0) {
        return {
            career: "Generalist",
            description: "Your interests are broad! This is a great sign of a curious mind. To help us narrow down the options, try adding more specific details about the activities you enjoy or subjects you excel at.",
            courses: [
                 { "name": "Explore a Variety of Fields on Coursera", "url": "https://www.coursera.org/" },
                 { "name": "Learn a New Skill on Udemy", "url": "https://www.udemy.com/" }
            ]
        };
    }
    
    // Return the full data for the recommended career
    return careerData.find(career => career.career === bestCareer);
}

module.exports = { analyzeResponses };