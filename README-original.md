Your Info:
Matric Number: 298254
Name: NUR ADLIN AUJI BINTI MOHAMMED ZULKARNAIN
Objective
Convert the existing static HTML resume website into a single-page application (SPA) using Angular, and publish it using GitHub Pages.
Learning Outcomes
By the end of this tutorial, students should be able to:
- Install and use Angular CLI to create a basic Angular project.
- Convert existing HTML pages (Home, Hobbies, Contact) into Angular components.
- Configure Angular routing to navigate between pages.
- Apply CSS styles using styles.css and/or component styles.
- Upload an Angular project to GitHub and deploy it to GitHub Pages.
  Prerequisites
  Before starting, make sure you already have:
- Completed previous Tutorial (static HTML resume website).
- A GitHub account and Git installed on your computer.
- Node.js and npm installed:
  node -v
  npm -v
- VS Code or WebStorm
  PART A: Create a New Angular Project
1. Install Angular CLI (if not installed):
   npm install -g @angular/cli
2. Create a new Angular project (you can choose your own name):
   ng new my-resume-angular
   When asked:
- Add Angular routing? → Yes
- Stylesheet format? → CSS
3. Go into the project folder:
   cd my-resume-angular
4. Test the project:
   ng serve --open
   Your app should open at http://localhost:4200/
   Part B: Create Pages as Angular Components
   You must have three pages: Home, Hobbies, Contact. Each page will be one Angular component.

1. Generate components:
   ng g c pages/home
   ng g c pages/hobbies
   ng g c pages/contact
2. Open your old static project from your previous Tutorial and:
- Copy the Home page HTML into src/app/pages/home/home.html.
- Copy the Hobbies content into src/app/pages/hobbies/hobbies.html.
- Copy the Contact content into src/app/pages/contact/contact.html.
  Part C: Set Up Routing and Navigation
1. Open src/app/app.routes.ts and define your routes:
   import { Routes } from '@angular/router';
   import {Home} from './pages/home/home';
   import {Hobbies} from './pages/hobbies/hobbies';
   import {Contact} from './pages/contact/contact';

export const routes: Routes = [
{ path: '', component: Home },
{ path: 'hobbies', component: Hobbies },
{ path: 'contact', component: Contact },
{ path: '**', redirectTo: '' } // unknown path → Home
];
2. Update src/app/app.ts
   import { Component, signal } from '@angular/core';
   import {RouterLink, RouterOutlet} from '@angular/router';

@Component({
selector: 'app-root',
imports: [RouterOutlet, RouterLink],
templateUrl: './app.html',
styleUrl: './app.css'
})
export class App {
protected readonly title = signal('my-resume-angular');
}
3. Open src/app/app.html and create a simple menu:
<nav>
  <a routerLink="">Home</a> |
  <a routerLink="hobbies">Hobbies</a> |
  <a routerLink="contact">Contact</a>
</nav>
<hr>

<router-outlet></router-outlet>
3. Test again:
   ng serve --open
   Click the links to make sure you can navigate between Home, Hobbies, and Contact.
   Part D: Styling with CSS
1. You can put common styles in src/styles.css (global styles).

2. You can also style each page using the component CSS files:
- home.css
- hobbies.css
- contact.css
3. Reuse styles from your old style.css:

Copy relevant rules into styles.css or split them into component CSS files.
Part E: Upload Angular Project to GitHub
On GitHub, create a new empty repository, for example: my-resume-angular

In your Angular project folder (my-resume-angular), run:
git init
git add .
git commit -m "Initial Angular resume site"
git branch -M main
git remote add origin https://github.com/<yourusername>/my-resume-angular.git
git push -u origin main
Important: Replace <yourusername> with your actual GitHub username.
Part F: Build & Deploy to GitHub Pages
Step 1: Build the Angular App
In the project folder, run:
ng build --configuration=production --base-href "https://<yourusername>.github.io/my-resume-angular/"
Replace with your GitHub username.

After build, the output will be in dist/my-resume-angular/ (or dist/my-resume-angular/browser depending on Angular version).
Step 2: Deploy Using angular-cli-ghpages (Simple Method)
Install the deploy tool:
npm install -g angular-cli-ghpages
Deploy to GitHub Pages (if your build output folder is dist/my-resume-angular/browser):
npx angular-cli-ghpages --dir=dist/my-resume-angular/browser
or (if output folder is dist/my-resume-angular):
npx angular-cli-ghpages --dir=dist/my-resume-angular
This command will:
- Create a gh-pages branch,
- Push the built files there.
  Output example:
  404.html file created
  .nojekyll file created
  🚀 Uploading via git, please wait...
  Cloning https://github.com/zhamri/my-resume-angular.git into /Users/zhamri/ZhamriProjects/AngularProjects/my-resume-angular/node_modules/.cache/gh-pages/https!github.com!zhamri!my-resume-angular.git
  Cleaning
  Fetching origin
  Checking out origin/gh-pages
  Removing files
  Copying files
  Adding all
  Committing
  Pushing
  Username for 'https://github.com': zhamri
  Password for 'https://zhamri@github.com': <paste your token>
  🌟 Successfully published via angular-cli-ghpages! Have a nice day!
  Step 3: Enable GitHub Pages
  Go to your repo on GitHub → Settings → Pages.

Under Source, choose Deploy from a branch.

Select:

Branch: gh-pages
Folder: / (root)

Click Save.

After a short while, your site will be available at:

https://<yourusername>.github.io/my-resume-angular/

Example: https://zhamri.github.io/my-resume-angular/
Submission
- Add your Matric Number and Name.
- Add your GitHub Repository Link for your Angular project
  - Example: https://github.com/<yourusername>/my-resume-angular
- Add your Live Angular Resume URL (GitHub Pages)
  - Example: https://<yourusername>.github.io/my-resume-angular/
- Write the mistake in the git or GitHub instructions.
- At least five (5) YouTube tutorials you watched to help you complete this task (Angular basics, Angular routing, GitHub Pages deployment, etc.).
  What is the mistake?
  Mistake 1 — Git setup: Part E assumes a new repository and instructs git init and git remote add origin. This project was created inside an existing cloned GitHub Classroom repository, so the origin remote already existed. Adding it again would fail. I kept the Classroom repository as origin and added a separate portfolio remote for the public site.

Mistake 2 — Angular base href: Part F shows a full URL as the --base-href value. For this project, the correct repository-relative path is /adlin-angular-portfolio/.

Commands used for the public deployment:
ng build --configuration production --base-href "/adlin-angular-portfolio/"
npx angular-cli-ghpages --dir=dist/angular-resume/browser --remote=portfolio
GitHub Repository Link
- GitHub Classroom: https://github.com/STIWK2124B-A261/web-engineering-tutorial-12-angular-website-edwolfhard
- Public Angular repository: https://github.com/Edwolfhard/adlin-angular-portfolio
  Live HTML Resume URL (GitHub Pages) - from previous tutorial
  https://edwolfhard.github.io/adlin-portfolio/
  Live Angular Resume URL (GitHub Pages)
  https://edwolfhard.github.io/adlin-angular-portfolio/
  Website Screenshots
  Home

Hobbies

Contact

Link of YouTube References (at least five references)
Suggested tutorials to review (confirm you have watched each before submitting as watched references):
1. Modern Angular Course 02: Development Environment Setup — Loiane Groner
2. Modern Angular Course 03: Your First Standalone Component — Loiane Groner
3. Modern Angular Course 04: Component Templates & Interaction — Loiane Groner
4. How to Deploy Angular 18/19 to GitHub Pages — Cesar Sebastian Dev
5. Angular Routing Explained — Deborah Kurata
