// books.js - Updated with pagination and read functionality
const books = [
    {
        id: 1,
        title: "Advanced Calculus",
        author: "Harvard Mathematics",
        category: "math",
        description: "A comprehensive guide to advanced calculus concepts for university students.",
        image: "https://m.media-amazon.com/images/I/71m+Qtq+HrL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 2,
        title: "Algebra",
        author: "Jean Gallier",
        category: "math",
        description: "Modern algebra concepts with practical applications in computer science.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAOadNoQafPkD22GXgOJszQCE88p9QXgkBLw&s",
        link: "#"
      },
    
      // Fantasy
      {
        id: 3,
        title: "The Final Empire",
        author: "Brandon Sanderson",
        category: "fantasy",
        description: "First book in the Mistborn trilogy about a world where the Dark Lord has won.",
        image: "https://m.media-amazon.com/images/I/91U6rc7u0yL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 4,
        title: "The Well of Ascension",
        author: "Brandon Sanderson",
        category: "fantasy",
        description: "Second book in the Mistborn trilogy.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZHzUxIAbilCPUdddOGsqlOt_qEANH9L8r6g&s",
        link: "#"
      },
      {
        id: 5,
        title: "The Hero of Ages",
        author: "Brandon Sanderson",
        category: "fantasy",
        description: "Final book in the original Mistborn trilogy.",
        image: "https://m.media-amazon.com/images/I/91L6dDhrftL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 6,
        title: "Elantris",
        author: "Brandon Sanderson",
        category: "fantasy",
        description: "Standalone fantasy novel about a fallen city of gods.",
        image: "https://m.media-amazon.com/images/I/813tKaoxsEL._UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 7,
        title: "Warbreaker",
        author: "Brandon Sanderson",
        category: "fantasy",
        description: "Standalone fantasy novel about gods and magic based on color.",
        image: "https://m.media-amazon.com/images/I/614EWlujAvL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 8,
        title: "The Way of Kings",
        author: "Brandon Sanderson",
        category: "fantasy",
        description: "First book in the Stormlight Archive epic fantasy series.",
        image: "https://m.media-amazon.com/images/I/91UDzcPH-nL._AC_UF1000,1000_QL80_.jpg",
        link: "./pdf/Way-of-Kings-1-3-2.pdf"
      },
      {
        id: 9,
        title: "Words of Radiance",
        author: "Brandon Sanderson",
        category: "fantasy",
        description: "Second book in the Stormlight Archive series.",
        image: "https://m.media-amazon.com/images/I/81ZhQEoJm0L.jpg",
        link: "#"
      },
      {
        id: 10,
        title: "Oathbringer",
        author: "Brandon Sanderson",
        category: "fantasy",
        description: "Third book in the Stormlight Archive series.",
        image: "https://m.media-amazon.com/images/I/91x4fchgt2L._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 11,
        title: "Rhythm of War",
        author: "Brandon Sanderson",
        category: "fantasy",
        description: "Fourth book in the Stormlight Archive series.",
        image: "https://m.media-amazon.com/images/I/81ZR25hH7eL.jpg",
        link: "#"
      },
      {
        id: 12,
        title: "The Name of the Wind",
        author: "Patrick Rothfuss",
        category: "fantasy",
        description: "The story of Kvothe, an adventurer and musician with a dark past.",
        image: "https://m.media-amazon.com/images/I/91b8oNwaV1L._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 13,
        title: "The Lies of Locke Lamora",
        author: "Scott Lynch",
        category: "fantasy",
        description: "First book in the Gentleman Bastard series about a gang of con artists.",
        image: "https://m.media-amazon.com/images/I/71Hp0VjEETL._UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 14,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        category: "fantasy",
        description: "Bilbo Baggins goes on an unexpected journey with a group of dwarves.",
        image: "https://m.media-amazon.com/images/I/91ZX8zNpwZL._UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 15,
        title: "A Court of Thorns and Roses",
        author: "Sarah J. Maas",
        category: "fantasy",
        description: "First book in the ACOTAR fantasy romance series.",
        image: "https://m.media-amazon.com/images/I/81xtUuRY3ML.jpg",
        link: "#"
      },
    
      // Thriller/Mystery/Suspense
      {
        id: 16,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        category: "thriller",
        description: "A psychological thriller about a woman who shoots her husband and then stops speaking.",
        image: "https://m.media-amazon.com/images/I/81JJPDNlxSL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 17,
        title: "The Shadow of the Wind",
        author: "Carlos Ruiz Zafón",
        category: "thriller",
        description: "A mysterious book leads to a dangerous quest in post-war Barcelona.",
        image: "https://m.media-amazon.com/images/I/911-t2Bi+6L._UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 18,
        title: "Gone Girl",
        author: "Gillian Flynn",
        category: "thriller",
        description: "A woman disappears on her wedding anniversary, and all eyes turn to her husband.",
        image: "https://m.media-amazon.com/images/I/71+khXHbe5L._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 19,
        title: "The Girl with the Dragon Tattoo",
        author: "Stieg Larsson",
        category: "thriller",
        description: "A journalist and a hacker investigate a 40-year-old disappearance.",
        image: "https://m.media-amazon.com/images/I/81YW99XIpJL._UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 20,
        title: "And Then There Were None",
        author: "Agatha Christie",
        category: "thriller",
        description: "Ten strangers are invited to an island, and then they start dying one by one.",
        image: "https://m.media-amazon.com/images/I/81nChcVy7CL.jpg",
        link: "#"
      },
      {
        id: 21,
        title: "The Da Vinci Code",
        author: "Dan Brown",
        category: "thriller",
        description: "A murder in the Louvre leads to a trail of clues hidden in Da Vinci's works.",
        image: "https://m.media-amazon.com/images/I/71y4X5150dL.jpg",
        link: "#"
      },
    
      // Romance
      {
        id: 22,
        title: "It Ends with Us",
        author: "Colleen Hoover",
        category: "romance",
        description: "A heartbreaking love story about breaking cycles of abuse.",
        image: "https://m.media-amazon.com/images/I/91CqNElQaKL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 23,
        title: "It Starts with Us",
        author: "Colleen Hoover",
        category: "romance",
        description: "Sequel to It Ends with Us, continuing Lily and Atlas's story.",
        image: "https://m.media-amazon.com/images/I/81FummIc2eL.jpg",
        link: "#"
      },
      {
        id: 24,
        title: "Book Lovers",
        author: "Emily Henry",
        category: "romance",
        description: "A literary agent and editor find love in a small town.",
        image: "https://m.media-amazon.com/images/I/71Xy4AL7jKL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 25,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "romance",
        description: "The classic romance between Elizabeth Bennet and Mr. Darcy.",
        image:"https://rukminim3.flixcart.com/image/850/1000/xif0q/book/f/s/1/pride-prejudice-original-imagy32ephewfga2.jpeg?q=20&crop=false",
        link: "#"
      },
      {
        id: 26,
        title: "The Love Hypothesis",
        author: "Ali Hazelwood",
        category: "romance",
        description: "A fake dating romance between a PhD student and a young professor.",
        image: "https://m.media-amazon.com/images/I/81plBFoPgtL.jpg",
        link: "#"
      },
      {
        id: 27,
        title: "Red, White & Royal Blue",
        author: "Casey McQuiston",
        category: "romance",
        description: "The First Son of the U.S. falls for the Prince of Wales.",
        image: "https://m.media-amazon.com/images/I/71pSRcqtzbL.jpg",
        link: "#"
      },
    
      // Science Fiction
      {
        id: 28,
        title: "All Systems Red",
        author: "Martha Wells",
        category: "scifi",
        description: "First in the Murderbot Diaries about a self-aware security android.",
        image: "https://m.media-amazon.com/images/I/81thdg0KmZL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 29,
        title: "Dune",
        author: "Frank Herbert",
        category: "scifi",
        description: "The epic science fiction saga of Paul Atreides and the desert planet Arrakis.",
        image: "https://m.media-amazon.com/images/I/71oO1E-XPuL._AC_UF1000,1000_QL80_.jpg",
        link: "./pdf/Dune Messiah - Frank Herbert.pdf"
      },
      {
        id: 30,
        title: "The Martian",
        author: "Andy Weir",
        category: "scifi",
        description: "An astronaut stranded on Mars must find a way to survive.",
        image: "https://m.media-amazon.com/images/I/A1ASEl5HBZL._UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 31,
        title: "Ender's Game",
        author: "Orson Scott Card",
        category: "scifi",
        description: "A gifted child is trained through increasingly difficult war games.",
        image: "https://m.media-amazon.com/images/I/81+IUsYtGTL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 32,
        title: "Project Hail Mary",
        author: "Andy Weir",
        category: "scifi",
        description: "A lone astronaut must save the earth from disaster in this science adventure.",
        image: "https://m.media-amazon.com/images/I/81zD9kaVW9L._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
    
      // Self-Help/Productivity
      {
        id: 33,
        title: "Feel Good Productivity",
        author: "Ali Abdaal",
        category: "selfhelp",
        description: "How to do more of what matters to you.",
        image: "https://m.media-amazon.com/images/I/71GcwzanFpL.jpg",
        link: "#"
      },
      {
        id: 34,
        title: "Digital Minimalism",
        author: "Cal Newport",
        category: "selfhelp",
        description: "Choosing a focused life in a noisy world.",
        image: "https://m.media-amazon.com/images/I/61xdhZU7FlL.jpg",
        link: "#"
      },
      {
        id: 35,
        title: "Atomic Habits",
        author: "James Clear",
        category: "selfhelp",
        description: "Tiny changes, remarkable results - build good habits and break bad ones.",
        image: "https://m.media-amazon.com/images/I/81F90H7hnML.jpg",
        link: "#"
      },
      {
        id: 36,
        title: "The 7 Habits of Highly Effective People",
        author: "Stephen R. Covey",
        category: "selfhelp",
        description: "Powerful lessons in personal change from a renowned leadership authority.",
        image: "https://m.media-amazon.com/images/I/71rmHeQeuRL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 37,
        title: "Man's Search for Meaning",
        author: "Viktor Frankl",
        category: "selfhelp",
        description: "A psychiatrist's memoir of surviving Nazi camps and his theory of meaning.",
        image: "https://m.media-amazon.com/images/I/61157LApbuL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
    
      // Classic Literature
      {
        id: 38,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        category: "classic",
        description: "The classic romance between Elizabeth Bennet and Mr. Darcy.",
        image: "https://m.media-amazon.com/images/I/71Q1tPupKjL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
      },
      {
        id: 39,
        title: "A Tale of Two Cities",
        author: "Charles Dickens",
        category: "classic",
        description: "It was the best of times, it was the worst of times...",
        image: "https://rukminim2.flixcart.com/image/850/1000/xif0q/book/n/0/n/a-tale-of-two-cities-deluxe-hardbound-edition-original-imagjzzgzzrggzxq.jpeg?q=20&crop=false",
        link: "#"
      },
      {
        id: 40,
        title: "Wuthering Heights",
        author: "Emily Brontë",
        category: "classic",
        description: "The passionate and tragic story of Heathcliff and Catherine.",
        image: "https://m.media-amazon.com/images/I/81-jFO1dm8L._UF1000,1000_QL80_.jpg",
        link: "#"
      },
      // Wheel of Time Series (14 books)
      {
          id: 41,
          title: "The Eye of the World",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 1 of Wheel of Time - Three young villagers flee from monstrous forces.",
          image: "https://m.media-amazon.com/images/I/411-TSdxIrL._SY300_.jpg",
          link: "#"
      },
      {
          id: 42,
          title: "The Great Hunt",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 2 of Wheel of Time - The hunt for the Horn of Valere begins.",
          image: "https://m.media-amazon.com/images/I/511NXKY1K+L._SY300_.jpg",
          link: "#"
      },
      {
          id: 43,
          title: "The Dragon Reborn",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 3 of Wheel of Time - Rand al'Thor embraces his destiny.",
          image: "https://m.media-amazon.com/images/I/517+GcXfLkL._SY300_.jpg",
          link: "#"
      },
      {
          id: 44,
          title: "The Shadow Rising",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 4 of Wheel of Time - The Aiel Waste holds ancient secrets.",
          image: "https://m.media-amazon.com/images/I/51-QhUNE5sL._SY300_.jpg",
          link: "#"
      },
      {
          id: 45,
          title: "The Fires of Heaven",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 5 of Wheel of Time - War engulfs the land as prophecies unfold.",
          image: "https://m.media-amazon.com/images/I/51OXuxTgJkL._SY300_.jpg",
          link: "#"
      },
      {
          id: 46,
          title: "Lord of Chaos",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 6 of Wheel of Time - The Aes Sedai face division and betrayal.",
          image: "https://m.media-amazon.com/images/I/51fOI9+4CtL._SY300_.jpg",
          link: "#"
      },
      {
          id: 47,
          title: "A Crown of Swords",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 7 of Wheel of Time - The struggle for the crown of Illian begins.",
          image: "https://m.media-amazon.com/images/I/51nyktT-M-L._SY300_.jpg",
          link: "#"
      },
      {
          id: 48,
          title: "The Path of Daggers",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 8 of Wheel of Time - The Seanchan invasion continues.",
          image: "https://m.media-amazon.com/images/I/51I1K0q4SLL._SY300_.jpg",
          link: "#"
      },
      {
          id: 49,
          title: "Winter's Heart",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 9 of Wheel of Time - Rand attempts to cleanse the male half of the Source.",
          image: "https://m.media-amazon.com/images/I/51hcQr2wcUL._SY300_.jpg",
          link: "#"
      },
      {
          id: 50,
          title: "Crossroads of Twilight",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 10 of Wheel of Time - The world awaits the aftermath of the cleansing.",
          image: "https://m.media-amazon.com/images/I/51XajYj6DhL._SY300_.jpg",
          link: "#"
      },
      {
          id: 51,
          title: "Knife of Dreams",
          author: "Robert Jordan",
          category: "fantasy",
          description: "Book 11 of Wheel of Time - The Last Battle draws ever closer.",
          image: "https://m.media-amazon.com/images/I/41z-2cpnbsL._SY300_.jpg",
          link: "#"
      },
      {
          id: 52,
          title: "The Gathering Storm",
          author: "Robert Jordan & Brandon Sanderson",
          category: "fantasy",
          description: "Book 12 of Wheel of Time - The beginning of the end approaches.",
          image: "https://m.media-amazon.com/images/I/51MIsslytgL._SY300_.jpg",
          link: "#"
      },
      {
          id: 53,
          title: "Towers of Midnight",
          author: "Robert Jordan & Brandon Sanderson",
          category: "fantasy",
          description: "Book 13 of Wheel of Time - The forces of Light prepare for Tarmon Gai'don.",
          image: "https://m.media-amazon.com/images/I/51LKofHUGfL._SY300_.jpg",
          link: "#"
      },
      {
          id: 54,
          title: "A Memory of Light",
          author: "Robert Jordan & Brandon Sanderson",
          category: "fantasy",
          description: "Book 14 of Wheel of Time - The Last Battle finally arrives.",
          image: "https://m.media-amazon.com/images/I/51JozVKOKLL._SY300_.jpg",
          link: "#"
      },
      
      // Harry Potter Series (7 books)
      {
          id: 55,
          title: "Harry Potter and the Philosopher's Stone",
          author: "J.K. Rowling",
          category: "fantasy",
          description: "Book 1 - Harry discovers he's a wizard and attends Hogwarts.",
          image: "https://m.media-amazon.com/images/I/5165He67NEL._PJku-sticker-v7,TopRight,0,-50._SY300_.jpg",
          link: "#"
      },
      {
          id: 56,
          title: "Harry Potter and the Chamber of Secrets",
          author: "J.K. Rowling",
          category: "fantasy",
          description: "Book 2 - A mysterious force petrifies Hogwarts students.",
          image: "https://m.media-amazon.com/images/I/510CXXt9CqL._PJku-sticker-v7,TopRight,0,-50._SY300_.jpg",
          link: "#"
      },
      {
          id: 57,
          title: "Harry Potter and the Prisoner of Azkaban",
          author: "J.K. Rowling",
          category: "fantasy",
          description: "Book 3 - Sirius Black escapes from Azkaban.",
          image: "https://m.media-amazon.com/images/I/51n7uF9FfxL._PJku-sticker-v7,TopRight,0,-50._SY300_.jpg",
          link: "#"
      },
      {
          id: 58,
          title: "Harry Potter and the Goblet of Fire",
          author: "J.K. Rowling",
          category: "fantasy",
          description: "Book 4 - The Triwizard Tournament comes to Hogwarts.",
          image: "https://m.media-amazon.com/images/I/513TQ4ihqqL._PJku-sticker-v7,TopRight,0,-50._SY300_.jpg",
          link: "#"
      },
      {
          id: 59,
          title: "Harry Potter and the Order of the Phoenix",
          author: "J.K. Rowling",
          category: "fantasy",
          description: "Book 5 - Voldemort returns and the Ministry denies it.",
          image: "https://m.media-amazon.com/images/I/51iQwWIl+XL._PJku-sticker-v7,TopRight,0,-50._SY300_.jpg",
          link: "#"
      },
      {
          id: 60,
          title: "Harry Potter and the Half-Blood Prince",
          author: "J.K. Rowling",
          category: "fantasy",
          description: "Book 6 - Dumbledore teaches Harry about Voldemort's past.",
          image: "https://m.media-amazon.com/images/I/51ibZl+yt8L._PJku-sticker-v7,TopRight,0,-50._SY300_.jpg",
          link: "#"
      },
      {
          id: 61,
          title: "Harry Potter and the Deathly Hallows",
          author: "J.K. Rowling",
          category: "fantasy",
          description: "Book 7 - The final battle between Harry and Voldemort.",
          image: "https://m.media-amazon.com/images/I/51-GvIoiqYL._PJku-sticker-v7,TopRight,0,-50._SY300_.jpg",
          link: "#"
      },
      
      // Poppy War Trilogy (3 books)
      {
          id: 62,
          title: "The Poppy War",
          author: "R.F. Kuang",
          category: "fantasy",
          description: "Book 1 - A war orphan discovers her shamanic powers.",
          image: "https://m.media-amazon.com/images/I/51Tddq0v-5L._SY300_.jpg",
          link: "#"
      },
      {
          id: 63,
          title: "The Dragon Republic",
          author: "R.F. Kuang",
          category: "fantasy",
          description: "Book 2 - Rin joins forces with the Dragon Warlord.",
          image: "https://m.media-amazon.com/images/I/51dzhqHC4mL._SY300_.jpg",
          link: "#"
      },
      {
          id: 64,
          title: "The Burning God",
          author: "R.F. Kuang",
          category: "fantasy",
          description: "Book 3 - The final chapter in Rin's devastating journey.",
          image: "https://m.media-amazon.com/images/I/51XdA81qyyL._SY300_.jpg",
          link: "#"
      },
      {
        id: 65,
        title: "Solo leveling",
        author: "Chugong",
        category: "fantasy",
        description: "A story about a weak hunter who becomes the strongest.",
        image: "https://m.media-amazon.com/images/I/816hywlmu-L._AC_UF1000,1000_QL80_.jpg",
        link: "./pdf/solo_leveling.jpg"
      },
      {
        id: 66,
        title: "The Feynman Lectures on Physics",
        author: "Richard P. Feynman",
        category: "physics",
        description: "A comprehensive introduction to physics by Nobel laureate Richard Feynman.",
        image: "https://m.media-amazon.com/images/I/71yIHocz9yL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
    },
    {
        id: 67,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        category: "physics",
        description: "A landmark book explaining the nature of time and the universe.",
        image: "https://m.media-amazon.com/images/I/81pQPZAFWbL.jpg",
        link: "#"
    },
    {
        id: 68,
        title: "Six Easy Pieces",
        author: "Richard P. Feynman",
        category: "physics",
        description: "Six essential lessons from the Feynman Lectures, perfect for beginners.",
        image: "https://m.media-amazon.com/images/I/71ZstAiDJmL._AC_UF1000,1000_QL80_.jpg",
        link: "#"
    },
    {
        id: 69,
        title: "The Elegant Universe",
        author: "Brian Greene",
        category: "physics",
        description: "An exploration of string theory and the nature of space-time.",
        image: "https://m.media-amazon.com/images/I/81l-F7EdFJL._UF894,1000_QL80_.jpg",
        link: "#"
    },
    {
        id: 70,
        title: "Astrophysics for People in a Hurry",
        author: "Neil deGrasse Tyson",
        category: "physics",
        description: "A short yet profound introduction to the wonders of astrophysics.",
        image: "https://m.media-amazon.com/images/I/914EiU2QImL.jpg",
        link: "#"
    }
    
];

// DOM Elements
const booksContainer = document.getElementById('booksContainer');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const searchBtn = document.getElementById('searchBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const currentPageEl = document.getElementById('currentPage');
const totalPagesEl = document.getElementById('totalPages');

// Pagination variables
let currentPage = 1;
const booksPerPage = 12;
let filteredBooks = [...books];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayBooks();
    setupEventListeners();
});

// Display books with pagination
function displayBooks() {
    const startIndex = (currentPage - 1) * booksPerPage;
    const endIndex = startIndex + booksPerPage;
    const booksToDisplay = filteredBooks.slice(startIndex, endIndex);
    
    booksContainer.innerHTML = '';
    
    if (booksToDisplay.length === 0) {
        booksContainer.innerHTML = `
        <div class="no-results">
            <i class="fas fa-book-open"></i>
            <h3>No books found</h3>
            <p>Try adjusting your search or filter criteria</p>
        </div>
        `;
        return;
    }

    booksToDisplay.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
        <div class="book-cover">
            <img src="${book.image}" alt="${book.title}" onerror="this.src='https://via.placeholder.com/300x450?text=No+Cover'">
            ${getBookBadge(book.category)}
        </div>
        <div class="book-info">
            <h3>${book.title}</h3>
            <p class="author">${book.author}</p>
            <div class="book-meta">
                <span class="genre-tag">${formatCategory(book.category)}</span>
                ${getRandomRating()}
            </div>
            <p class="book-description">${truncateDescription(book.description)}</p>
            <div class="book-actions">
                <a href="${book.link}" class="btn btn-primary read-btn" target="_blank">
                    <i class="fas fa-book-open"></i> Read
                </a>
                <button class="btn btn-outline details-btn">
                    <i class="fas fa-info-circle"></i> Details
                </button>
            </div>
        </div>
        `;
        booksContainer.appendChild(bookCard);
    });

    // Update pagination controls
    updatePaginationControls();
}

// Helper functions
function getBookBadge(category) {
    const badges = {
        'fantasy': '<span class="book-badge fantasy">Bestseller</span>',
        'scifi': '<span class="book-badge scifi">Classic</span>',
        'selfhelp': '<span class="book-badge selfhelp">Popular</span>',
        'math': '<span class="book-badge math">Academic</span>',
        'physics': '<span class="book-badge physics">Academic</span>',
    };
    return badges[category] || '';
}

function formatCategory(category) {
    const categoryMap = {
        'fantasy': 'Fantasy',
        'thriller': 'Thriller',
        'romance': 'Romance',
        'scifi': 'Sci-Fi',
        'selfhelp': 'Self-Help',
        'classic': 'Classic',
        'math': 'Mathematics',
        'physics': 'Physics'
    };
    return categoryMap[category] || category;
}

function getRandomRating() {
    const rating = (Math.random() * 1 + 4).toFixed(1); // Random between 4.0 and 5.0
    return `
    <div class="rating">
        <i class="fas fa-star"></i>
        <span>${rating}</span>
    </div>
    `;
}

function truncateDescription(desc) {
    return desc.length > 120 ? desc.substring(0, 120) + '...' : desc;
}

// Update pagination controls
function updatePaginationControls() {
    const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
    currentPageEl.textContent = currentPage;
    totalPagesEl.textContent = totalPages;
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

// Event handlers
function setupEventListeners() {
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') handleSearch();
    });

    categoryFilter.addEventListener('change', handleFilter);
    
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            displayBooks();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            displayBooks();
        }
    });
}

// Handle search functionality
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    currentPage = 1;
    filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) || 
        book.author.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm)
    );
    displayBooks();
}

// Handle category filtering
function handleFilter() {
  const category = categoryFilter.value;
  currentPage = 1;
  filteredBooks = category === 'all' 
      ? books 
      : books.filter(book => book.category === category);
  displayBooks();
}
