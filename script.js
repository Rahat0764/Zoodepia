// প্রাণীদের ডাটাবেস
const animals = [
    {
        name: "রয়েল বেঙ্গল টাইগার",
        scientificName: "Panthera tigris tigris",
        phylum: "Chordata (কর্ডাটা)",
        class: "Mammalia (স্তন্যপায়ী)",
        order: "Carnivora (কার্নিভোরা)",
        family: "Felidae (ফেলিডি)",
        genus: "Panthera (প্যানথেরা)",
        imageUrl: "https://images.unsplash.com/photo-1550258859-d088c27e2a9d?auto=format&fit=crop&w=500&q=80"
    },
    {
        name: "মানুষ",
        scientificName: "Homo sapiens",
        phylum: "Chordata (কর্ডাটা)",
        class: "Mammalia (স্তন্যপায়ী)",
        order: "Primates (প্রাইমেট)",
        family: "Hominidae (হোমিনিডি)",
        genus: "Homo (হোমো)",
        imageUrl: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=500&q=80"
    },
    {
        name: "নীল তিমি",
        scientificName: "Balaenoptera musculus",
        phylum: "Chordata (কর্ডাটা)",
        class: "Mammalia (স্তন্যপায়ী)",
        order: "Artiodactyla (আর্টিওড্যাক্টিলা)",
        family: "Balaenopteridae",
        genus: "Balaenoptera",
        imageUrl: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&w=500&q=80"
    },
    {
        name: "মৌমাছি",
        scientificName: "Apis mellifera",
        phylum: "Arthropoda (আর্থ্রোপোডা)",
        class: "Insecta (ইনসেক্টা)",
        order: "Hymenoptera (হাইমেনোপ্টেরা)",
        family: "Apidae",
        genus: "Apis",
        imageUrl: "https://images.unsplash.com/photo-1588724172421-4d1fc357e62a?auto=format&fit=crop&w=500&q=80"
    }
];

const animalGrid = document.getElementById('animalGrid');
const searchInput = document.getElementById('searchInput');

// প্রাণীদের কার্ড তৈরি করার ফাংশন
function displayAnimals(animalArray) {
    animalGrid.innerHTML = ''; // আগের তথ্য মুছে ফেলা
    
    if(animalArray.length === 0) {
        animalGrid.innerHTML = '<p style="text-align:center; grid-column: 1/-1; font-size:1.2rem; color:red;">কোনো প্রাণী খুঁজে পাওয়া যায়নি!</p>';
        return;
    }

    animalArray.forEach(animal => {
        const card = document.createElement('div');
        card.classList.add('card');
        
        card.innerHTML = `
            <img src="${animal.imageUrl}" alt="${animal.name}" class="card-img">
            <div class="card-content">
                <h2 class="card-title">${animal.name}</h2>
                <p class="scientific-name">${animal.scientificName}</p>
                <div class="taxonomy">
                    <p><span>Phylum (পর্ব):</span> ${animal.phylum}</p>
                    <p><span>Class (শ্রেণি):</span> ${animal.class}</p>
                    <p><span>Order (বর্গ):</span> ${animal.order}</p>
                    <p><span>Family (গোত্র):</span> ${animal.family}</p>
                    <p><span>Genus (গণ):</span> ${animal.genus}</p>
                </div>
            </div>
        `;
        animalGrid.appendChild(card);
    });
}

// প্রথমবার পেজ লোড হলে সব প্রাণী দেখাবে
displayAnimals(animals);

// লাইভ সার্চ ফাংশন
searchInput.addEventListener('keyup', (e) => {
    const searchString = e.target.value.toLowerCase();
    
    const filteredAnimals = animals.filter(animal => {
        return animal.name.toLowerCase().includes(searchString) || 
               animal.scientificName.toLowerCase().includes(searchString) ||
               animal.phylum.toLowerCase().includes(searchString);
    });
    
    displayAnimals(filteredAnimals);
});
