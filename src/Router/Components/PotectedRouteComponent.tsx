import { Navigate } from "react-router-dom"
import { useAuthStore } from "../../Features/Auth/Store/AuthStore"
import type { ReactNode } from "react"
import ProtectedLayout from "../../Shared/Components/ProtectedLayout"

interface ProtectedRouteProps {
  children: ReactNode
}

const ProtectedRouteComponent = ({ children }: ProtectedRouteProps) => {
  const user = useAuthStore((state) => state.user);

  if (!user) return <Navigate to="/" replace />

  return <ProtectedLayout>{children}</ProtectedLayout>
}

export default ProtectedRouteComponent;