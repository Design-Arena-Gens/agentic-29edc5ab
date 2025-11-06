export const metadata = {
  title: 'Sacred Kitchen - Spiritual Moment',
  description: 'A cinematic portrayal of spirituality in an Indian kitchen',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#000' }}>
        {children}
      </body>
    </html>
  )
}
