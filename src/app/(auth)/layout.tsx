export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main className="page-container flex flex-1 items-center justify-center py-10">
      {children}
    </main>
  );
}
