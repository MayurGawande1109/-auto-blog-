# Deploying AutoBlog Online

To publish your automated blogging platform to the web for free, the best approach is to separate the deployment of your **Frontend** (React/Vite) and your **Backend** (Node.js/Express with SQLite).

Here is the recommended, straightforward way to deploy this exact stack.

---

## Part 1: Deploying the Backend on Render.com

Render is a great platform for hosting Node.js services. Since your backend uses an SQLite database (`blog.db`), it needs persistent storage (a disk) to keep data between restarts.

### Prerequisites
1. Push your entire `auto-blog` project to a **GitHub repository**.
2. Sign up for a free account at [Render.com](https://render.com).

### Steps
1. In the Render Dashboard, click **New +** and select **Web Service**.
2. Connect your GitHub account and select your `auto-blog` repository.
3. **Configuration details:**
   * **Name:** `autoblog-backend`
   * **Root Directory:** `backend` (Important: this tells Render to only build the backend folder)
   * **Environment:** `Node`
   * **Build Command:** `npm install`
   * **Start Command:** `node server.js`
4. **Persistent Disk (Important for SQLite):**
   * Go to "Advanced" settings.
   * Click **Add Disk**.
   * Mount Path: `/opt/render/project/src/backend/database`
   * Size: 1 GB
   * This ensures your `blog.db` file is not wiped out when Render restarts the server.
5. Click **Create Web Service**. 
6. Wait for the build to finish. Copy the assigned URL (e.g., `https://autoblog-backend.onrender.com`).

---

## Part 2: Deploying the Frontend on Vercel or Netlify

Vercel is incredibly fast and optimized for React/Vite applications.

### Prerequisites
1. Ensure your backend is deployed and you have the Render URL.
2. **Update the code:** In your frontend code (`Home.jsx` and `BlogDetail.jsx`), you need to change the API URLs from `http://localhost:5000` to your new Render backend URL (e.g., `https://autoblog-backend.onrender.com`). 
3. Push these changes to GitHub.
4. Sign up for a free account at [Vercel.com](https://vercel.com) or [Netlify.com](https://netlify.com).

### Steps (Vercel)
1. On your Vercel dashboard, click **Add New...** -> **Project**.
2. Import your `auto-blog` repository from GitHub.
3. Configure the Project:
   * **Framework Preset:** `Vite`
   * **Root Directory:** Edit this and select the `frontend` folder.
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
4. Click **Deploy**.
5. Vercel will build your React application and provide you with a live URL (e.g., `https://autoblog.vercel.app`).

---

## Part 3: Switching to Real APIs (Optional but Recommended)
Right now, the application uses mock logic to simulate AI writing. When you put it online, you will likely want to connect it to real services.

1. Get an API key from [Google AI Studio (Gemini)](https://aistudio.google.com/) or [OpenAI](https://platform.openai.com/).
2. Get an API key from [Unsplash Developers](https://unsplash.com/developers).
3. Update `backend/services/aiService.js` and `imageService.js` to make actual HTTP requests to those services using the keys.
4. Add the API keys as **Environment Variables** securely in your Render dashboard—*do not commit them to GitHub!*
