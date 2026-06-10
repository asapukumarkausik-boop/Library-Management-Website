const books = [
    // Mathematics (existing)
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
      image: "https://m.media-amazon.com/images/I/71xPQ1lKkVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 4,
      title: "The Well of Ascension",
      author: "Brandon Sanderson",
      category: "fantasy",
      description: "Second book in the Mistborn trilogy.",
      image: "https://m.media-amazon.com/images/I/91XGHN8sAQL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 5,
      title: "The Hero of Ages",
      author: "Brandon Sanderson",
      category: "fantasy",
      description: "Final book in the original Mistborn trilogy.",
      image: "https://m.media-amazon.com/images/I/91XGHN8sAQL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 6,
      title: "Elantris",
      author: "Brandon Sanderson",
      category: "fantasy",
      description: "Standalone fantasy novel about a fallen city of gods.",
      image: "https://m.media-amazon.com/images/I/81ZRC-1eHkL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 7,
      title: "Warbreaker",
      author: "Brandon Sanderson",
      category: "fantasy",
      description: "Standalone fantasy novel about gods and magic based on color.",
      image: "https://m.media-amazon.com/images/I/81ZRC-1eHkL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 8,
      title: "The Way of Kings",
      author: "Brandon Sanderson",
      category: "fantasy",
      description: "First book in the Stormlight Archive epic fantasy series.",
      image: "https://m.media-amazon.com/images/I/91a-dL30Y6L._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 9,
      title: "Words of Radiance",
      author: "Brandon Sanderson",
      category: "fantasy",
      description: "Second book in the Stormlight Archive series.",
      image: "https://m.media-amazon.com/images/I/91a-dL30Y6L._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 10,
      title: "Oathbringer",
      author: "Brandon Sanderson",
      category: "fantasy",
      description: "Third book in the Stormlight Archive series.",
      image: "https://m.media-amazon.com/images/I/91a-dL30Y6L._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 11,
      title: "Rhythm of War",
      author: "Brandon Sanderson",
      category: "fantasy",
      description: "Fourth book in the Stormlight Archive series.",
      image: "https://m.media-amazon.com/images/I/91a-dL30Y6L._AC_UF1000,1000_QL80_.jpg",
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
      image: "https://m.media-amazon.com/images/I/91b8oNwaV1L._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 14,
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      category: "fantasy",
      description: "Bilbo Baggins goes on an unexpected journey with a group of dwarves.",
      image: "https://m.media-amazon.com/images/I/710+HcoP38L._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 15,
      title: "A Court of Thorns and Roses",
      author: "Sarah J. Maas",
      category: "fantasy",
      description: "First book in the ACOTAR fantasy romance series.",
      image: "https://m.media-amazon.com/images/I/91b8oNwaV1L._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
  
    // Thriller/Mystery/Suspense
    {
      id: 16,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      category: "thriller",
      description: "A psychological thriller about a woman who shoots her husband and then stops speaking.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 17,
      title: "The Shadow of the Wind",
      author: "Carlos Ruiz Zafón",
      category: "thriller",
      description: "A mysterious book leads to a dangerous quest in post-war Barcelona.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 18,
      title: "Gone Girl",
      author: "Gillian Flynn",
      category: "thriller",
      description: "A woman disappears on her wedding anniversary, and all eyes turn to her husband.",
      image: "https://m.media-amazon.com/images/I/71FZo7fhQkL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 19,
      title: "The Girl with the Dragon Tattoo",
      author: "Stieg Larsson",
      category: "thriller",
      description: "A journalist and a hacker investigate a 40-year-old disappearance.",
      image: "https://m.media-amazon.com/images/I/71I6xQY1UJL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 20,
      title: "And Then There Were None",
      author: "Agatha Christie",
      category: "thriller",
      description: "Ten strangers are invited to an island, and then they start dying one by one.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 21,
      title: "The Da Vinci Code",
      author: "Dan Brown",
      category: "thriller",
      description: "A murder in the Louvre leads to a trail of clues hidden in Da Vinci's works.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
  
    // Romance
    {
      id: 22,
      title: "It Ends with Us",
      author: "Colleen Hoover",
      category: "romance",
      description: "A heartbreaking love story about breaking cycles of abuse.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 23,
      title: "It Starts with Us",
      author: "Colleen Hoover",
      category: "romance",
      description: "Sequel to It Ends with Us, continuing Lily and Atlas's story.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 24,
      title: "Book Lovers",
      author: "Emily Henry",
      category: "romance",
      description: "A literary agent and editor find love in a small town.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 25,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      category: "romance",
      description: "The classic romance between Elizabeth Bennet and Mr. Darcy.",
      image: "https://m.media-amazon.com/images/I/71Q1tPupKjL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 26,
      title: "The Love Hypothesis",
      author: "Ali Hazelwood",
      category: "romance",
      description: "A fake dating romance between a PhD student and a young professor.",
      image: "https://m.media-amazon.com/images/I/71VX8N+O3ZL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 27,
      title: "Red, White & Royal Blue",
      author: "Casey McQuiston",
      category: "romance",
      description: "The First Son of the U.S. falls for the Prince of Wales.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
  
    // Science Fiction
    {
      id: 28,
      title: "All Systems Red",
      author: "Martha Wells",
      category: "scifi",
      description: "First in the Murderbot Diaries about a self-aware security android.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 29,
      title: "Dune",
      author: "Frank Herbert",
      category: "scifi",
      description: "The epic science fiction saga of Paul Atreides and the desert planet Arrakis.",
      image: "https://m.media-amazon.com/images/I/91uD8pApdUL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 30,
      title: "The Martian",
      author: "Andy Weir",
      category: "scifi",
      description: "An astronaut stranded on Mars must find a way to survive.",
      image: "https://m.media-amazon.com/images/I/91uD8pApdUL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 31,
      title: "Ender's Game",
      author: "Orson Scott Card",
      category: "scifi",
      description: "A gifted child is trained through increasingly difficult war games.",
      image: "https://m.media-amazon.com/images/I/91uD8pApdUL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 32,
      title: "Project Hail Mary",
      author: "Andy Weir",
      category: "scifi",
      description: "A lone astronaut must save the earth from disaster in this science adventure.",
      image: "https://m.media-amazon.com/images/I/91X1UJOAWVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
  
    // Self-Help/Productivity
    {
      id: 33,
      title: "Feel Good Productivity",
      author: "Ali Abdaal",
      category: "selfhelp",
      description: "How to do more of what matters to you.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 34,
      title: "Digital Minimalism",
      author: "Cal Newport",
      category: "selfhelp",
      description: "Choosing a focused life in a noisy world.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 35,
      title: "Atomic Habits",
      author: "James Clear",
      category: "selfhelp",
      description: "Tiny changes, remarkable results - build good habits and break bad ones.",
      image: "https://m.media-amazon.com/images/I/91bYsX41DVL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 36,
      title: "The 7 Habits of Highly Effective People",
      author: "Stephen R. Covey",
      category: "selfhelp",
      description: "Powerful lessons in personal change from a renowned leadership authority.",
      image: "https://m.media-amazon.com/images/I/71-2eY8sMIL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 37,
      title: "Man's Search for Meaning",
      author: "Viktor Frankl",
      category: "selfhelp",
      description: "A psychiatrist's memoir of surviving Nazi camps and his theory of meaning.",
      image: "https://m.media-amazon.com/images/I/71hTq4JdnVL._AC_UF1000,1000_QL80_.jpg",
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
      image: "https://m.media-amazon.com/images/I/71X3OeQqJBL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    },
    {
      id: 40,
      title: "Wuthering Heights",
      author: "Emily Brontë",
      category: "classic",
      description: "The passionate and tragic story of Heathcliff and Catherine.",
      image: "https://m.media-amazon.com/images/I/71X3OeQqJBL._AC_UF1000,1000_QL80_.jpg",
      link: "#"
    }
  ];
  
  // Format category for display
  function formatCategory(category) {
    const categoryMap = {
      'fantasy': 'Fantasy',
      'thriller': 'Thriller/Mystery',
      'romance': 'Romance',
      'scifi': 'Science Fiction',
      'selfhelp': 'Self-Help',
      'classic': 'Classic Literature',
      'math': 'Mathematics'
    };
    return categoryMap[category] || category;
  }
  
  // Setup search functionality
  function setupSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    searchBtn.addEventListener('click', function() {
      const searchTerm = searchInput.value.toLowerCase();
      const filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(searchTerm) || 
        book.author.toLowerCase().includes(searchTerm) ||
        book.category.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm)
      );
      displayBooks(filteredBooks);
    });
    
    searchInput.addEventListener('keyup', function(e) {
      if (e.key === 'Enter') {
        searchBtn.click();
      }
    });
  }
  
  // Setup category filter
  function setupCategoryFilter() {
    const categoryFilter = document.getElementById('categoryFilter');
    
    categoryFilter.addEventListener('change', function() {
      const category = this.value;
      let filteredBooks = [];
      
      if (category === 'all') {
        filteredBooks = books;
      } else {
        filteredBooks = books.filter(book => book.category === category);
      }
      
      displayBooks(filteredBooks);
    });
  }