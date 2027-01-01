type AuthCardHeaderProps = {
  children: React.ReactNode
}

export const AuthCardHeader = ({ children }: AuthCardHeaderProps) => {
  return (
    <h1 className="w-full text-center text-2xl font-semibold tracking-tight">
      {children}
    </h1>
  )
}
