// ROADMAP DATA
const roadmaps = {
  frontend: {
    title: "🖥️ Frontend Developer Roadmap",
    steps: [
      {
        step: "Step 1 - HTML",
        desc: "Learn the structure of web pages.",
        links: [
          { name: "W3Schools HTML", url: "https://www.w3schools.com/html/" },
          { name: "GeeksforGeeks HTML", url: "https://www.geeksforgeeks.org/html-tutorial/" }
        ]
      },
      {
        step: "Step 2 - CSS",
        desc: "Learn how to style and design web pages.",
        links: [
          { name: "W3Schools CSS", url: "https://www.w3schools.com/css/" },
          { name: "GeeksforGeeks CSS", url: "https://www.geeksforgeeks.org/css-tutorial/" }
        ]
      },
      {
        step: "Step 3 - JavaScript",
        desc: "Learn how to make web pages interactive.",
        links: [
          { name: "W3Schools JS", url: "https://www.w3schools.com/js/" },
          { name: "GeeksforGeeks JS", url: "https://www.geeksforgeeks.org/javascript/" }
        ]
      },
      {
        step: "Step 4 - React",
        desc: "Learn the most popular frontend framework.",
        links: [
          { name: "React Official", url: "https://react.dev/" },
          { name: "W3Schools React", url: "https://www.w3schools.com/react/" }
        ]
      }
    ]
  },

  backend: {
    title: "⚙️ Backend Developer Roadmap",
    steps: [
      {
        step: "Step 1 - JavaScript",
        desc: "Strong JS foundation is must for backend.",
        links: [
          { name: "W3Schools JS", url: "https://www.w3schools.com/js/" },
          { name: "GeeksforGeeks JS", url: "https://www.geeksforgeeks.org/javascript/" }
        ]
      },
      {
        step: "Step 2 - Node.js",
        desc: "Learn to run JavaScript on the server.",
        links: [
          { name: "Node.js Official", url: "https://nodejs.org/en/learn" },
          { name: "W3Schools Node.js", url: "https://www.w3schools.com/nodejs/" }
        ]
      },
      {
        step: "Step 3 - Express.js",
        desc: "Learn to build APIs and web servers.",
        links: [
          { name: "Express Official", url: "https://expressjs.com/" },
          { name: "GeeksforGeeks Express", url: "https://www.geeksforgeeks.org/express-js/" }
        ]
      },
      {
        step: "Step 4 - MongoDB",
        desc: "Learn to store and manage data.",
        links: [
          { name: "MongoDB Official", url: "https://www.mongodb.com/docs/" },
          { name: "W3Schools MongoDB", url: "https://www.w3schools.com/mongodb/" }
        ]
      }
    ]
  },

  fullstack: {
    title: "🌐 Full Stack Developer Roadmap",
    steps: [
      {
        step: "Step 1 - HTML & CSS",
        desc: "Master the basics of web pages.",
        links: [
          { name: "W3Schools HTML", url: "https://www.w3schools.com/html/" },
          { name: "W3Schools CSS", url: "https://www.w3schools.com/css/" }
        ]
      },
      {
        step: "Step 2 - JavaScript",
        desc: "Learn programming for both frontend and backend.",
        links: [
          { name: "W3Schools JS", url: "https://www.w3schools.com/js/" },
          { name: "GeeksforGeeks JS", url: "https://www.geeksforgeeks.org/javascript/" }
        ]
      },
      {
        step: "Step 3 - React",
        desc: "Build dynamic frontend interfaces.",
        links: [
          { name: "React Official", url: "https://react.dev/" },
          { name: "GeeksforGeeks React", url: "https://www.geeksforgeeks.org/reactjs/" }
        ]
      },
      {
        step: "Step 4 - Node.js + Express",
        desc: "Build backend APIs and servers.",
        links: [
          { name: "Node.js Official", url: "https://nodejs.org/en/learn" },
          { name: "Express Official", url: "https://expressjs.com/" }
        ]
      },
      {
        step: "Step 5 - MongoDB",
        desc: "Store and manage your application data.",
        links: [
          { name: "MongoDB Official", url: "https://www.mongodb.com/docs/" },
          { name: "W3Schools MongoDB", url: "https://www.w3schools.com/mongodb/" }
        ]
      }
    ]
  },

  datascience: {
    title: "📊 Data Scientist Roadmap",
    steps: [
      {
        step: "Step 1 - Python",
        desc: "Learn the most popular language for data science.",
        links: [
          { name: "W3Schools Python", url: "https://www.w3schools.com/python/" },
          { name: "GeeksforGeeks Python", url: "https://www.geeksforgeeks.org/python-programming-language/" }
        ]
      },
      {
        step: "Step 2 - Statistics",
        desc: "Learn probability and statistics.",
        links: [
          { name: "Khan Academy Stats", url: "https://www.khanacademy.org/math/statistics-probability" },
          { name: "GeeksforGeeks Stats", url: "https://www.geeksforgeeks.org/statistics-for-machine-learning/" }
        ]
      },
      {
        step: "Step 3 - Pandas & NumPy",
        desc: "Learn data manipulation libraries.",
        links: [
          { name: "Pandas Docs", url: "https://pandas.pydata.org/docs/" },
          { name: "NumPy Docs", url: "https://numpy.org/doc/" }
        ]
      },
      {
        step: "Step 4 - Machine Learning",
        desc: "Learn to build ML models.",
        links: [
          { name: "Scikit-learn Docs", url: "https://scikit-learn.org/stable/" },
          { name: "GeeksforGeeks ML", url: "https://www.geeksforgeeks.org/machine-learning/" }
        ]
      }
    ]
  },

  devops: {
    title: "🛠️ DevOps Engineer Roadmap",
    steps: [
      {
        step: "Step 1 - Linux",
        desc: "Learn command line and Linux fundamentals.",
        links: [
          { name: "GeeksforGeeks Linux", url: "https://www.geeksforgeeks.org/linux-tutorial/" },
          { name: "Ryan's Linux Tutorial", url: "https://ryanstutorials.net/linuxtutorial/" }
        ]
      },
      {
        step: "Step 2 - Git & GitHub",
        desc: "Learn version control.",
        links: [
          { name: "Git Official", url: "https://git-scm.com/doc" },
          { name: "W3Schools Git", url: "https://www.w3schools.com/git/" }
        ]
      },
      {
        step: "Step 3 - Docker",
        desc: "Learn containerization.",
        links: [
          { name: "Docker Official", url: "https://docs.docker.com/" },
          { name: "GeeksforGeeks Docker", url: "https://www.geeksforgeeks.org/docker-tutorial/" }
        ]
      },
      {
        step: "Step 4 - AWS",
        desc: "Learn cloud computing.",
        links: [
          { name: "AWS Official", url: "https://docs.aws.amazon.com/" },
          { name: "GeeksforGeeks AWS", url: "https://www.geeksforgeeks.org/aws-tutorial/" }
        ]
      }
    ]
  },

  android: {
    title: "📱 Android Developer Roadmap",
    steps: [
      {
        step: "Step 1 - Java or Kotlin",
        desc: "Learn Android programming language.",
        links: [
          { name: "W3Schools Java", url: "https://www.w3schools.com/java/" },
          { name: "Kotlin Official", url: "https://kotlinlang.org/docs/home.html" }
        ]
      },
      {
        step: "Step 2 - Android Studio",
        desc: "Set up Android development environment.",
        links: [
          { name: "Android Studio", url: "https://developer.android.com/studio" },
          { name: "GeeksforGeeks Android", url: "https://www.geeksforgeeks.org/android-tutorial/" }
        ]
      },
      {
        step: "Step 3 - UI Design",
        desc: "Learn XML layouts and Material Design.",
        links: [
          { name: "Material Design", url: "https://material.io/design" },
          { name: "Android UI Guide", url: "https://developer.android.com/guide/topics/ui" }
        ]
      },
      {
        step: "Step 4 - Firebase",
        desc: "Add backend features to your app.",
        links: [
          { name: "Firebase Official", url: "https://firebase.google.com/docs" },
          { name: "GeeksforGeeks Firebase", url: "https://www.geeksforgeeks.org/firebase-realtime-database/" }
        ]
      }
    ]
  }
};

// CURRENT USER
let currentUser = null;

// OPEN ROADMAP
function openRoadmap(role, roleId) {
  const modal = document.getElementById('roadmapModal');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  const data = roadmaps[role];
  title.textContent = data.title;
  body.innerHTML = data.steps.map(function(step, index) {
    return `
      <div class="roadmap-step">
        <h4>${step.step}</h4>
        <p>${step.desc}</p>
        ${step.links.map(function(link) {
          return `<a href="${link.url}" target="_blank">🔗 ${link.name}</a>`;
        }).join('')}
      </div>
    `;
  }).join('');
  modal.classList.add('active');
}

// CLOSE ROADMAP
function closeRoadmap() {
  document.getElementById('roadmapModal').classList.remove('active');
}

// SHOW LOGIN
function showLogin() {
  document.getElementById('loginModal').classList.add('active');
}

// CLOSE LOGIN
function closeLogin() {
  document.getElementById('loginModal').classList.remove('active');
}

// SHOW REGISTER
function showRegister() {
  document.getElementById('registerModal').classList.add('active');
}

// CLOSE REGISTER
function closeRegister() {
  document.getElementById('registerModal').classList.remove('active');
}

// REGISTER USER
function registerUser() {
  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;
  const msg = document.getElementById('registerMsg');
  if(!name || !email || !password) {
    msg.style.color = 'red';
    msg.textContent = 'Please fill all fields!';
    return;
  }
  fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  })
  .then(function(res) { return res.json(); })
  .then(function(data) {
    msg.style.color = 'green';
    msg.textContent = data.message;
    if(data.message.includes('✅')) {
      setTimeout(function() { closeRegister(); }, 1500);
    }
  })
  .catch(function() {
    msg.style.color = 'red';
    msg.textContent = 'Something went wrong!';
  });
}

// LOGIN USER
function loginUser() {
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const msg = document.getElementById('loginMsg');
  if(!email || !password) {
    msg.style.color = 'red';
    msg.textContent = 'Please fill all fields!';
    return;
  }
  fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  .then(function(res) { return res.json(); })
  .then(function(data) {
    if(data.user) {
      currentUser = data.user;
      msg.style.color = 'green';
      msg.textContent = 'Welcome ' + data.user.name + '!';
      setTimeout(function() { closeLogin(); }, 1500);
    } else {
      msg.style.color = 'red';
      msg.textContent = data.message;
    }
  })
  .catch(function() {
    msg.style.color = 'red';
    msg.textContent = 'Something went wrong!';
  });
}

// CLOSE MODAL WHEN CLICKING OUTSIDE
window.onclick = function(e) {
  const modals = ['roadmapModal', 'loginModal', 'registerModal'];
  modals.forEach(function(id) {
    const modal = document.getElementById(id);
    if(e.target === modal) {
      modal.classList.remove('active');
    }
  });
}