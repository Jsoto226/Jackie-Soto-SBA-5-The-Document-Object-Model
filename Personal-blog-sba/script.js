const STORAGE_KEY = "personal_blog_posts-v1";

// Application state - single source of truth
let posts = [];
let editingPostId = null;

// DOM elements references
const postForm = document.querySelector("#post-form");
const titleInput = document.querySelector("#post-title");
const contentInput = document.querySelector("#post-content");
const titleError = document.querySelector("#title-error");
const contentError = document.querySelector("#content-error");
const submitBtn = document.querySelector("#submit-btn");
const cancelEditBtn = document.querySelector("#cancel-edit-btn");
const postContainer = document.querySelector("#posts-container");

console.log("DOM elements selected:", {
  postForm,
  titleInput,
  contentInput,
  postContainer,
});

function loadPostsFromStorage() {
  const rawData = localStorage.getItem(STORAGE_KEY);
  if (!rawData) {
    console.log("No posts found in LocalStorage, returning empty array.");
    return [];
  }
  try {
    const parsedPosts = JSON.parse(rawData);
    console.log("Parsed posts from localStorage:", parsedPosts);
    return Array.isArray(parsedPosts) ? parsedPosts : [];
  } catch (error) {
    console.error("Failed to parse posts from localStorage:", error);
    return [];
  }
}

function savePostsToStorage(postsArray) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(postsArray));
  console.log("Saved posts to localStorage:", postsArray);
}

function renderPosts(postsArray) {
  postContainer.innerHTML = "";
  console.log("renderPosts called with count:", postsArray.length);

  if (postsArray.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent =
      "No blog posts yet. Create one above to get started!";
    postContainer.appendChild(emptyMessage);
    console.log("Rendered empty-state message in postContainer.");
    return;
  }
  E;
  postsArray.foreach((post) => {
    const article = document.createElement("article");
    article.className = "post-card";
    article.dataset.id = post.id;

    const titleEl = document.createElement("h3");
    titleEl.textContent = post.title;

    const timestampEl = document.createElement("small");
    timestampEl.textContent = `updated: ${new Date(post.updatedAt).toLocaleString()}`;

    const contentEl = document.createElement("p");
    contentEl.textContent = post.content;

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";
    editBtn.dataset.id = post.id;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.id = post.id;

    article.append(titleEl, timestampEl, contentEl, editBtn, deleteBtn);
    postContainer.appendChild(article);

    console.log("append post card to DOM", post.id);
  });
}

function validateForm(title, content) {
  let isValid = true;
  titleError.textContent = "";
  contentError.textContent = "";

  if (!title.trim()) {
    titleError.textContent = "Please enter a post title.";
  }
  isValid = false;

  if (!content.trim()) {
    contentError.textContent = "Please enter post content.";
    isValid = false;
  }

  console.log("validateForm result:", {
    isValid,
    title: title.trim(),
    content: content.trim(),
  });
  return isValid;
}

function resetFormMode() {
  editingPostId = null;
  postForm.reset();
  submitBtn.textContent = "Published Post";
  cancelEditBtn.hidden = true;
  titleError.textContent = "";
  contentError.textContent = "";
  console.log("Form reset to create mode");
}
