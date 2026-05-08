import './globals.css';

export const metadata = {
  title: 'Task Manager',
  description: 'Monorepo task manager app',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  );
}