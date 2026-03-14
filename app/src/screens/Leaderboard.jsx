import { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import { db } from '../firebase/config';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';

export default function Leaderboard() {
    const [users, setUsers] = useState([]);
    const myUserId = localStorage.getItem('kinetic_user_id');

    useEffect(() => {
        // Fetch global ranking
        const q = query(
            collection(db, 'users'),
            orderBy('totalScore', 'desc'),
            limit(50)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setUsers(docs);
        });

        return () => unsubscribe();
    }, []);

    const getRankData = (index) => {
        return users[index] || null;
    };

    const top1 = getRankData(0);
    const top2 = getRankData(1);
    const top3 = getRankData(2);

    const restRankings = users.slice(3) || [];

    const myRankIndex = users.findIndex(u => u.id === myUserId);
    const myRank = myRankIndex !== -1 ? myRankIndex + 1 : 'Unranked';
    const myData = myRankIndex !== -1 ? users[myRankIndex] : { totalScore: 0, name: localStorage.getItem('kinetic_user_name') };

    return (
        <div className="bg-background text-on-surface font-body selection:bg-primary selection:text-on-primary overflow-x-hidden min-h-screen">
            <header className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-xl bg-gradient-to-b from-[#131313] to-transparent shadow-[0_4px_24px_rgba(0,240,255,0.15)] flex justify-between items-center px-6 h-20">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center overflow-hidden">
                        <img
                            alt="User Profile"
                            className="w-full h-full object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIc1yEciRqJG5nWD-LSRC0jq7ArOhPqDYHAfTl3cUYhcrCNizuplxQKNQNqIgrM8S3BhN2UFqPBVQa7DbvYuEhliCljTXk9bIa7yxLz5bdPyn2ShV9a9lHGJCZ5ngumXezOSLTp0X93PK2HuPQ_5lhBzMJ2y2jZTYzxl9i0bUc3E1LaTSw3JId9qvuaG8op7ScnnTa71amAYbO2l8S0QfKKtU54BjQacb9gaqzrGx_Hj0-dWQKQ0bkwLqz-Zm7sM7IeU-zUwVDs90"
                        />
                    </div>
                </div>
                <h1 className="text-2xl font-black italic tracking-tighter text-[#00F0FF] font-['Space_Grotesk'] uppercase">KINETIC</h1>
                <button className="text-[#00F0FF] hover:text-[#00F0FF] transition-colors active:scale-95 duration-200">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
            </header>

            <main className="pt-24 pb-44 px-6 max-w-2xl mx-auto">
                <div className="mb-10">
                    <h2 className="font-headline text-5xl font-black tracking-tighter uppercase leading-none">
                        THE <span className="text-primary italic">ELITE</span><br />LEADERBOARD
                    </h2>
                    <p className="font-label text-on-surface-variant text-sm mt-2 tracking-widest uppercase">Global Rank: #{myRank}</p>
                </div>

                <div className="flex gap-2 mb-10 overflow-x-auto no-scrollbar py-2">
                    <button className="bg-primary text-on-primary px-6 py-2 rounded-full font-headline font-bold text-sm tracking-tight whitespace-nowrap active:scale-95 transition-transform">
                        GLOBAL
                    </button>
                    <button className="bg-surface-container-high text-on-surface-variant px-6 py-2 rounded-full font-headline font-bold text-sm tracking-tight whitespace-nowrap hover:bg-surface-bright transition-colors">
                        PUSH-UPS
                    </button>
                    <button className="bg-surface-container-high text-on-surface-variant px-6 py-2 rounded-full font-headline font-bold text-sm tracking-tight whitespace-nowrap hover:bg-surface-bright transition-colors">
                        PULL-UPS
                    </button>
                </div>

                {/* Podium */}
                <div className="grid grid-cols-3 items-end gap-2 mb-12">
                    {/* Silver */}
                    <div className="flex flex-col items-center group opacity-90 hover:opacity-100 transition-opacity">
                        <div className="relative mb-3">
                            <div className="w-16 h-16 rounded-full border-2 border-slate-400 p-1 bg-surface-container-low overflow-hidden">
                                <div className="w-full h-full bg-slate-600 rounded-full flex items-center justify-center text-xs font-bold">{top2?.name?.substring(0, 2) || '--'}</div>
                            </div>
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-slate-400 text-on-surface font-headline font-bold text-[10px] px-2 py-0.5 rounded-full">2ND</div>
                        </div>
                        <span className="font-headline font-bold text-xs uppercase truncate w-full text-center">{top2?.name || 'TBA'}</span>
                        <span className="font-headline text-slate-400 text-lg font-black italic">{top2?.totalScore?.toLocaleString() || '0'}</span>
                    </div>

                    {/* Gold */}
                    <div className="flex flex-col items-center transform -translate-y-4">
                        <div className="relative mb-4">
                            <div className="w-24 h-24 rounded-full border-4 border-secondary p-1 bg-surface-container-low overflow-hidden gold-glow">
                                <div className="w-full h-full bg-secondary/80 rounded-full flex items-center justify-center text-xl font-bold">{top1?.name?.substring(0, 2) || '--'}</div>
                            </div>
                            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary font-headline font-black text-xs px-3 py-1 rounded-full shadow-lg">WINNER</div>
                        </div>
                        <span className="font-headline font-black text-sm uppercase tracking-tight text-secondary">{top1?.name || 'TBA'}</span>
                        <span className="font-headline text-secondary text-3xl font-black italic tracking-tighter">{top1?.totalScore?.toLocaleString() || '0'}</span>
                    </div>

                    {/* Bronze */}
                    <div className="flex flex-col items-center opacity-90 hover:opacity-100 transition-opacity">
                        <div className="relative mb-3">
                            <div className="w-16 h-16 rounded-full border-2 border-amber-700 p-1 bg-surface-container-low overflow-hidden">
                                <div className="w-full h-full bg-amber-800 rounded-full flex items-center justify-center text-xs font-bold">{top3?.name?.substring(0, 2) || '--'}</div>
                            </div>
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-700 text-on-surface font-headline font-bold text-[10px] px-2 py-0.5 rounded-full">3RD</div>
                        </div>
                        <span className="font-headline font-bold text-xs uppercase truncate w-full text-center">{top3?.name || 'TBA'}</span>
                        <span className="font-headline text-amber-700 text-lg font-black italic">{top3?.totalScore?.toLocaleString() || '0'}</span>
                    </div>
                </div>

                {/* Scrollable List */}
                <div className="space-y-3">
                    {restRankings.map((user, idx) => (
                        <div key={user.id} className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl group hover:bg-surface-container-high transition-all">
                            <div className="flex items-center gap-4">
                                <span className="font-headline font-black italic text-on-surface-variant group-hover:text-primary transition-colors">
                                    {String(idx + 4).padStart(2, '0')}
                                </span>
                                <div className="w-12 h-12 rounded-full overflow-hidden border border-outline-variant flex items-center justify-center bg-surface-variant">
                                    <span className="text-xs font-bold text-on-surface-variant">{user.name?.substring(0, 2)}</span>
                                </div>
                                <div>
                                    <h4 className="font-headline font-bold text-sm uppercase">{user.name}</h4>
                                    <p className="font-label text-[10px] text-on-surface-variant tracking-wider uppercase">Level {Math.floor(user.totalScore / 1000) + 1}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="font-headline font-black italic text-lg text-primary">{user.totalScore?.toLocaleString()}</span>
                                <p className="font-label text-[10px] text-on-surface-variant">PTS</p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <div className="fixed bottom-20 left-0 w-full px-4 pb-4 z-40">
                <div className="kinetic-gradient rounded-full p-0.5 shadow-[0_0_30px_rgba(0,240,255,0.3)]">
                    <div className="bg-surface-container-lowest rounded-full py-4 px-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <span className="font-headline font-black italic text-xl text-primary">{myRank}</span>
                            <div className="w-10 h-10 rounded-full border-2 border-primary/40 p-0.5 overflow-hidden flex items-center justify-center bg-surface-variant">
                                <span className="text-xs font-bold text-on-surface-variant">{myData.name?.substring(0, 2) || 'YO'}</span>
                            </div>
                            <div>
                                <h4 className="font-headline font-bold text-sm uppercase">YOU ({myData.name || 'ATHLETE'})</h4>
                                <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">CURRENT STANDING</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="font-headline font-black italic text-xl text-on-surface">{myData.totalScore?.toLocaleString() || '0'}</span>
                            <p className="font-label text-[10px] text-primary uppercase tracking-widest">PTS</p>
                        </div>
                    </div>
                </div>
            </div>

            <Navigation />
        </div>
    );
}
