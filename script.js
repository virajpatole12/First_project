// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Navigation functionality
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Show corresponding section
            const targetSection = link.getAttribute('data-section');
            document.getElementById(targetSection).classList.add('active');
            
            // Close mobile menu if open
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Sample data for ideas
    const ideas = [
        {
            person: "Person 1",
            overview: "Revolutionary AI-powered personal finance management app that automatically categorizes expenses and provides intelligent savings recommendations.",
            profilePic: "P1"
        },
        {
            person: "Person 2", 
            overview: "Sustainable packaging solution using biodegradable materials that reduces environmental impact while maintaining product quality and shelf life.",
            profilePic: "P2"
        },
        {
            person: "Person 3",
            overview: "Virtual reality platform for remote team collaboration that creates immersive meeting spaces and enhances productivity across global teams.",
            profilePic: "P3"
        },
        {
            person: "Person 4",
            overview: "Smart home automation system that learns user preferences and optimizes energy consumption while providing seamless control through mobile app.",
            profilePic: "P4"
        }
    ];

    // Sample data for blog posts
    const blogPosts = [
        {
            person: "Person 1",
            content: "Just launched my new AI startup! The journey from idea to execution has been incredible. Here's what I learned about building a team and securing funding...",
            profilePic: "P1"
        },
        {
            person: "Person 2",
            content: "Sustainability isn't just a trend - it's the future of business. My eco-friendly packaging company just hit 10,000 customers. The key was finding the right investors who shared our vision...",
            profilePic: "P2"
        },
        {
            person: "Person 3",
            content: "Remote work is here to stay, and our VR collaboration platform is proving it. We've helped 500+ companies transition to virtual workspaces. The feedback has been amazing!",
            profilePic: "P3"
        },
        {
            person: "Person 4",
            content: "Smart home technology is evolving faster than ever. Our automation system now supports 50+ devices and uses machine learning to predict user behavior. The possibilities are endless!",
            profilePic: "P4"
        },
        {
            person: "Person 1",
            content: "Funding round update: We've secured $2M in seed funding! This will help us scale our AI platform and reach more users. Thanks to everyone who believed in our vision from day one.",
            profilePic: "P1"
        },
        {
            person: "Person 2",
            content: "Today we signed our biggest client yet - a Fortune 500 company committed to reducing their carbon footprint. Our sustainable packaging solutions are making a real difference in the world.",
            profilePic: "P2"
        }
    ];

    // Populate ideas grid
    function populateIdeas() {
        const ideasGrid = document.getElementById('ideasGrid');
        ideasGrid.innerHTML = '';
        
        ideas.forEach(idea => {
            const ideaCard = document.createElement('div');
            ideaCard.className = 'idea-card';
            ideaCard.innerHTML = `
                <div class="idea-header">
                    <div class="profile-pic">${idea.profilePic}</div>
                    <div class="person-name">${idea.person}</div>
                </div>
                <div class="idea-overview">${idea.overview}</div>
                <button class="read-btn" onclick="readFullPlan('${idea.person}')">Read Full Execution Plan</button>
            `;
            ideasGrid.appendChild(ideaCard);
        });
    }

    // Populate blogs grid
    function populateBlogs() {
        const blogsGrid = document.getElementById('blogsGrid');
        blogsGrid.innerHTML = '';
        
        blogPosts.forEach(post => {
            const blogPost = document.createElement('div');
            blogPost.className = 'blog-post';
            blogPost.innerHTML = `
                <div class="blog-header">
                    <div class="blog-profile">
                        <div class="blog-pic">${post.profilePic}</div>
                        <div class="blog-name">${post.person}</div>
                    </div>
                    <button class="follow-btn" onclick="followUser('${post.person}')">Follow</button>
                </div>
                <div class="blog-content">${post.content}</div>
            `;
            blogsGrid.appendChild(blogPost);
        });
    }

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');

    function filterIdeas() {
        const searchTerm = searchInput.value.toLowerCase();
        const ideaCards = document.querySelectorAll('.idea-card');
        
        ideaCards.forEach(card => {
            const overview = card.querySelector('.idea-overview').textContent.toLowerCase();
            const personName = card.querySelector('.person-name').textContent.toLowerCase();
            
            if (overview.includes(searchTerm) || personName.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    searchInput.addEventListener('input', filterIdeas);
    searchBtn.addEventListener('click', filterIdeas);

    // Initialize content
    populateIdeas();
    populateBlogs();

    // Buy Now button functionality
    const buyNowBtn = document.querySelector('.buy-now-btn');
    buyNowBtn.addEventListener('click', () => {
        alert('Thank you for choosing INVESTORAX PRO! Redirecting to payment gateway...');
    });

    // CTA buttons functionality
    const joinBtn = document.querySelector('.cta-btn.primary');
    const exploreBtn = document.querySelector('.cta-btn.secondary');
    
    if (joinBtn) {
        joinBtn.addEventListener('click', () => {
            alert('Welcome to INVESTORAX! Redirecting to registration page...');
        });
    }
    
    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            // Switch to browse section
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            document.querySelector('[data-section="browse"]').classList.add('active');
            document.getElementById('browse').classList.add('active');
        });
    }
});

// Global functions for button actions
function readFullPlan(personName) {
    alert(`Opening full execution plan for ${personName}...\n\nThis would typically redirect to a detailed business plan with financial projections, market analysis, and implementation timeline.`);
}

function followUser(personName) {
    const btn = event.target;
    if (btn.textContent === 'Follow') {
        btn.textContent = 'Following';
        btn.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        alert(`You are now following ${personName}!`);
    } else {
        btn.textContent = 'Follow';
        btn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        alert(`Unfollowed ${personName}.`);
    }
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease-in';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add hover effects for cards
document.addEventListener('mouseover', (e) => {
    if (e.target.closest('.idea-card') || e.target.closest('.feature-card') || e.target.closest('.blog-post')) {
        e.target.closest('.idea-card, .feature-card, .blog-post').style.transform = 'translateY(-5px)';
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.closest('.idea-card') || e.target.closest('.feature-card') || e.target.closest('.blog-post')) {
        e.target.closest('.idea-card, .feature-card, .blog-post').style.transform = 'translateY(0)';
    }
}); 