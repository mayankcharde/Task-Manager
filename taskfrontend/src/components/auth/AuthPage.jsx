import AuthForm from './AuthForm.jsx'

function AuthPage({ onAuthenticated, initialError }) {
  return <AuthForm onAuthenticated={onAuthenticated} initialError={initialError} />
}

export default AuthPage
