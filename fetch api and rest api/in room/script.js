// const BASE_URL = "https://jsonplaceholder.typicode.com";
// fetch(BASE_URL + "/users")
//   .then(response => response.json())   // body ni JSON ga aylantirish
//   .then(data => console.log(data))     // tayyor obyekt
//   .catch(error => console.error("Xato:", error));

                                                                                    


// const student = {
//   name: "Alisher",
//   age: 18,
//   course: "Backend"
// }

// const usermatn = JSON.stringify(student);
// console.log(usermatn);

// const userobj = JSON.parse(usermatn);
// console.log(userobj);
 




























// POST METHOD

  const BASE_URL = "https://jsonplaceholder.typicode.com";
// async function getuser(it) {
//   const res = await fetch(`${BASE_URL}/posts/9999${it}`)
//   const da = await res.json();
//   console.log(da);
  
//   if (!res.ok) {
//     console.log("Post topilmadi!");
//   }
// }
// getuser();

// async function getUser(id) {
//   const response = await fetch(`${BASE_URL}/todos/${id}`);
//   const data = await response.json();
  
//   console.log("Title: ", data.title);
//   console.log("Completed: ", data.completed);
// }
// getUser(1);


// async function getPost(id) {
//   const respost = await fetch(`${BASE_URL}/posts/${id}`)
//   const dataPost = await respost.json();

//   console.log(dataPost);
//   if (!respost.ok) {
//     console.log("Post topilmadi");
//   }
// }
// getPost();

// async function getUser(id) {
//   const responsee = await fetch(`${BASE_URL}/posts/${id}`);
//   const dataa = await responsee.json();
  
//   console.log("Sarlavha: ", dataa.title);
// }
// getUser(3);



// const newPost = {
//   title: "JavaScript o'rganyapman",
//   body: "Bugun POST metodini o'rgandim",
//   userId: 1
// };
// async function createPost() {
//   try {
//     const response = await fetch(`${BASE_URL}/posts`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(newPost)
//     })
//     const data = await response.json();
//     console.log(response.status);

//     if (response.ok) {
//       console.log("Post yaratildi!");
//       console.log(data);
      
//     }else{
//       throw new Error("Xatolik yuz berdi!");
      
//     }
//   } catch (error) {
//     console.log("Xatolik: ", error);
    
//   }
// }
// createPost();







// async function createPost() {
//   try {
//     const response = await fetch(`${BASE_URL}/posts`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json" 
//       },
//       body: JSON.stringify(newPost)
//     })
//     const data = await response.json();
//     if (response.ok) {
//       console.log("Post muvafaqiyatli yaratildi!");
//       console.log(data);
//     }else{
//       throw new Error("Post yaratilmadi!");
//     }
    
//   } catch (error) {
//     console.log("hatolik: ", error);
    
//   }
// }

// createPost();

// POST METHOD


// PUT METODI
// const oldinform = {
//     id: 1,
//     title: "Eski sarlavha",
//     body: "Eski matn",
//     userId: 1
// }
// const newinform = {
//   id: 1,
//   title: "Yangi sarlavha",
//   body: "Yangi matn",
//   userId: 1
// }

// async function updatePost() {
//   try {
//     const response = await fetch(`${BASE_URL}/posts/1`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(newinform)
//     })
//     const data = await response.json();

//     if (response.ok) {
//       console.log("Post yangilandi!");
//       console.log(data);
//     }else{
//       throw new Error("Malumot yangilanmadi!");
//     }
//   } catch (error) {
//     console.log("Xatolik: ", error);
//   }
// }
// updatePost();


// PATCH METOD

// const updatedData = {
//   title: "PATCH orqali yangilangan sarlavha"
// };

// async function updatePostTitle() {
//   try {
//     const response = await fetch(`${BASE_URL}/posts/1`, {
//       method: "PATCH",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(updatedData)
//     })
//     const data = await response.json();

//     if (response.ok) {
//       console.log("Post qisman yangilandi!");
//       console.log(data);
      
//     }else{
//       throw new Error("Post yangilanmadi!");
      
//     }
//   } catch (error) {
//     console.log("Xatolik: ", error);
    
//   }
// }

// updatePostTitle();


//DELETE POST

// async function deletedPost() {
//   try {
//     const response = await fetch(`${BASE_URL}/posts/1`, {
//       method: "DELETE"
//     })
//     if (response.ok) {
//       console.log("Post muvaffaqiyatli o'chirildi!");
//     }else{
//       throw new Error("Post o'chirilmadi!")
//     }
//   } catch (error) {
//     console.log("Xatolik: ", error);
//   }
// }
// deletedPost()

//
// async function getPosts() {

//   try {
//     const params = new URLSearchParams({
//     userId: 5,
//     _limit: 4,
//     _page: 1
//   });

//   const reponse = await fetch(`${BASE_URL}/posts?${params}`)
//   const data = await reponse.json();
//   if (reponse.ok) {
//     console.log("Muvaffaqiyatli bajarildi!");
//     console.log(data);
//   }else{
//     throw new Error("Ma'lumot olinmadi!");
//   } 
//   } catch (error) {
//     console.log("Xatolik: ", error);
//   }
// }
// getPosts();


// promise.all

// async function getAllData() {
//   try {
//     const [usersResponse, postsResponse, commentsResponse] = await Promise.all([
//       fetch(`${BASE_URL}/users`),
//       fetch(`${BASE_URL}/posts`),
//       fetch(`${BASE_URL}/comments`)
//     ])
//     const [users, posts, comments] = await Promise.all([
//       usersResponse.json(),
//       postsResponse.json(),
//       commentsResponse.json()
//     ])
//     if (usersResponse.ok && postsResponse.ok && commentsResponse.ok) {
//       console.log("Muvaffaqiyatli bajarildi!");
//       console.log("Users: ", users);
//       console.log("Posts: ", posts);
//       console.log("Comments: ", comments);
      
//     } else {
//       throw new Error("Xatolik yuz berdi!");
      
//     }
//   } catch (error) {
//     console.log("Xatolik", error);
//   }
// }
// getAllData();

// async function getAllData() {
//   const results = await Promise.allSettled([
//     Promise.resolve("Users topildi"),
//     Promise.reject("Posts topilmadi"),
//     Promise.resolve("Comments topildi")
//   ])
//   console.log(results);
  
//   results.forEach((result) => {
//     if (result.status === "fulfilled") {
//       console.log("value: ", );
//     }else{
//       console.log("reason: ", result);
//     }
//   })
// }
// getAllData();







// const Loading = document.querySelector("#loading");
// const Error = document.querySelector("#error");
// const Posts = document.querySelector("#posts");

// async function getPosts(id) {
//   try {
//     const params = new URLSearchParams({
//      _limit: 10 
//    });

//     Loading.textContent = "Loading...";
    
//     const response = await fetch(`${BASE_URL}/posts?${params}`);
//     if (response.ok) {
//       console.log("Muvafaqiyatli bajarildi!");
//     }else{
//       throw new Error("Xatolik Bor");
      
//     }
//     const data = await response.json();
//     console.log(data);    
//     data.forEach((post) => {
//       const div = document.createElement("div");
//       const h3 = document.createElement("h3");
//       const p = document.createElement("p");

//       const deleteBtn = document.createElement("button");

//       h3.textContent = post.title;
//       p.textContent = post.body;
//       deleteBtn.textContent = "Delete."
//       deleteBtn.addEventListener("click", function() {
//         div.remove();
//         fetch(`${BASE_URL}/posts/1`, { method: "DELETE"})
//       })
      
//       div.append(h3, p, deleteBtn);
//       Posts.append(div)
//     });
//   } catch (error) {
//     console.log("Xatolik: ", error);
//     Error.textContent = error.message;
//   }finally{
//     Loading.textContent = ""
//   }
// }

// getPosts();



















// async function getAllData() {
//   try {
//       const params = new URLSearchParams({
//       _limit: 10
//       });

//     const [usersResponse, postsResponse] = await Promise.all([
//       fetch(`${BASE_URL}/users?${params}`),
//       fetch(`${BASE_URL}/posts?${params}`),
//     ])
//     const [users, posts] = await Promise.all([
//       usersResponse.json(),
//       postsResponse.json(),
//     ])
//     if (usersResponse.ok && postsResponse.ok) {
//       console.log("Muvaffaqiyatli bajarildi!");
//       console.log("Users: ", users);
//       console.log("Posts: ", posts);
      
//     } else {
//       throw new Error("Xatolik yuz berdi!");
      
//     }
//   } catch (error) {
//     console.log("Xatolik", error);
//   }
// }
// getAllData();



//  const Loading = document.querySelector("#loading");
//  const Error = document.querySelector("#error");
//  const Posts = document.querySelector("#posts");

// async function getPost(id) {
//   try {
//     const params = new URLSearchParams({
//       _limit: 10
//     });
//     Loading.textContent = "Loading...";
//     const response = await fetch(`${BASE_URL}/posts?${params}`)
//     if (response.ok) {
//       console.log("Muvaffaqiyatli bajarildi!");
//     }else{
//       throw new Error("Xatolik yuz berdi!");
//     }
//     const data = await response.json();
//     console.log(data);
    
//     data.forEach((post) => {
//       const div = document.createElement("div");
//       const h1 = document.createElement("h1");
//       const p = document.createElement("p");
//       const button = document.createElement("button");

//       h1.textContent = post.title;
//       p.textContent = post.body;
//       button.textContent = "Delete";

//       button.addEventListener("click", function() {
//         div.remove();
//         fetch(`${BASE_URL}/posts/${post.id}`, {
//         method: "DELETE"
//         });
//       })
//       div.append(h1, p, button);
//       Posts.append(div);
//     })
//   } catch (error) {
//     console.log("Xatolik!", error);
//     Error.textContent = error.message
//   }finally{
//     Loading.textContent = ""
//   }
// }
// getPost();



// async function getPosts() {
  // const getpostsres = await fetch(`${BASE_URL}/posts/`);
  // const getpostsdata = await getpostsres.json();
  // console.log(getpostsdata);
// }
// getPosts();

// async function getPostById(id) {
//   const resopnse = await fetch(`${BASE_URL}/posts/${id}`);
//   const data = await resopnse.json();
//   console.log(data);
// }
// getPostById(11);

async function createPost() {
  try {
    const res = await fetch(`${BASE_URL}/posts/`, {
      method: "POST", 

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        title: "My first post",
        body: "Hello world",
        userId: 1
      })
    })
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log("Xatolik!", error);
    
  }
}
createPost();

async function updatepost(id) {
  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: "PATCH",
      headers: {
         "Content-Type": "application/json"
      },
      body: JSON.stringify({
      title: "Updated title",
      body: "Updated content",
      })
    })
    if (!response.ok) {
      throw new Error("xatolik!");
    }
    const dataup = await response.json();
    console.log(dataup);
  } catch (error) {
    console.log("Xatolik!", error);
  }
}
updatepost(1);