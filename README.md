# 🐸 🚀 Unelma Platforms App

This app was made as a team project for a course at Business College Helsinki in collaboration with Unelma Platforms. Unelma platforms is a software platform development agency specialising in state-of-the-art software intended to develop business-specific software and offer IT consulting services. [Visit Unelma Platform](https://www.unelmaplatforms.com/) The goal of the project was to redesign Unelma’s website, creating a new fresh design while keeping the Unelma brand feel.

The app provides users with information about Unelma Platforms, including their services, products, and blogs. It includes a newsletter signup integrated with the UnelmaMail API, chatbot, social login options with Google, Facebook, and GitHub, as well as a contact form with validation and confirmation email. The app is available in both Finnish and English. Simply toggle the language button to switch between languages!

The project was also an opportunity to gain hands-on experience in teamwork and full-stack web development by combining Next.js and headless Strapi into a single app. 

__________

### My contribution 
On our team, I was responsible for building the newsletter API and the contact form. I put extra effort into security and spam protection on both. I also built several other features and helped out wherever the team needed it.

Newsletter and contact
- Newsletter API with an unsubscribe option
- Contact form with spam protection: a honeypot field, reCAPTCHA and rate limiting
- SweetAlert popups to give users feedback after sending or subscribing

Other front-end features, including:
- Mobile menu
- Map (Google Maps)
- Search bar
- Categorization (filtering by category)
- "Show more" button

______

### 🔗 Repositories
- 🤖 Chatbot: https://github.com/Space-Frogs-Inc/unelma-chatbot
- 🧠 Backend (Strapi): https://github.com/Space-Frogs-Inc/unelma-backend
- 🎨 Frontend (Next.js): https://github.com/Space-Frogs-Inc/unelma-nextjs

---

## 🧑‍🤝‍🧑 Team Members & Roles

- 🖌️ Anton – UI/UX Design
- 🧠 Dasha – Backend Development
- 💡 Beniitta – Frontend & Backend Development
- 🛠️ Juha – Frontend Development

## 🚀 Pages

**Home** • **Services** • **Products** • **Blogs** • **About Us** • **Contact** • **Unsubscribe**  
**Authentication:** Sign up & log in  
**Error Pages:** 404 • 500 • Global error handling
**Other:** unsubscribe

---

## ✨ Features

### 🧭 Navigation & Layout
- Header with desktop & mobile navigation
- Logo navigation to homepage
- Footer with social media links and navigation
- Back-to-top button
- Mobile responsive design (Tailwind)

### 📝 Forms & User Interaction
- Newsletter form
  - Validation from backend
  - Integrated with UnelmaMail API
  - Stores messages in UnelmaMail
- Contact form
  - Frontend & backend validation
  - Country code selector
  - Google reCAPTCHA
  - Confirmation email triggered after form submission 
  - Stores messages in Strapi
- Unsubscribe form
  - Checks newsletter subscription status

### 🔐 Security & Form Safety 
- Honeypot fields
- Timestamp validation
- Rate limiting
- Google reCAPTCHA protection

### 🛒 Products & Reviews
- Display products and reviews from Strapi
- Reviews available only for logged in users that have purchased product
- Shopping cart with payment options 

### 🔐 Authentication
- Sign up & login
- Social login:
  - Google
  - Facebook
  - GitHub

### 🗺️ Blog
- Display blog posts and comments from Strapi
- Only logged in users can post comments
- Search bar and category filters for easy browsing

### 🗺️ Maps
- Google Maps integration
- Buttons for location selection 

### 💬 UI Feedback
- SweetAlert custom alerts
- Reusable loading spinner across multiple pages

### 🌐 Translation 
- Language toggle: **Finnish 🇫🇮 / English 🇬🇧**

### 🤖 Chatbot
- Built in chatbot to help users out

____

## 🛠️ Tech Stack:

- ⚡ Next.js
- 🧩 TypeScript
- 🗂️ Strapi (Headless CMS)
- 🎨 Tailwind CSS
- 🗄️ PostgreSQL
- 📧 UnelmaMail API
- 🗺️ Google Maps
