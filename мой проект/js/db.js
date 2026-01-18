// Open Future - Database Layer
// LocalStorage-based database simulation with CRUD operations

const DB = {
    // Database keys
    KEYS: {
        USERS: 'of_users',
        COURSES: 'of_courses',
        LESSONS: 'of_lessons',
        DONATIONS: 'of_donations',
        ADMINS: 'of_admins',
        STATS: 'of_stats'
    },

    // Initialize database with default data
    init() {
        if (!localStorage.getItem(this.KEYS.ADMINS)) {
            this.setData(this.KEYS.ADMINS, [
                { id: 1, email: 'admin@openfuture.org', password: 'admin123', name: 'Admin', role: 'super_admin', createdAt: new Date().toISOString() }
            ]);
        }
        if (!localStorage.getItem(this.KEYS.COURSES)) {
            this.setData(this.KEYS.COURSES, [
                { id: 1, name: 'Fun with Numbers', category: 'math', icon: '🔢', lessons: 12, duration: '2 hours', level: 'Beginner', impact: '1 ruler', active: true, enrollments: 245 },
                { id: 2, name: 'Geometry Adventures', category: 'math', icon: '📐', lessons: 15, duration: '3 hours', level: 'Intermediate', impact: '2 pencils', active: true, enrollments: 189 },
                { id: 3, name: 'Science Explorers', category: 'science', icon: '🔬', lessons: 18, duration: '4 hours', level: 'Beginner', impact: '2 pencils', active: true, enrollments: 312 },
                { id: 4, name: 'Planet Earth', category: 'science', icon: '🌍', lessons: 10, duration: '2 hours', level: 'Beginner', impact: '1 notebook', active: true, enrollments: 156 },
                { id: 5, name: 'Creative Arts', category: 'arts', icon: '🎨', lessons: 15, duration: '3 hours', level: 'All Levels', impact: '1 notebook', active: true, enrollments: 278 },
                { id: 6, name: 'Music Basics', category: 'arts', icon: '🎵', lessons: 12, duration: '2.5 hours', level: 'Beginner', impact: '1 eraser', active: true, enrollments: 134 },
                { id: 7, name: 'Creative Writing', category: 'language', icon: '📝', lessons: 14, duration: '3 hours', level: 'Intermediate', impact: '3 pencils', active: true, enrollments: 198 },
                { id: 8, name: 'Reading Champions', category: 'language', icon: '📖', lessons: 20, duration: '4 hours', level: 'All Levels', impact: '1 notebook', active: true, enrollments: 267 },
                { id: 9, name: 'Logic Puzzles', category: 'math', icon: '🧩', lessons: 16, duration: '3 hours', level: 'Advanced', impact: '1 ruler', active: true, enrollments: 145 }
            ]);
        }
        // Initialize lessons for all courses
        if (!localStorage.getItem(this.KEYS.LESSONS)) {
            this.setData(this.KEYS.LESSONS, this.generateLessons());
        }
        if (!localStorage.getItem(this.KEYS.STATS)) {
            this.setData(this.KEYS.STATS, {
                totalKits: 12847,
                totalDonations: 89450,
                totalUsers: 89234,
                totalSchools: 156,
                monthlyGrowth: 12.5
            });
        }
        if (!localStorage.getItem(this.KEYS.DONATIONS)) {
            this.setData(this.KEYS.DONATIONS, [
                { id: 1, name: 'Sarah M.', email: 'sarah@example.com', amount: 50, type: 'once', date: '2026-01-18T10:30:00', kits: 2 },
                { id: 2, name: 'Mike R.', email: 'mike@example.com', amount: 100, type: 'monthly', date: '2026-01-18T09:15:00', kits: 4 },
                { id: 3, name: 'Anonymous', email: 'anon@example.com', amount: 25, type: 'once', date: '2026-01-18T08:00:00', kits: 1 }
            ]);
        }
    },

    // Generate lesson content
    generateLessons() {
        const lessons = {};

        // Fun with Numbers lessons
        lessons['Fun with Numbers'] = [
            { id: 1, title: 'Introduction to Numbers', content: 'Welcome to Fun with Numbers! Today we will learn about counting from 1 to 10.', video: null, quiz: { question: 'What comes after 5?', options: ['4', '6', '7', '3'], correct: 1 } },
            { id: 2, title: 'Addition Basics', content: 'Addition means putting numbers together. When we add 2 + 3, we get 5!', video: null, quiz: { question: 'What is 3 + 4?', options: ['5', '6', '7', '8'], correct: 2 } },
            { id: 3, title: 'Subtraction Fun', content: 'Subtraction means taking away. If you have 5 apples and eat 2, you have 3 left!', video: null, quiz: { question: 'What is 8 - 3?', options: ['4', '5', '6', '7'], correct: 1 } },
            { id: 4, title: 'Counting by Twos', content: 'Let\'s skip count! 2, 4, 6, 8, 10... Can you see the pattern?', video: null, quiz: { question: 'What comes next: 2, 4, 6, ?', options: ['7', '8', '9', '10'], correct: 1 } },
            { id: 5, title: 'Counting by Fives', content: 'Now let\'s count by 5s: 5, 10, 15, 20, 25... This helps when counting money!', video: null, quiz: { question: 'What is 5 + 5 + 5?', options: ['10', '15', '20', '25'], correct: 1 } },
            { id: 6, title: 'Introduction to Multiplication', content: 'Multiplication is fast adding! 3 × 2 means adding 3 two times: 3 + 3 = 6', video: null, quiz: { question: 'What is 2 × 4?', options: ['6', '8', '10', '12'], correct: 1 } },
            { id: 7, title: 'Times Tables: 2s', content: 'Let\'s learn the 2 times table: 2, 4, 6, 8, 10, 12...', video: null, quiz: { question: 'What is 2 × 6?', options: ['10', '12', '14', '16'], correct: 1 } },
            { id: 8, title: 'Times Tables: 5s', content: 'The 5 times table is easy: 5, 10, 15, 20, 25, 30...', video: null, quiz: { question: 'What is 5 × 4?', options: ['15', '20', '25', '30'], correct: 1 } },
            { id: 9, title: 'Division Introduction', content: 'Division means sharing equally. 10 ÷ 2 means sharing 10 things between 2 people.', video: null, quiz: { question: 'What is 12 ÷ 3?', options: ['3', '4', '5', '6'], correct: 1 } },
            { id: 10, title: 'Word Problems', content: 'Let\'s use math in real life! If you have 8 cookies and share with 3 friends...', video: null, quiz: { question: 'Tom has 5 balls. He gets 3 more. How many now?', options: ['6', '7', '8', '9'], correct: 2 } },
            { id: 11, title: 'Number Patterns', content: 'Finding patterns helps us predict! 1, 3, 5, 7, ? What comes next?', video: null, quiz: { question: 'Complete: 10, 20, 30, ?', options: ['35', '40', '45', '50'], correct: 1 } },
            { id: 12, title: 'Math Challenge!', content: 'Congratulations! Let\'s test everything you learned with a final challenge!', video: null, quiz: { question: 'What is 6 × 3 - 8?', options: ['8', '10', '12', '14'], correct: 1 } }
        ];

        // Science Explorers lessons
        lessons['Science Explorers'] = [
            { id: 1, title: 'What is Science?', content: 'Science is how we discover the world! Scientists ask questions and find answers through experiments.', quiz: { question: 'What do scientists do?', options: ['Sleep', 'Ask questions', 'Nothing', 'Eat'], correct: 1 } },
            { id: 2, title: 'The Five Senses', content: 'We explore the world with our 5 senses: sight, hearing, taste, touch, and smell!', quiz: { question: 'How many senses do we have?', options: ['3', '4', '5', '6'], correct: 2 } },
            { id: 3, title: 'States of Matter', content: 'Everything is made of matter! Matter can be solid (ice), liquid (water), or gas (steam).', quiz: { question: 'What state is ice?', options: ['Liquid', 'Gas', 'Solid', 'Plasma'], correct: 2 } },
            { id: 4, title: 'Plants and Growth', content: 'Plants need water, sunlight, and soil to grow. They make their own food through photosynthesis!', quiz: { question: 'What do plants need to grow?', options: ['Only water', 'Water and sunlight', 'Nothing', 'Candy'], correct: 1 } },
            { id: 5, title: 'Animal Habitats', content: 'Animals live in different habitats: forests, oceans, deserts, and more!', quiz: { question: 'Where do fish live?', options: ['Desert', 'Forest', 'Ocean', 'Mountain'], correct: 2 } },
            { id: 6, title: 'The Water Cycle', content: 'Water moves in a cycle: evaporation, condensation, precipitation, and collection!', quiz: { question: 'What happens when water heats up?', options: ['It freezes', 'It evaporates', 'It disappears', 'Nothing'], correct: 1 } },
            { id: 7, title: 'Simple Machines', content: 'Machines help us do work easier! Levers, wheels, and pulleys are simple machines.', quiz: { question: 'What is a wheel?', options: ['An animal', 'A simple machine', 'A plant', 'A food'], correct: 1 } },
            { id: 8, title: 'Magnets', content: 'Magnets attract metal objects! They have two poles: North and South.', quiz: { question: 'What do magnets attract?', options: ['Wood', 'Plastic', 'Metal', 'Paper'], correct: 2 } }
        ];

        // Creative Arts lessons
        lessons['Creative Arts'] = [
            { id: 1, title: 'Colors of the Rainbow', content: 'Learn about primary colors (red, blue, yellow) and how they mix to make new colors!', quiz: { question: 'What colors make green?', options: ['Red + Blue', 'Blue + Yellow', 'Red + Yellow', 'Black + White'], correct: 1 } },
            { id: 2, title: 'Drawing Basic Shapes', content: 'Every drawing starts with shapes! Circles, squares, triangles are your building blocks.', quiz: { question: 'What shape has 3 sides?', options: ['Circle', 'Square', 'Triangle', 'Rectangle'], correct: 2 } },
            { id: 3, title: 'Line Art', content: 'Lines can be straight, curved, zigzag, or wavy. They create movement in your art!', quiz: { question: 'What type of line waves up and down?', options: ['Straight', 'Curved', 'Wavy', 'Dotted'], correct: 2 } },
            { id: 4, title: 'Drawing Animals', content: 'Let\'s draw cute animals using simple shapes! A cat starts with circles and triangles.', quiz: { question: 'What shape makes good cat ears?', options: ['Circle', 'Square', 'Triangle', 'Star'], correct: 2 } },
            { id: 5, title: 'Painting Techniques', content: 'Try different brush strokes: stippling (dots), washing, dry brush, and more!', quiz: { question: 'What is stippling?', options: ['Using lines', 'Using dots', 'Using water', 'Using hands'], correct: 1 } }
        ];

        // Add more basic lessons for other courses
        const defaultLessons = (count, topic) => {
            const arr = [];
            for (let i = 1; i <= count; i++) {
                arr.push({
                    id: i,
                    title: `${topic} - Lesson ${i}`,
                    content: `Welcome to lesson ${i} of ${topic}! This lesson covers important concepts that will help you learn and grow.`,
                    quiz: { question: `What lesson number is this?`, options: [`${i - 1}`, `${i}`, `${i + 1}`, `${i + 2}`], correct: 1 }
                });
            }
            return arr;
        };

        lessons['Geometry Adventures'] = defaultLessons(15, 'Geometry Adventures');
        lessons['Planet Earth'] = defaultLessons(10, 'Planet Earth');
        lessons['Music Basics'] = defaultLessons(12, 'Music Basics');
        lessons['Creative Writing'] = defaultLessons(14, 'Creative Writing');
        lessons['Reading Champions'] = defaultLessons(20, 'Reading Champions');
        lessons['Logic Puzzles'] = defaultLessons(16, 'Logic Puzzles');

        return lessons;
    },

    // Get data from storage
    getData(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    // Set data to storage
    setData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },

    // Users CRUD
    users: {
        getAll() { return DB.getData(DB.KEYS.USERS) || []; },
        getById(id) { return this.getAll().find(u => u.id === id); },
        getByEmail(email) { return this.getAll().find(u => u.email === email); },
        create(user) {
            const users = this.getAll();
            user.id = Date.now();
            user.createdAt = new Date().toISOString();
            users.push(user);
            DB.setData(DB.KEYS.USERS, users);
            return user;
        },
        update(id, updates) {
            const users = this.getAll();
            const idx = users.findIndex(u => u.id === id);
            if (idx !== -1) { users[idx] = { ...users[idx], ...updates }; DB.setData(DB.KEYS.USERS, users); }
            return users[idx];
        },
        delete(id) {
            const users = this.getAll().filter(u => u.id !== id);
            DB.setData(DB.KEYS.USERS, users);
        },
        count() { return this.getAll().length; }
    },

    // Courses CRUD
    courses: {
        getAll() { return DB.getData(DB.KEYS.COURSES) || []; },
        getById(id) { return this.getAll().find(c => c.id === id); },
        getByCategory(cat) { return this.getAll().filter(c => c.category === cat); },
        create(course) {
            const courses = this.getAll();
            course.id = Date.now();
            course.enrollments = 0;
            courses.push(course);
            DB.setData(DB.KEYS.COURSES, courses);
            return course;
        },
        update(id, updates) {
            const courses = this.getAll();
            const idx = courses.findIndex(c => c.id === id);
            if (idx !== -1) { courses[idx] = { ...courses[idx], ...updates }; DB.setData(DB.KEYS.COURSES, courses); }
            return courses[idx];
        },
        delete(id) {
            const courses = this.getAll().filter(c => c.id !== id);
            DB.setData(DB.KEYS.COURSES, courses);
        },
        count() { return this.getAll().length; }
    },

    // Lessons
    lessons: {
        getAll() { return DB.getData(DB.KEYS.LESSONS) || {}; },
        getByCourse(courseName) {
            const all = this.getAll();
            return all[courseName] || [];
        },
        getLesson(courseName, lessonId) {
            const lessons = this.getByCourse(courseName);
            return lessons.find(l => l.id === lessonId);
        }
    },

    // Donations CRUD
    donations: {
        getAll() { return DB.getData(DB.KEYS.DONATIONS) || []; },
        create(donation) {
            const donations = this.getAll();
            donation.id = Date.now();
            donation.date = new Date().toISOString();
            donation.kits = Math.floor(donation.amount / 25);
            donations.unshift(donation);
            DB.setData(DB.KEYS.DONATIONS, donations);
            // Update stats
            const stats = DB.stats.get();
            stats.totalDonations += donation.amount;
            stats.totalKits += donation.kits;
            DB.stats.update(stats);
            return donation;
        },
        getTotal() { return this.getAll().reduce((sum, d) => sum + d.amount, 0); },
        count() { return this.getAll().length; }
    },

    // Admins
    admins: {
        getAll() { return DB.getData(DB.KEYS.ADMINS) || []; },
        verify(email, password) {
            return this.getAll().find(a => a.email === email && a.password === password);
        },
        create(admin) {
            const admins = this.getAll();
            admin.id = Date.now();
            admin.createdAt = new Date().toISOString();
            admins.push(admin);
            DB.setData(DB.KEYS.ADMINS, admins);
            return admin;
        }
    },

    // Stats
    stats: {
        get() { return DB.getData(DB.KEYS.STATS) || {}; },
        update(stats) { DB.setData(DB.KEYS.STATS, stats); }
    }
};

// Initialize on load
DB.init();
