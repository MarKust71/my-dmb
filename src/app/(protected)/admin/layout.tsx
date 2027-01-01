type AdminLayoutProps = {
  children: React.ReactNode
}

const AdminLayout = ({ children }: AdminLayoutProps) => (
  <main className="theme-dmb min-h-dvh w-full bg-background text-foreground">
    {children}
  </main>
)

export default AdminLayout
