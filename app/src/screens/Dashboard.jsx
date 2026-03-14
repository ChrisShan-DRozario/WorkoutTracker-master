import { useState, useEffect, useMemo } from 'react';
import Navigation from '../components/Navigation';
import { db } from '../firebase/config';
import { collection, addDoc, query, where, onSnapshot, doc, updateDoc, increment } from 'firebase/firestore';
import { EXERCISE_TYPES, calculateScore } from '../utils/fairPlayAlgo';

export default function Dashboard() {
    const [selectedExercise, setSelectedExercise] = useState(EXERCISE_TYPES.PUSH_UPS);
    const [repsInput, setRepsInput] = useState(0);
    const [dumbbellWeight, setDumbbellWeight] = useState(20);
    const [logs, setLogs] = useState([]);
    const [isLogging, setIsLogging] = useState(false);

    const userId = localStorage.getItem('kinetic_user_id');
    const userName = localStorage.getItem('kinetic_user_name') || 'ATHLETE';
    const userGender = localStorage.getItem('kinetic_user_gender') || 'MALE';
    const userAge = localStorage.getItem('kinetic_user_age') || 25; // Could be fetched from DB

    const dailyGoal = 3000;

    useEffect(() => {
        if (!userId) return;

        // Fetch user's logs for today
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);

        const q = query(
            collection(db, 'logs'),
            where('userId', '==', userId),
            // In a real app we'd add where('createdAt', '>=', startOfToday.toISOString())
            // But omitting to keep it simpler and ensure data shows immediately. 
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            // Filter manually just in case
            const todaysLogs = docs.filter(d => new Date(d.createdAt) >= startOfToday);
            setLogs(todaysLogs);
        });

        return () => unsubscribe();
    }, [userId]);

    const stats = useMemo(() => {
        let totalScore = 0;
        let pushReps = 0;
        let activeTime = 0; // Simulated
        let kcal = 0; // Simulated

        logs.forEach(log => {
            totalScore += log.score;
            if (log.exerciseType === EXERCISE_TYPES.PUSH_UPS) pushReps += log.reps;
            activeTime += 1.5; // add 1.5 mins per log
            kcal += (log.reps * 1.2); // approx
        });

        return {
            totalScore,
            progressPct: Math.min((totalScore / dailyGoal) * 100, 100),
            activeMins: Math.floor(activeTime),
            kcal: Math.floor(kcal)
        };
    }, [logs]);

    const handleLogReps = async () => {
        if (repsInput <= 0) return;
        setIsLogging(true);

        const score = calculateScore(repsInput, selectedExercise, userGender, dumbbellWeight);

        try {
            await addDoc(collection(db, 'logs'), {
                userId,
                userName,
                userGender,
                exerciseType: selectedExercise,
                reps: repsInput,
                score,
                createdAt: new Date().toISOString()
            });
            // Update global user total score for the leaderboard
            const userRef = doc(db, 'users', userId);
            await updateDoc(userRef, {
                totalScore: increment(score)
            });
            setRepsInput(0);
        } catch (e) {
            console.error(e);
            alert("Error saving log.");
        }
        setIsLogging(false);
    };

    const getExerciseIcon = (type) => {
        switch (type) {
            case EXERCISE_TYPES.PUSH_UPS: return 'fitness_center';
            case EXERCISE_TYPES.PULL_UPS: return 'exercise';
            case EXERCISE_TYPES.SIT_UPS: return 'accessibility_new';
            case EXERCISE_TYPES.DUMBBELLS: return 'handyman';
            default: return 'fitness_center';
        }
    };

    const exerciseOptions = [
        { type: EXERCISE_TYPES.PUSH_UPS, label: 'PUSH' },
        { type: EXERCISE_TYPES.PULL_UPS, label: 'PULL' },
        { type: EXERCISE_TYPES.SIT_UPS, label: 'CORE' },
        { type: EXERCISE_TYPES.DUMBBELLS, label: 'LOAD' },
    ];

    return (
        <div className="bg-background text-on-surface min-h-screen pb-32 font-body overflow-x-hidden">
            <header className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-xl bg-gradient-to-b from-[#131313] to-transparent shadow-[0_4px_24px_rgba(0,240,255,0.15)] flex justify-between items-center px-6 h-20">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/30">
                        <img
                            alt="User Profile"
                            className="w-full h-full object-cover"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZyRur7V7FSJkG_cpjifTcBH4sL7SFIX8h_0Huw6IXQ9OExkvhNwroKQaPz1y1BF83qrvlduy3GZ_tkPMwbee9rihYhp0YK_pod2uxTdlPZbH_rzJnFrcxMEgb4gPeXYCn_9BUC_RvDW17oHOtkIPgQDP9Hm72xEQ5x5czDF4wGWbmGO79q1LSjnjXGN3gvtZDq8zgU8SMOcINVuey6Ny3WJVEYFNW3VXAW3iuvdAOSFcrtLPMyQ9XCfE8LxLhmdMLMSv-M1pm2RE"
                        />
                    </div>
                </div>
                <h1 className="text-2xl font-black italic tracking-tighter text-[#00F0FF] font-['Space_Grotesk'] uppercase">KINETIC</h1>
                <button className="text-[#00F0FF] transition-colors active:scale-95 duration-200">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
            </header>

            <main className="pt-24 px-6 space-y-8 max-w-lg mx-auto">
                {/* Daily Progress Section */}
                <section className="relative flex flex-col items-center justify-center py-6">
                    <div className="relative w-64 h-64">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                            <circle className="text-surface-container-highest" cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeWidth="8"></circle>
                            {/* Progress Gradient Path */}
                            <circle
                                className="kinetic-ring"
                                cx="50"
                                cy="50"
                                fill="none"
                                r="45"
                                stroke="url(#kineticGradient)"
                                strokeLinecap="round"
                                strokeWidth="8"
                                style={{ strokeDashoffset: `${283 - ((283 * stats.progressPct) / 100)}` }}
                            ></circle>
                            <defs>
                                <linearGradient id="kineticGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                                    <stop offset="0%" stopColor="#ff7439"></stop>
                                    <stop offset="100%" stopColor="#8ff5ff"></stop>
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-5xl font-black headline tracking-tighter">
                                {Math.floor(stats.progressPct)}<span className="text-primary text-2xl">%</span>
                            </span>
                            <span className="text-on-surface-variant text-xs font-bold tracking-widest uppercase">Daily Goal</span>
                        </div>
                    </div>
                    <div className="mt-6 text-center">
                        <h2 className="headline text-2xl font-bold uppercase italic leading-tight">Crushing The Flow</h2>
                        <p className="text-on-surface-variant text-sm mt-1">{stats.totalScore.toLocaleString()} / {dailyGoal.toLocaleString()} Points Target</p>
                    </div>
                </section>

                {/* Exercise Selector */}
                <section className="grid grid-cols-4 gap-3">
                    {exerciseOptions.map(opt => {
                        const isSelected = selectedExercise === opt.type;
                        return (
                            <button
                                key={opt.type}
                                onClick={() => setSelectedExercise(opt.type)}
                                className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all ${isSelected ? 'bg-primary-container text-on-primary-container shadow-[0_0_15px_rgba(143,245,255,0.3)]' : 'bg-surface-container-high text-on-surface-variant hover:text-primary'}`}
                            >
                                <span className="material-symbols-outlined mb-2" style={isSelected ? { fontVariationSettings: "'FILL' 1" } : {}}>
                                    {getExerciseIcon(opt.type)}
                                </span>
                                <span className="font-bold text-[10px] tracking-tighter">{opt.label}</span>
                            </button>
                        )
                    })}
                </section>

                {/* Log Your Reps Card */}
                <section className="bg-surface-container-low rounded-[2rem] p-8 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="material-symbols-outlined text-8xl">add_task</span>
                    </div>
                    <div className="relative z-10">
                        <h3 className="headline text-on-surface-variant text-xs font-bold tracking-[0.2em] uppercase mb-8">
                            Current Session: {selectedExercise.split('_').join(' ')}
                        </h3>

                        {selectedExercise === EXERCISE_TYPES.DUMBBELLS && (
                            <div className="mb-6 flex flex-col items-center">
                                <span className="text-secondary font-bold tracking-widest text-[10px] uppercase block mb-2">Weight Per Dumbbell (kg)</span>
                                <div className="flex items-center gap-4 bg-surface-container-highest rounded-full px-4 py-2 border border-outline-variant/30">
                                    <button
                                        onClick={() => setDumbbellWeight(Math.max(1, dumbbellWeight - 1))}
                                        className="text-on-surface p-1 active:scale-95 text-xl"
                                    >-</button>
                                    <span className="font-headline font-black text-2xl w-12 text-center text-primary">{dumbbellWeight}</span>
                                    <button
                                        onClick={() => setDumbbellWeight(dumbbellWeight + 1)}
                                        className="text-on-surface p-1 active:scale-95 text-xl"
                                    >+</button>
                                </div>
                            </div>
                        )}

                        <div className="flex items-center justify-between mb-10 gap-2">
                            <button
                                onClick={() => setRepsInput(Math.max(0, repsInput - 1))}
                                className="w-16 h-16 rounded-full bg-surface-container-highest flex-shrink-0 text-secondary flex items-center justify-center active:scale-90 transition-transform"
                            >
                                <span className="material-symbols-outlined text-4xl">remove</span>
                            </button>
                            <div className="text-center">
                                <input
                                    type="number"
                                    value={repsInput}
                                    onChange={(e) => setRepsInput(Number(e.target.value))}
                                    className="text-6xl sm:text-8xl w-full max-w-[120px] bg-transparent font-black headline tracking-tighter block leading-none text-center border-none focus:ring-0 text-on-surface p-0"
                                />
                                <span className="text-primary font-bold tracking-widest text-xs uppercase block mt-2">Reps</span>
                            </div>
                            <button
                                onClick={() => setRepsInput(repsInput + 1)}
                                className="w-16 h-16 rounded-full flex-shrink-0 bg-primary text-on-primary flex items-center justify-center shadow-[0_0_20px_rgba(143,245,255,0.4)] active:scale-90 transition-transform"
                            >
                                <span className="material-symbols-outlined text-4xl">add</span>
                            </button>
                        </div>
                        <button
                            onClick={handleLogReps}
                            disabled={isLogging || repsInput <= 0}
                            className={`w-full h-16 rounded-full font-black headline tracking-widest uppercase flex items-center justify-center gap-3 transition-all ${repsInput > 0 ? 'bg-gradient-to-r from-primary to-primary-container text-on-primary hover:scale-[1.02] active:scale-95 shadow-[0_8px_32px_rgba(0,240,255,0.3)]' : 'bg-surface-variant text-on-surface-variant'
                                }`}
                        >
                            {isLogging ? 'LOGGING...' : 'LOG REPS'}
                            <span className="material-symbols-outlined">bolt</span>
                        </button>
                    </div>
                </section>

                {/* Secondary Stats Bento */}
                <section className="grid grid-cols-2 gap-4">
                    <div className="bg-surface-container-high p-6 rounded-3xl border-l-4 border-secondary">
                        <span className="text-secondary material-symbols-outlined text-3xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                        <div className="text-2xl font-black headline">{stats.kcal}</div>
                        <div className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">Kcal Burnt</div>
                    </div>
                    <div className="bg-surface-container-high p-6 rounded-3xl border-l-4 border-primary">
                        <span className="text-primary material-symbols-outlined text-3xl mb-2">timer</span>
                        <div className="text-2xl font-black headline">{stats.activeMins}:00</div>
                        <div className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">Active Time</div>
                    </div>
                </section>
            </main>

            <Navigation />
        </div>
    );
}
