export default function PixelLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-pixel-bg">
      <main className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6">
        {children}
      </main>
      <footer className="py-4 text-center text-sm text-pixel-dark">
        © 2026 무궁무진클래스 · 용쌤 →{' '}
        <a
          href="https://mumuclass.kr"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          mumuclass.kr
        </a>
      </footer>
    </div>
  );
}
