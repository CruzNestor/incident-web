import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { PublicRoutes } from './Router/Routes/PublicRoutes';
import { ProtectedRoutes } from './Router/Routes/ProtectedRoutes';

export const router = createBrowserRouter([
  ...PublicRoutes,
  ...ProtectedRoutes
])

function App() {
  return <RouterProvider router={router} />;
}

export default App
