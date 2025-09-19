let searchBtn = document.querySelector(".search");
let usernameinp = document.querySelector(".usernameinp");
let card = document.querySelector(".card");


function getProfileData(username){
    return fetch(`https://api.github.com/users/${username}`).then((raw)=> {
        if(!raw.ok) throw new Error ("Usernot found");
        return raw.json();
    });
}

function getRepos(username){
    return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then (raw =>{
        if(!raw.ok) throw new Error ("Failed to fetch Repos...");
        return raw.json();
    })
}


function decorateProfileData(details) {
console.log(details);


    let data = `<!-- Avatar -->
        <img
          src="${details.avatar_url}"
          alt="User Avatar"
          class="w-28 h-28 rounded-full border-4 border-blue-500 shadow-lg mb-4"
        />
        
        <!-- Name + Username -->
        <h2 class="text-xl font-bold">${details.name ?details.name :"No data"}</h2>
        <p class="text-gray-400">${details.login ? details.login:"Unavailable"}</p>
        <p class="mt-2 text-gray-300">
          ${details.bio ? details.bio :"No Bio"}
        </p>

        <!-- Extra Info -->
        <p class="mt-2 text-gray-400 text-sm">
          📍 ${details.location ? details.location :"Not Available"} 🌐 <a href="${details.blog_url ? details.blog :"Not Available" }" class="text-blue-400 hover:underline">${details.blog ? details.blog :"Not Available" }</a>
        </p>

        <!-- Stats -->
        <div class="grid grid-cols-3 gap-4 mt-6">
          <div>
            <p class="font-bold text-lg">${details.public_repos}</p>
            <p class="text-gray-400 text-sm">Repos</p>
          </div>
          <div>
            <p class="font-bold text-lg">${details.followers}</p>
            <p class="text-gray-400 text-sm">Followers</p>
          </div>
          <div>
            <p class="font-bold text-lg">${details.following}</p>
            <p class="text-gray-400 text-sm">Following</p>
          </div>
        </div>

        <!-- Profile Link -->
        <a
          href="${details.html_url}"
          target="_blank"
          class="mt-6 inline-block px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-medium"
        >
          View Profile
        </a>`;

    card.innerHTML = data;
}



searchBtn.addEventListener("click", function (){
    let username = usernameinp.value.trim();
    if(username.length>0){
        getProfileData(username).then(data =>{
            decorateProfileData(data);
        })
    }
    else alert("Enter valid name");
})