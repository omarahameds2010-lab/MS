const Facts = [
    "Immerse Education awarded Mostafa a 45% scholarship through its essay competition.",
    "NASA Space Apps Challenge recognized him as a Galactic Problem Solver.",
    "He achieved 14th place at GAAC.",
    "He completed the 30-day Leading with Character journey by Oxford / Legatum.",
    "He serves as an IOY Ambassador for the 2026–2027 term.",
    "A Lumi educational activity he contributed to reached around 80 students.",
    "He scored 98% in Nutrition and Wellbeing from FutureLearn / University of Aberdeen.",
    "He created the Beyond Borders scholarship roadmap workshop.",
    "He completed Deep Learning with PyTorch at FreeAcademy.ai — six lessons plus the final exam.",
    "He holds the OPSWAT ICIP certificate.",
    "He volunteered with Resala on community and social-impact activities.",
    "He represented youth as a delegate at IYC13 and an ambassador at IYC14.",
    "His research interests include AI in healthcare, bioinformatics and DNA/RNA nanotechnology.",
    "He helped organize SDI scientific sessions including Bioinformatics and AI in Healthcare.",
    "He manages opportunities and applications at Noqta Bedaya.",
    "He worked on the Moore's Law and server energy consumption research project.",
    "Arabic is his native language and his English level is B2 (Upper-Intermediate).",
    "He believes learning should extend beyond the classroom.",
    "He earned the ALDEVERE Certificate of Entry for the Research Question Prize.",
    "He completed 15 TED-Ed Future Forward lessons.",
    "He contributed scientific content review to make complex concepts accessible.",
    "He is an aspiring Engineer and Computer Scientist focused on AI and innovation.",
];

export const factTittles = [
    'Mostafa’s Highlights!',
    'Did you Know?',
    'Loading His Journey...',
    'Achievement Unlocked!',
    'Knowledge Drop!',
    'Research Mode On!',
    'Think About It:',
    'Fact Check:',
    'Explore His Story:',
    'Inspiring Byte!',
    'Curiosity Feed:',
    'Key Milestone:',
];

export const docTitles = [
    "Mostafa Yasser Fawzy",
    "Mostafa's Portfolio ✦",
    "Research & STEM ✦",
    "Galactic Problem Solver 🚀",
    "IOY Ambassador 🌍",
    "45% Scholarship 🎓",
    "Back to Mostafa's World",
];

export function shuffleArray(array) {
    for (var i = array.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
}

export default Facts;
