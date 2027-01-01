import { DashboardWrapper } from '@/components/dashboard/dashboard-wrapper'

type AuthLayoutProps = {
  children: React.ReactNode
}

// To samo tło i motyw co na stronie głównej
const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <DashboardWrapper>
      <div className="flex min-h-dvh items-center justify-center px-4 py-12 text-foreground">
        {children}
      </div>
    </DashboardWrapper>
  )
}

export default AuthLayout
