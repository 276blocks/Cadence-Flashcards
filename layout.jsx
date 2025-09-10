export const metadata = {
  title: 'Cadence Flashcards',
  description: 'Practice public speaking with cadence cues.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        fontFamily: 'system-ui, sans-serif',
        backgroundColor: '#0f0f0f',
        color: '#fff'
      }}>
        {children}
      </body>
    </html>
  );
}