# STIWK2124 Web Engineering — Tutorial 12: Angular Resume Website

## Student Information

| Information | Details |
|---|---|
| Name | NUR ADLIN AUJI BINTI MOHAMMED ZULKARNAIN |
| Matric Number | 298254 |
| Course | STIWK2124 Web Engineering |
| Tutorial | Tutorial 12 — Angular Website |
| University | Universiti Utara Malaysia (UUM) |

---

## 1. Objective

The objective of this tutorial is to convert an existing static HTML resume website into a Single-Page Application (SPA) using Angular and publish the completed application through GitHub Pages.

This project builds upon the personal resume website developed in Tutorial 10, preserving its original design while introducing Angular components, TypeScript, and client-side routing.

## 2. Learning Outcomes

By completing this tutorial, students should be able to:

1. Install and use Angular CLI to create an Angular application.
2. Convert existing HTML pages into reusable Angular components.
3. Configure Angular Router for navigation between pages.
4. Apply global and component-specific CSS styles.
5. Build an Angular application for production.
6. Upload the project to GitHub and deploy it using GitHub Pages.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| Angular | Frontend application framework |
| TypeScript | Component logic and application functionality |
| HTML5 | Website structure and content |
| CSS3 | Styling, layout, and responsive design |
| JavaScript | Original website functionality migrated into Angular |
| Angular Router | Client-side navigation |
| Node.js | JavaScript runtime environment |
| npm | Package management |
| Angular CLI | Project generation, development, and production builds |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Pages | Static website hosting |
| IntelliJ IDEA | Development environment |

## 4. Website Features

### 4.1 Home Page

The Home Page introduces the student and showcases academic and development projects.

Features include:

- Personal introduction and profile image.
- Academic background and technical skills.
- Project portfolio featuring KerisKit and NDPP.
- Interactive project carousel.
- Responsive website layout.
- Navigation to other pages.

### 4.2 Hobbies Page

The Hobbies Page presents personal interests through a modern bento-grid layout.

Features include:

- Gaming.
- Entertainment.
- Music.
- Creativity.
- Technology.
- Personal growth.
- Interactive hover effects.
- Responsive card layout.

### 4.3 Contact Page

The Contact Page provides contact information and professional resources.

Features include:

- Contact information.
- Links to professional profiles.
- Development tools and software.
- Downloadable PDF resume.
- Responsive layout.

## 5. Angular Project Structure

```text
web-engineering-tutorial-12-angular-website-edwolfhard/
│
├── public/
│   ├── ADLIN AUJI.png
│   ├── Adlin_Zulkarnain_Resume.pdf
│   └── favicon.ico
│
├── screenshots/
│   ├── home.png
│   ├── hobbies.png
│   └── contact.png
│
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   │   ├── home.html
│   │   │   │   ├── home.css
│   │   │   │   └── home.ts
│   │   │   │
│   │   │   ├── hobbies/
│   │   │   │   ├── hobbies.html
│   │   │   │   ├── hobbies.css
│   │   │   │   └── hobbies.ts
│   │   │   │
│   │   │   └── contact/
│   │   │       ├── contact.html
│   │   │       ├── contact.css
│   │   │       └── contact.ts
│   │   │
│   │   ├── app.html
│   │   ├── app.css
│   │   ├── app.ts
│   │   ├── app.routes.ts
│   │   └── app.config.ts
│   │
│   ├── index.html
│   ├── main.ts
│   └── styles.css
│
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

*Note: The screenshots folder contains images captured from the completed Angular application.*

## 6. Implementation

### Part A: Create the Angular Project

**Step 1: Install Angular CLI**

```bash
npm install -g @angular/cli
```

**Step 2: Create the Angular project**

The Angular application was created inside the existing GitHub Classroom repository.

```bash
ng new angular-resume --routing --style=css --directory . --skip-git
```

Angular routing was enabled, and CSS was selected as the stylesheet format.

**Step 3: Run the application**

```bash
ng serve --open
```

The development server normally runs at:

`http://localhost:4200/`

### Part B: Create Angular Components

Three Angular components were generated:

```bash
ng g c pages/home
ng g c pages/hobbies
ng g c pages/contact
```

The HTML content from Tutorial 10 was migrated into the corresponding Angular components.

The original website structure, content, and design were preserved.

### Part C: Configure Angular Routing

Angular routing was configured in `src/app/app.routes.ts`.

```typescript
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Hobbies } from './pages/hobbies/hobbies';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'hobbies', component: Hobbies },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
```

Navigation is handled using Angular Router rather than loading separate HTML documents.

### Part D: Apply CSS Styling

The original `style.css` from Tutorial 10 was reused as the Angular global stylesheet.

Additional styles were transferred into component-specific CSS files.

| File | Purpose |
|---|---|
| `src/styles.css` | Global website styling |
| `home.css` | Home component styling |
| `hobbies.css` | Hobbies component styling |
| `contact.css` | Contact component styling |

The original Hobbies and Contact page styles were extracted from their HTML `<style>` elements and transferred into Angular component stylesheets.

This preserved the original website appearance.

### Part E: GitHub Version Control

The existing GitHub Classroom repository was used for version control. A separate public repository (`portfolio` remote) hosts the GitHub Pages deployment.

Commands:

```bash
git status
git add .
git commit -m "Complete Tutorial 12 Angular resume website"
git push origin main
```

The project source code is maintained on the `main` branch. The public repository was also updated using `git push portfolio main`.

### Part F: Build and Deploy to GitHub Pages

**Step 1: Build the Angular application**

```bash
ng build --configuration production --base-href "/adlin-angular-portfolio/"
```

The production build completed successfully without errors or warnings.

**Step 2: Install the deployment tool**

```bash
npm install -g angular-cli-ghpages
```

**Step 3: Deploy the production build**

The deployment directory must match the actual Angular build output.

For an Angular build containing a `browser` directory:

```bash
npx angular-cli-ghpages --dir=dist/angular-resume/browser --remote=portfolio
```

**Step 4: Configure GitHub Pages**

1. Open the GitHub repository.
2. Navigate to Settings → Pages.
3. Select Deploy from a branch.
4. Select the `gh-pages` branch.
5. Select `/ (root)`.
6. Save the configuration.

*Deployment status: Published on GitHub Pages.*

## 7. Website Screenshots

### Home Page

![Angular Home Page](screenshots/home.png)

### Hobbies Page

![Angular Hobbies Page](screenshots/hobbies.png)

### Contact Page

![Angular Contact Page](screenshots/contact.png)

## 8. How to Run the Project Locally

**Step 1: Clone the repository**

```bash
git clone https://github.com/STIWK2124B-A261/web-engineering-tutorial-12-angular-website-edwolfhard.git
```

**Step 2: Navigate to the project directory**

```bash
cd web-engineering-tutorial-12-angular-website-edwolfhard
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
ng serve --open
```

**Step 5: Open the application**

The application will normally be available at:

`http://localhost:4200/`

## 9. Mistakes Identified in the Tutorial Instructions

### Mistake 1: Git Repository Initialization

**Original instruction:**

Part E instructs students to create a new GitHub repository and execute:

```bash
git init
git remote add origin <repository-url>
```

**Issue:**

The GitHub Classroom repository had already been cloned and contained an existing Git configuration.

Running `git init` or adding the `origin` remote again was unnecessary.

**Correction:**

Use the existing GitHub Classroom repository and its configured remote.

```bash
git remote -v
git add .
git commit -m "Complete Tutorial 12 Angular resume website"
git push origin main
```

### Mistake 2: Angular Base Href Configuration

**Original instruction:**

```bash
ng build --configuration=production --base-href "https://<yourusername>.github.io/my-resume-angular/"
```

**Issue:**

The example uses a sample repository name that does not match the actual project. A repository-relative path is clearer for this deployment.

**Correction:**

Use the correct repository-relative deployment path:

```bash
ng build --configuration production --base-href "/adlin-angular-portfolio/"
```

This ensures that the Angular application loads its assets from the correct GitHub Pages subdirectory.

## 10. Submission Links

### GitHub Repository Link

[Angular Resume Website — GitHub Repository](https://github.com/STIWK2124B-A261/web-engineering-tutorial-12-angular-website-edwolfhard)

### Public Angular Source Repository

[Adlin Angular Portfolio](https://github.com/Edwolfhard/adlin-angular-portfolio)

### Live HTML Resume URL — Previous Tutorial

[HTML Resume Website](https://edwolfhard.github.io/adlin-portfolio/)

### Live Angular Resume URL — GitHub Pages

[Live Angular Resume Website](https://edwolfhard.github.io/adlin-angular-portfolio/)

## 11. YouTube References

**To complete:** Add at least five actual YouTube tutorials you watched during development. Do not submit placeholder references as completed citations.

Recommended topics:

1. Angular CLI installation and project setup.
2. Angular components and templates.
3. Angular routing and navigation.
4. Angular CSS styling and responsive layouts.
5. Deploying Angular applications to GitHub Pages.

**References (pending verification):**

1. [Video title, channel, URL — add after watching]
2. [Video title, channel, URL — add after watching]
3. [Video title, channel, URL — add after watching]
4. [Video title, channel, URL — add after watching]
5. [Video title, channel, URL — add after watching]

## 12. Conclusion

Tutorial 12 successfully demonstrates the conversion of a static HTML resume website into an Angular Single-Page Application.

The completed application includes three Angular components: Home, Hobbies, and Contact. Angular Router enables navigation between pages, while global and component-specific CSS preserve the original design from Tutorial 10.

The project also demonstrates the use of Git for version control and Angular CLI for production builds.

---

**Prepared by:** NUR ADLIN AUJI BINTI MOHAMMED ZULKARNAIN  
**Matric Number:** 298254  
**Course:** STIWK2124 Web Engineering  
**University:** Universiti Utara Malaysia
