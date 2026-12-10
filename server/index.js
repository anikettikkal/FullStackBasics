import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'

const app = express()

// Enable CORS
app.use(cors());

// direct added static files into server by using dist folder , that can be created 
// by using npm run build command in frontend and we just drag it server side
app.use(express.static('dist'));

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send("Server App is Created")
})

app.get('/api/jokes', (req, res) => {
    const jokes = [
        {
            id: 1,
            title: "Programmer's Life",
            actualJoke: "Why do programmers prefer dark mode? Because light attracts bugs!"
        },
        {
            id: 2,
            title: "Java Joke",
            actualJoke: "Why did the Java developer wear glasses? Because he couldn't C#!"
        },
        {
            id: 3,
            title: "Computer Problem",
            actualJoke: "Why was the computer cold? Because it left its Windows open!"
        },
        {
            id: 4,
            title: "Array Joke",
            actualJoke: "Why did the array go to school? Because it wanted to improve its elements!"
        },
        {
            id: 5,
            title: "Database Joke",
            actualJoke: "Why did the database administrator leave his wife? She had too many relationships!"
        },
        {
            id: 6,
            title: "HTML Joke",
            actualJoke: "Why did the HTML developer go broke? Because he used up all his cache!"
        },
        {
            id: 7,
            title: "JavaScript Joke",
            actualJoke: "Why was JavaScript sad? Because it didn't know how to handle its promises!"
        },
        {
            id: 8,
            title: "Bug Joke",
            actualJoke: "A programmer's wife tells him: Go to the store and buy a loaf of bread. If they have eggs, buy a dozen. He comes home with 12 loaves of bread!"
        },
        {
            id: 9,
            title: "Loop Joke",
            actualJoke: "Why did the programmer get stuck in the shower? Because the instructions said wash, rinse, and repeat!"
        },
        {
            id: 10,
            title: "Developer Joke",
            actualJoke: "How many programmers does it take to change a light bulb? None. It's a hardware problem!"
        }
    ];

    res.send(jokes);
})

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);

})