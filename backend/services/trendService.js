// Mock Trends Service
// In a real app, you would use an API like Google Trends or Twitter API

const mockTrends = [
    "The Future of Artificial Intelligence in Healthcare",
    "Top 10 Web Development Frameworks in 2026",
    "Sustainable Living: Simple Daily Changes",
    "How Remote Work is Changing Company Culture",
    "The Rise of Quantum Computing",
    "A Guide to Modern Personal Finance",
    "Why Space Exploration is Heating Up Again",
    "The Evolution of Digital Art and NFTs",
    "Mindfulness Practices for Busy Professionals",
    "Next-Gen Video Game Engines Reaching Photorealism"
];

async function getDailyTrend() {
    // Pick a random trend from the list to simulate fetching a current hot topic
    const randomIndex = Math.floor(Math.random() * mockTrends.length);
    return mockTrends[randomIndex];
}

module.exports = {
    getDailyTrend
};
