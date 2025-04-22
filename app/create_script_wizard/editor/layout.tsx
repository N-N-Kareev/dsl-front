export default function MyPageLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='my-custom-layout'>
      <h1>Кастомный Layout</h1>
      {children}
    </div>
  );
}
