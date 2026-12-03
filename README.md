# Personal Portfolio (Next.js)

Responsive portfolio built with Next.js (App Router), React, plain CSS and Lucide icons.
Pages: Home, About, Projects, Experience, Skills, Achievements, Contact.

## Run it locally
1. Install Node.js 18.18 or newer from https://nodejs.org
2. Open this folder in VS Code, then open the terminal (Ctrl + `)
3. Run:

       npm install
       npm run dev

4. Open http://localhost:3000

## Make it yours
Edit `data/portfolio.js`. Your name, projects, experience, skills and links all live there.
Add a profile photo or resume PDF to the `public/` folder if you want them.

## Push to GitHub
Create an empty repository on github.com first, then:

    git init
    git add .
    git commit -m "Initial portfolio"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
    git push -u origin main

## Deploy on Vercel
1. Go to https://vercel.com and sign in with GitHub
2. Click Add New, then Project, and import your repository
3. Keep the default settings and click Deploy

## Structure
    app/         Pages and layout (file-based routing)
    components/  Navbar, Footer, Button, PageHeader, ProjectCard, ContactForm
    data/        All portfolio content
