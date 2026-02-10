# Camera List Application

A responsive, feature-rich camera management dashboard built with React and Vite. This application allows users to view, search, filter, and manage cameras via a provided API.

## 🚀 Live Demo
*(User: Please deploy the project to a platform like Netlify or Vercel and paste the link here)*

## ✨ Features

- **Real-time Search**: Search cameras by Name, Location, or ID.
- **Advanced Filtering**: Filter entries by Status (Active/Inactive) and Location.
- **Dynamic Pagination**: Navigate through large datasets with customizable items-per-page.
- **Bulk Delete**: Multi-select cameras and delete them in a single action.
- **Status Management**: Toggle camera status (Active/Inactive) with optimistic UI updates.
- **Responsive Design**: Polished, professional UI built with TailwindCSS v4, matching the official Wobot.ai aesthetic.
- **Clean JavaScript**: Fully converted to JavaScript for compatibility and simplicity.

## 🛠️ Tech Stack

- **Frontend**: React.js
- **Styling**: TailwindCSS v4
- **Icons**: Lucide React
- **API Client**: Axios
- **Build Tool**: Vite

## 📥 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd camera-list-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root and add your API credentials (if applicable):
   ```env
   VITE_API_URL=https://hiring-assignment.wobot.ai/api/v1
   VITE_AUTH_TOKEN=4ApVMIn5sTxeW7GQ5VWeWiy
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

## 🚢 Deployment

### GitHub Pages
1. Install `gh-pages` package: `npm install --save-dev gh-pages`
2. Update `vite.config.js` to include `base: '/<repository-name>/'`.
3. Add deploy scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Run `npm run deploy`.

### Netlify / Vercel
1. Connect your GitHub repository to Netlify/Vercel.
2. Build command: `npm run build`
3. Publish directory: `dist`

## 📄 License
This project is for assignment purposes.
