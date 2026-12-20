import { useNavigate } from 'react-router-dom'
function NavbarLanding() {
    const navigate = useNavigate()
    return (
        <nav className="bg-white shadow-sm p-4">
            <div className="container mx-auto flex justify-between items-center">
                
                <button
                    onClick={() => navigate('/login')}
                    className="bg-blue-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-800 transition-colors"
                >
                    تسجيل الدخول
                </button>
                <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                    <span className="text-2xl font-bold text-blue-900">UniFlow</span>
                </div>

            </div>
        </nav>
    )
}

export default NavbarLanding
