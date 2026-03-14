import { useState, useEffect, useMemo } from 'react';
import Navigation from '../components/Navigation';
import { db } from '../firebase/config';
import { collection, query, where, doc, onSnapshot } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const navigate = useNavigate();
    const userId = localStorage.getItem('kinetic_user_id');
    const userName = localStorage.getItem('kinetic_user_name') || 'ATHLETE';
    const userGender = localStorage.getItem('kinetic_user_gender') || 'MALE';

    const [userData, setUserData] = useState({ totalScore: 0 });
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        if (!userId) return;

        const userUnsub = onSnapshot(doc(db, 'users', userId), (docSnap) => {
            if (docSnap.exists()) {
                setUserData(docSnap.data());
            }
        });

        const logsQuery = query(collection(db, 'logs'), where('userId', '==', userId));
        const logsUnsub = onSnapshot(logsQuery, (snapshot) => {
            const logsData = snapshot.docs.map(d => d.data());
            setLogs(logsData);
        });

        return () => {
            userUnsub();
            logsUnsub();
        };
    }, [userId]);

    const stats = useMemo(() => {
        let totalReps = 0;
        let pushups = 0;
        let pullups = 0;
        let situps = 0;

        logs.forEach(log => {
            totalReps += log.reps;
            if (log.exerciseType === 'PUSH_UPS') pushups += log.reps;
            if (log.exerciseType === 'PULL_UPS') pullups += log.reps;
            if (log.exerciseType === 'SIT_UPS') situps += log.reps;
        });

        return {
            totalReps,
            workouts: logs.length,
            pushups,
            pullups,
            situps,
            activeMins: Math.floor(logs.length * 1.5),
            kcal: Math.floor(totalReps * 1.2),
        };
    }, [logs]);

    const handleSignOut = () => {
        localStorage.clear();
        navigate('/');
    };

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

            <main className="pt-24 pb-44 px-6 max-w-2xl mx-auto space-y-6">
                {/* Profile Identity */}
                <section className="bg-surface-container-low rounded-3xl p-8 relative overflow-hidden flex items-center shadow-xl">
                    <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>
                    <div className="w-20 h-20 rounded-full bg-surface-variant overflow-hidden mr-6 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                        <img
                            alt="User Profile"
                            className="w-full h-full object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZyRur7V7FSJkG_cpjifTcBH4sL7SFIX8h_0Huw6IXQ9OExkvhNwroKQaPz1y1BF83qrvlduy3GZ_tkPMwbee9rihYhp0YK_pod2uxTdlPZbH_rzJnFrcxMEgb4gPeXYCn_9BUC_RvDW17oHOtkIPgQDP9Hm72xEQ5x5czDF4wGWbmGO79q1LSjnjXGN3gvtZDq8zgU8SMOcINVuey6Ny3WJVEYFNW3VXAW3iuvdAOSFcrtLPMyQ9XCfE8LxLhmdMLMSv-M1pm2RE"
                        />
                    </div>
                    <div>
                        <h2 className="font-headline text-3xl font-black uppercase text-on-surface">{userName}</h2>
                        <div className="flex gap-4 mt-2">
                            <span className="font-label text-xs text-on-surface-variant tracking-widest font-bold bg-surface-container-highest px-3 py-1 rounded-full uppercase">{userGender}</span>
                            <span className="font-label text-xs text-secondary tracking-widest font-bold bg-surface-container-highest px-3 py-1 rounded-full">LVL {Math.floor((userData.totalScore || 0) / 1000) + 1}</span>
                        </div>
                    </div>
                </section>

                {/* Global Metric Recap */}
                <section className="bg-surface-container-high rounded-[2rem] p-8 shadow-2xl relative">
                    <h3 className="font-headline text-xs text-on-surface-variant tracking-[0.2em] uppercase mb-6 flex items-center justify-between">
                        LIFETIME FLOW <span className="material-symbols-outlined text-sm">donut_large</span>
                    </h3>
                    <div className="flex justify-between items-end">
                        <div>
                            <span className="text-6xl font-black font-headline text-primary tracking-tighter mr-2">{userData.totalScore?.toLocaleString() || '0'}</span>
                            <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">PTS</span>
                        </div>
                        <div className="text-right">
                            <span className="text-3xl font-black font-headline text-on-surface leading-none">{stats.workouts}</span>
                            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">SESSIONS</p>
                        </div>
                    </div>
                </section>

                {/* Breakdown Bento Box */}
                <section className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-container-low p-6 rounded-3xl border-t-4 border-secondary group hover:bg-surface-container-high transition-colors">
                        <span className="material-symbols-outlined text-secondary text-2xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                        <div className="text-3xl font-black font-headline text-on-surface">{stats.kcal.toLocaleString()}</div>
                        <div className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mt-1">LIFETIME KCAL</div>
                    </div>

                    <div className="bg-surface-container-low p-6 rounded-3xl border-t-4 border-primary group hover:bg-surface-container-high transition-colors">
                        <span className="material-symbols-outlined text-primary text-2xl mb-2">av_timer</span>
                        <div className="text-3xl font-black font-headline text-on-surface">{stats.activeMins}</div>
                        <div className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mt-1">ACTIVE MINS</div>
                    </div>

                    <div className="bg-surface-container-low p-6 rounded-3xl border-t-4 border-amber-600 group hover:bg-surface-container-high transition-colors">
                        <span className="material-symbols-outlined text-amber-600 text-2xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>fitness_center</span>
                        <div className="text-2xl font-black font-headline text-on-surface">{stats.pushups.toLocaleString()}</div>
                        <div className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mt-1">PUSH-UPS</div>
                    </div>

                    <div className="bg-surface-container-low p-6 rounded-3xl border-t-4 border-teal-500 group hover:bg-surface-container-high transition-colors">
                        <span className="material-symbols-outlined text-teal-500 text-2xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>exercise</span>
                        <div className="text-2xl font-black font-headline text-on-surface">{stats.pullups.toLocaleString()}</div>
                        <div className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest mt-1">PULL-UPS</div>
                    </div>
                </section>

                {/* Administration */}
                <section className="pt-6 border-t border-outline-variant/10">
                    <button
                        onClick={handleSignOut}
                        className="w-full py-4 rounded-xl border border-error-dim text-error-dim font-headline font-bold text-xs tracking-widest uppercase hover:bg-error-dim hover:text-on-error transition-all flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined text-sm">logout</span>
                        DEAUTHORIZE ATHLETE
                    </button>
                </section>
            </main>

            <Navigation />
        </div>
    );
}
