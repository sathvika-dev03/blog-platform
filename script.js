let posts = [];

function createPost() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  const post = {
    id: Date.now(),
    title,
    content,
    comments: []
  };

  posts.push(post);
  renderPosts();
}

function renderPosts() {
  const container = document.getElementById("posts");
  container.innerHTML = "";

  posts.forEach(post => {
    container.innerHTML += `
      <div class="post">
        <h3>${post.title}</h3>
        <p>${post.content}</p>

        <input id="c-${post.id}" placeholder="Add comment">
        <button onclick="addComment(${post.id})">Comment</button>

        <div>
          ${post.comments.map(c => `<p>💬 ${c}</p>`).join("")}
        </div>
      </div>
    `;
  });
}

function addComment(id) {
  const input = document.getElementById("c-" + id);
  const post = posts.find(p => p.id === id);

  post.comments.push(input.value);
  input.value = "";
  renderPosts();
}