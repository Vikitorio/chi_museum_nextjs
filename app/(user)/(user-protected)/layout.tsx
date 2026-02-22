import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute"

const UserProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    return (<ProtectedRoute >{children}</ProtectedRoute>)
}

export default UserProtectedRoute;