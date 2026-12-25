import './globals.css';

export const metadata = {
  title: 'Números',
  description: 'Números escritos por extenso.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
