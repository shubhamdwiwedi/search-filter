

let users = [
    {
        name: "John Doe",
        img: "https://i.pinimg.com/736x/a3/a2/86/a3a286712476118176013d1dc7ed1d00.jpg",
        bio: "Creative frontend developer passionate about building modern, responsive and interactive web applications using JavaScript and React."
    },
    {
        name: "Emma Watson",
        img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
        bio: "UI designer focused on minimal interfaces, user experience, accessibility and creating beautiful digital products for everyone."
    },
    {
        name: "Alex Johnson",
        img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
        bio: "Backend engineer specializing in Node.js, Express, MongoDB and scalable REST APIs for production-ready applications."
    },
    {
        name: "Sophia Brown",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500",
    bio: "Full stack developer who enjoys solving real-world problems with clean code, teamwork and continuous learning every single day."
},
{
    name: "Michael Lee",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
    bio: "Software engineer interested in cloud computing, DevOps, automation, system design and building highly reliable distributed systems."
}
];

// my code


// function showUser(arr){
    //     arr.forEach(user => {
        //  const card = document.createElement("div");
        // card.classList.add("card");
        
        // const img = document.createElement("img");
        // img.src = user.img;
        // img.alt = "Profile Image";
        
        // const content = document.createElement("div");
        // content.classList.add("content");
        
// const heading = document.createElement("h2");
// heading.textContent = user.name;

// const para = document.createElement("p");
// para.textContent = user.bio;

// // Append elements
// content.appendChild(heading);
// content.appendChild(para);

// card.appendChild(img);
// card.appendChild(content);

// // Append card to the body or to the container
//  document.querySelector(".cards").appendChild(card);
//     });
// }

// showUser(users)

// let inp = document.querySelector("input");

// inp.addEventListener("input",()=>{
    
//     let newUser = users.filter((user)=>{
//         return user.name.startsWith(inp.value);
//     })
//     document.querySelector(".cards").innerHTML = "";
//     showUser(newUser);
    
// })
// gpt ka code
const cardsContainer = document.querySelector(".cards");
const inp = document.querySelector("input");

function createUserCard(user) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${user.img}" alt="${user.name}">
    <div class="content">
      <h2>${user.name}</h2>
      <p>${user.bio}</p>
    </div>
  `;

  return card;
}

function showUser(arr) {
  cardsContainer.innerHTML = "";

  arr.forEach((user) => {
    const card = createUserCard(user);
    cardsContainer.appendChild(card);
  });
}

inp.addEventListener("input", () => {
  const searchValue = inp.value.toLowerCase();

  const filteredUsers = users.filter((user) => {
    return user.name.toLowerCase().startsWith(searchValue);
  });

  showUser(filteredUsers);
});

showUser(users);