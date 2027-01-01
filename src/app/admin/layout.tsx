export const metadata = { robots: { index: false, follow: false } };
export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div id="main-content" tabIndex={-1} className="min-h-screen bg-gray-50 text-gray-900">{children}</div>;
}
