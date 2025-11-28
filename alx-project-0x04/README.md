# alx-project-0x03

## Project Overview
This is a Next.js project named "alx-project-0x03" that features a shared layout including a Header and Footer, along with various components. The project is structured to provide a clean and organized codebase, adhering to best practices in React and TypeScript.

## Features
- **Shared Layout**: The application uses a shared layout that wraps the main content with a Header and Footer.
- **Custom 404 Page**: A user-friendly 404 error page is implemented to handle non-existent routes.
- **Reusable Components**: The project includes reusable UI components such as buttons and cards.
- **TypeScript Support**: The project is built with TypeScript, providing type safety and better development experience.

## Project Structure
```
alx-project-0x03
├── app
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── pages
│   ├── 404.tsx
│   ├── _app.tsx
│   └── index.tsx
├── components
│   ├── layouts
│   │   └── Layout.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Navigation.tsx
│   ├── Sidebar.tsx
│   └── ui
│       ├── Button.tsx
│       ├── Card.tsx
│       └── Icon.tsx
├── interfaces
│   ├── index.ts
│   ├── layout.ts
│   └── user.ts
├── styles
│   └── global.css
├── public
│   └── (static assets — avoid listing image files)
├── .eslintrc.json
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

## Installation
To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/alx-project-0x03.git
   ```

2. Navigate to the project directory:
   ```
   cd alx-project-0x03
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Run the development server:
   ```
   npm run dev
   ```

5. Open your browser and visit `http://localhost:3000` to see the application in action.

## Usage
- Navigate through the application using the Header links.
- If you encounter a non-existent route, you will be redirected to a custom 404 page.
- Explore the reusable components in the `components/ui` directory for building new features.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.