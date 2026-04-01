// Mock Image Fetching Service
// In a real app, this would call an API like Unsplash source API.

const placeholderImages = [
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop", // Tech/Space
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop", // Coding
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop", // Tech Board
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop", // Business
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2070&auto=format&fit=crop"  // Nature
];

async function fetchImageForTopic(topic) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Return a random image for the mock
    const randomIndex = Math.floor(Math.random() * placeholderImages.length);
    return placeholderImages[randomIndex];
}

module.exports = {
    fetchImageForTopic
};
