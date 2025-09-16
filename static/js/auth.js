const firebaseConfig = {
  apiKey: "AIzaSyAkIp1wIdz7LTa5rZ2YJfoKcxTtUEflyhI",
  authDomain: "samudra-suraksha-477cf.firebaseapp.com",
  projectId: "samudra-suraksha-477cf",
  storageBucket: "samudra-suraksha-477cf.firebasestorage.app",
  messagingSenderId: "538135967467",
  appId: "1:538135967467:web:938ca314bf21e10acd70ae"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// SIGN UP FUNCTION
function signUp() {
  const name = document.getElementById("name").value;
  const mobilenumber = document.getElementById("mobilenumber").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const address = document.getElementById("address").value;

  if (!email || !password || !name || !mobilenumber || !address) {
    alert("Please fill out all fields.");
    return;
  }

  auth.createUserWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      user.sendEmailVerification()
        .then(() => {
          console.log("Verification email sent to", email);
        })
        .catch(error => {
          console.error("Email verification error:", error.message);
        });

      // Set default role as "citizen"
      return db.collection("users").doc(user.uid).set({
        uid: user.uid,
        name: name,
        mobilenumber: mobilenumber,
        email: email,
        role: "citizen",
        address: address,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
    })
    .then(() => {
      alert("Signup successful! Please check your email to verify before logging in.");
      window.location.href = "/login";  // Use Flask route
    })
    .catch((error) => {
      console.error("Signup error:", error.message);
      alert(error.message);
    });
}

function signIn() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please fill out all fields.");
    return;
  }

  auth.signInWithEmailAndPassword(email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      if (!user.emailVerified) {
        alert("Please verify your email before logging in.");
        auth.signOut();
        return;
      }

      return db.collection("users").doc(user.uid).get();
    })
    .then((doc) => {
      if (doc && doc.exists) {
        const role = doc.data().role;

        fetch("/set-role/" + role)
          .then(response => response.json())
          .then(data => {
            if (data.status === "success") {
              if (role === "citizen") {
                window.location.href = "/citizen/dashboard";
              } else if (role === "admin") {
                window.location.href = "/admin/dashboard";
              } else if (role === "analyst") {
                window.location.href = "/analyst/dashboard";
              } else {
                alert("Unknown role. Contact admin.");
              }
            } else {
              alert("Failed to set role.");
            }
          })
          .catch(error => {
            console.error("Error setting role:", error);
            alert("Something went wrong.");
          });

      } else {
        alert("User data not found.");
      }
    })
    .catch((error) => {
      console.error("Signin error:", error.message);
      alert(error.message);
    });
}



// SIGN IN FUNCTION
// function signIn() {
//   const email = document.getElementById("email").value;
//   const password = document.getElementById("password").value;

//   if (!email || !password) {
//     alert("Please fill out all fields.");
//     return;
//   }

//   auth.signInWithEmailAndPassword(email, password)
//     .then((userCredential) => {
//       const user = userCredential.user;

//       if (!user.emailVerified) {
//         alert("Please verify your email before logging in.");
//         auth.signOut();
//         return;
//       }

//       return db.collection("users").doc(user.uid).get();
//     })
//     .then((doc) => {
//       if (doc && doc.exists) {
//         const role = doc.data().role;

//         fetch("/set-role/" + role)
//           .then(response => response.json())
//           .then(data => {
//             if (data.status === "success") {
//               if (role === "citizen") {
//                 window.location.href = "/citizen/dashboard";
//               } else if (role === "admin") {
//                 window.location.href = "/admin/dashboard";
//               } else {
//                 alert("Unknown role. Contact admin.");
//               }
//             } else {
//               alert("Failed to set role.");
//             }
//           })
//           .catch(error => {
//             console.error("Error setting role:", error);
//             alert("Something went wrong.");
//           });

//       } else {
//         alert("User data not found.");
//       }
//     })
//     .catch((error) => {
//       console.error("Signin error:", error.message);
//       alert(error.message);
//     });
// }

// LOGOUT FUNCTION
function logout() {
  auth.signOut()
    .then(() => {
      console.log("User signed out.");
      window.location.href = "/login";
    })
    .catch((error) => {
      console.error("Logout error:", error.message);
      alert("Logout failed.");
    });
}
