import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
    const location = useLocation();

    const navItems = [
        { name: 'DASHBOARD', icon: 'grid_view', path: '/dashboard' },
        { name: 'LOG', icon: 'add_box', path: '/dashboard', isPrimary: true },
        { name: 'RANK', icon: 'leaderboard', path: '/leaderboard' },
        { name: 'PROFILE', icon: 'person', path: '/profile' }
    ];

    return (
        <nav className="fixed bottom-0 left-0 w-full h-20 bg-[#131313]/90 backdrop-blur-2xl border-t border-white/5 shadow-[0_-8px_32px_rgba(0,0,0,0.5)] flex justify-around items-center px-4 pb-safe z-50">
            {navItems.map((item) => {
                const isActive = location.pathname === item.path && !item.isPrimary;
                const colorClass = item.isPrimary || isActive
                    ? 'text-[#00F0FF] drop-shadow-[0_0_8px_rgba(0,240,255,0.6)]'
                    : 'text-gray-500';

                return (
                    <Link
                        key={item.name}
                        to={item.path}
                        className={`flex flex-col items-center justify-center hover:bg-[#201f1f] rounded-xl transition-all p-2 active:scale-90 duration-300 ease-out ${colorClass}`}
                    >
                        <span
                            className="material-symbols-outlined"
                            style={item.isPrimary || isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                        >
                            {item.icon}
                        </span>
                        <span className="font-['Space_Grotesk'] text-[10px] font-bold tracking-widest mt-1">
                            {item.name}
                        </span>
                    </Link>
                )
            })}
        </nav>
    );
}
