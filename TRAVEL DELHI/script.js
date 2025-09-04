
      
        const itinerary = {
            day1: {
                title: "Old Delhi Charm & Historical Grandeur",
                theme: "Historical & Cultural",
                attractions: [
                    {
                        name: "Red Fort",
                        time: "9:00 AM - 11:00 AM",
                        description: "UNESCO World Heritage site and symbol of India's rich history. Explore magnificent Mughal architecture.",
                        type: "Historical Monument",
                        tips: "Visit early to avoid crowds. Don't miss the evening light and sound show.",
                        image: "https://thafd.bing.com/th/id/OIP.cmLjVHbmU70nx6XezCL7bwHaER?w=329&h=189&c=7&r=0&o=7&dpr=1.8&pid=1.7&rm=3"
                    },
                    {
                        name: "Jama Masjid",
                        time: "11:30 AM - 12:30 PM",
                        description: "One of the largest mosques in India. Climb the minaret for panoramic views of Old Delhi.",
                        type: "Religious Site",
                        tips: "Dress modestly. Remove shoes before entering. Photography may require permission.",
                        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                    },
                    {
                        name: "Chandni Chowk",
                        time: "1:00 PM - 3:00 PM",
                        description: "Bustling market lanes with spices, textiles, and authentic street food experiences.",
                        type: "Market & Shopping",
                        tips: "Try the famous parathas at Paranthe Wali Gali. Keep belongings secure in crowded areas.",
                        image: "https://thafd.bing.com/th/id/OIP.2ArS1wEPaK2NS0bEcTBh0AHaEK?w=301&h=180&c=7&r=0&o=7&dpr=1.8&pid=1.7&rm=3"
                    },
                    {
                        name: "Agrasen ki Baoli",
                        time: "4:00 PM - 5:00 PM",
                        description: "Ancient stepwell offering a serene escape and architectural marvel.",
                        type: "Historical Monument",
                        tips: "Great for photography. Peaceful spot away from city chaos.",
                        image: "https://thafd.bing.com/th/id/OIP.5RCAJmEnHGswwqIGqnjUNgHaE1?w=306&h=199&c=7&r=0&o=7&dpr=1.8&pid=1.7&rm=3"
                    },
                    {
                        name: "Gurudwara Bangla Sahib",
                        time: "6:00 PM - 7:30 PM",
                        description: "Prominent Sikh temple with peaceful ambiance and community kitchen (langar).",
                        type: "Religious Site",
                        tips: "Cover your head and remove shoes. Experience the free community meal.",
                        image: "OIP.webp"
                    }
                ]
            },
            day2: {
                title: "New Delhi's Monuments & Modernity",
                theme: "Imperial & Modern",
                attractions: [
                    {
                        name: "India Gate",
                        time: "8:00 AM - 9:30 AM",
                        description: "War memorial dedicated to Indian soldiers. Perfect for morning walks and photography.",
                        type: "Monument",
                        tips: "Best visited early morning or evening. Great spot for picnics and ice cream.",
                        image: "downloadindia.webp"
                    },
                    {
                        name: "Rashtrapati Bhavan",
                        time: "10:00 AM - 10:30 AM",
                        description: "Official residence of the President of India with grand colonial architecture.",
                        type: "Government Building",
                        tips: "Drive-by viewing only. Best photographed from Rajpath.",
                        image: "OIP rashtrapati.webp"
                    },
                    {
                        name: "Humayun's Tomb",
                        time: "11:00 AM - 1:00 PM",
                        description: "UNESCO World Heritage site and precursor to the Taj Mahal with Persian-inspired architecture.",
                        type: "Historical Monument",
                        tips: "Excellent for photography. Explore the surrounding gardens and other tombs.",
                        image: "download tomb.webp"
                    },
                    {
                        name: "Qutub Minar",
                        time: "2:30 PM - 4:30 PM",
                        description: "Tallest brick minaret in the world with surrounding historical monuments.",
                        type: "Historical Monument",
                        tips: "Climb restrictions may apply. Explore the Iron Pillar and other ruins in the complex.",
                        image: "minar.webp"
                    },
                    {
                        name: "Lotus Temple",
                        time: "5:30 PM - 6:30 PM",
                        description: "Unique lotus-shaped Baháʼí House of Worship open to all faiths.",
                        type: "Religious Site",
                        tips: "Maintain silence inside. Beautiful at sunset. No photography inside the prayer hall.",
                        image: "lotous.webp"
                    },
                    {
                        name: "Dilli Haat",
                        time: "7:00 PM - 9:00 PM",
                        description: "Open-air market with handicrafts, cultural performances, and regional cuisines.",
                        type: "Market & Cultural",
                        tips: "Try food from different Indian states. Great for souvenir shopping.",
                        image: "hatt.webp"
                    }
                ]
            },
            day3: {
                title: "Spiritual Wonders & Green Spaces",
                theme: "Spiritual & Relaxation",
                attractions: [
                    {
                        name: "Swaminarayan Akshardham",
                        time: "9:00 AM - 1:00 PM",
                        description: "Vast temple complex showcasing Indian art, culture, and values with intricate carvings.",
                        type: "Temple Complex",
                        tips: "No cameras or phones allowed inside. Plan for half a day. Book tickets online.",
                        image: "Swaminarayan Akshardham.webp"
                    },
                    {
                        name: "Lodhi Garden",
                        time: "2:30 PM - 4:00 PM",
                        description: "Historical garden with tombs of Sayyid and Lodi rulers. Perfect for relaxation.",
                        type: "Garden & Historical",
                        tips: "Great for jogging and picnics. Beautiful during winter months.",
                        image: "Lodhi Garden.webp"
                    },
                    {
                        name: "Jantar Mantar",
                        time: "4:30 PM - 5:30 PM",
                        description: "18th-century astronomical observatory with various instruments for measuring time and celestial movements.",
                        type: "Historical & Scientific",
                        tips: "Interesting for astronomy enthusiasts. Guided tours available.",
                        image: "Jantar Mantar.webp"
                    }
                ]
            }
        };

        const foodRecommendations = [
            { name: "Chole Bhature", description: "Spicy chickpeas with fried bread", location: "Nand Di Hatti", image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" },
            { name: "Parathas", description: "Stuffed flatbreads", location: "Paranthe Wali Gali", image: "Parathas.webp" 

            },
            { name: "Golgappe", description: "Crispy shells with tangy water", location: "Chandni Chowk", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" },
            { name: "Aloo Tikki", description: "Spiced potato patties", location: "Bishan Swaroop", image: "https://images.unsplash.com/photo-1559054663-e8d23213f55c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80" },
            { name: "Butter Chicken", description: "Creamy tomato-based curry", location: "Various restaurants", image: "Butter Chicken.webp" },
            { name: "Momos", description: "Steamed dumplings", location: "Street vendors", image: "momos.webp" }
        ];

        const transportationTips = [
            { mode: "Delhi Metro", description: "Most efficient and air-conditioned", cost: "₹10-60", tips: "Buy a smart card for convenience", icon: "fas fa-subway" },
            { mode: "Auto-rickshaw", description: "Good for short distances", cost: "₹30-100", tips: "Negotiate fare or use meter", icon: "fas fa-rickshaw" },
            { mode: "Uber/Ola", description: "Convenient for longer distances", cost: "₹50-300", tips: "Fixed fares, safer option", icon: "fas fa-taxi" },
            { mode: "Bus (DTC)", description: "Extensive network, budget-friendly", cost: "₹5-25", tips: "Can be crowded, not ideal for tourists", icon: "fas fa-bus" }
        ];

        // Function to create attraction card HTML
        function createAttractionCard(attraction) {
            return `
                <div class="card">
                    <div class="card-image">
                        <img src="${attraction.image}" alt="${attraction.name}">
                    </div>
                    <div class="card-header">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                            <div>
                                <h3 class="card-title">
                                    <i class="fas fa-map-marker-alt mr-2" style="color: var(--orange-500);"></i>
                                    ${attraction.name}
                                </h3>
                                <div class="card-description">
                                    <i class="far fa-clock mr-2"></i>
                                    ${attraction.time}
                                </div>
                            </div>
                            <div class="badge">${attraction.type}</div>
                        </div>
                    </div>
                    <div class="card-content">
                        <p>${attraction.description}</p>
                        <div class="tip-box">
                            <div style="display: flex; align-items: flex-start;">
                                <i class="fas fa-info-circle mr-2" style="color: var(--blue-500); margin-top: 0.125rem;"></i>
                                <div>
                                    <h4>Travel Tips</h4>
                                    <p>${attraction.tips}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // Function to create food card HTML
        function createFoodCard(food) {
            return `
                <div class="card">
                    <div class="card-image">
                        <img src="${food.image}" alt="${food.name}">
                    </div>
                    <div class="card-content">
                        <h4 class="font-bold text-lg mb-2">${food.name}</h4>
                        <p class="mb-2">${food.description}</p>
                        <div class="badge">
                            <i class="fas fa-map-marker-alt mr-1"></i>
                            ${food.location}
                        </div>
                    </div>
                </div>
            `;
        }

        // Function to create transportation card HTML
        function createTransportationCard(transport) {
            return `
                <div class="card">
                    <div class="card-content">
                        <div style="display: flex; align-items: center; margin-bottom: 1rem;">
                            <i class="${transport.icon} text-2xl mr-3" style="color: var(--orange-500);"></i>
                            <div style="flex: 1;">
                                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                                    <h4 class="font-bold text-lg">${transport.mode}</h4>
                                    <div class="badge">${transport.cost}</div>
                                </div>
                                <p class="mt-1">${transport.description}</p>
                            </div>
                        </div>
                        <div style="background-color: var(--green-50); padding: 0.75rem; border-radius: var(--radius);">
                            <div style="display: flex; align-items: flex-start;">
                                <i class="fas fa-star mr-2" style="color: var(--green-500); margin-top: 0.125rem;"></i>
                                <p style="color: var(--green-700); font-size: 0.875rem;">${transport.tips}</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        // Function to render content for a specific day
        function renderDayContent(day) {
            const contentElement = document.getElementById(`${day}-content`);
            const gridElement = contentElement.querySelector('.grid');
            
            // Clear existing content
            gridElement.innerHTML = '';
            
            // Add attractions for the day
            itinerary[day].attractions.forEach(attraction => {
                gridElement.innerHTML += createAttractionCard(attraction);
            });
            
            // Animate cards after a short delay
            setTimeout(() => {
                const cards = gridElement.querySelectorAll('.card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 150);
                });
            }, 100);
        }

        // Function to render extras content
        function renderExtrasContent() {
            const foodGrid = document.querySelector('#extras-content .grid:first-child');
            const transportGrid = document.querySelector('#extras-content .grid:nth-child(2)');
            
            // Clear existing content
            foodGrid.innerHTML = '';
            transportGrid.innerHTML = '';
            
            // Add food recommendations
            foodRecommendations.forEach(food => {
                foodGrid.innerHTML += createFoodCard(food);
            });
            
            // Add transportation tips
            transportationTips.forEach(transport => {
                transportGrid.innerHTML += createTransportationCard(transport);
            });
            
            // Animate cards after a short delay
            setTimeout(() => {
                const foodCards = foodGrid.querySelectorAll('.card');
                foodCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 150);
                });
                
                const transportCards = transportGrid.querySelectorAll('.card');
                transportCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('animate');
                    }, index * 150);
                });
            }, 100);
        }

        // Function to handle tab switching
        function setupTabs() {
            const tabTriggers = document.querySelectorAll('.tab-trigger');
            const tabContents = document.querySelectorAll('.tab-content');
            
            tabTriggers.forEach(trigger => {
                trigger.addEventListener('click', () => {
                    const tabId = trigger.getAttribute('data-tab');
                    
                    // Update active tab
                    tabTriggers.forEach(t => t.classList.remove('active'));
                    trigger.classList.add('active');
                    
                    // Show active content
                    tabContents.forEach(content => content.classList.remove('active'));
                    document.getElementById(`${tabId}-content`).classList.add('active');
                    
                    // Render content if needed
                    if (tabId === 'extras') {
                        renderExtrasContent();
                    } else {
                        renderDayContent(tabId);
                    }
                });
            });
        }

        // Initialize the page
        function init() {
            // Render initial content for day 1
            renderDayContent('day1');
            
            // Setup tab functionality
            setupTabs();
            
            // Add event listener for the button
            document.querySelector('.btn-primary').addEventListener('click', () => {
                alert('Your Delhi adventure begins! Enjoy your trip!');
            });
            
            // Add scroll animations
            window.addEventListener('scroll', () => {
                const cards = document.querySelectorAll('.card:not(.animate)');
                cards.forEach(card => {
                    const cardTop = card.getBoundingClientRect().top;
                    const windowHeight = window.innerHeight;
                    if (cardTop < windowHeight - 100) {
                        card.classList.add('animate');
                    }
                });
            });
        }

        // Run initialization when DOM is loaded
        document.addEventListener('DOMContentLoaded', init);
    