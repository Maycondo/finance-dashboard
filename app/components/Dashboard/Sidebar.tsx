



export const Sidebar = () => {
    return (
        <div className="w-64 h-screen bg-gray-800 text-white p-4">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <ul>
                <li className="mb-2">
                    <a href="#" className="hover:text-gray-400">Home</a>
                </li>
                <li className="mb-2">
                    <a href="#" className="hover:text-gray-400">Profile</a>
                </li>
                <li className="mb-2">
                    <a href="#" className="hover:text-gray-400">Settings</a>
                </li>
            </ul>
        </div>
    )
}