import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function Onboarding() {
    const navigate = useNavigate();
    const [isLoginMode, setIsLoginMode] = useState(false);
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('MALE');
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        // If already logged in, skip onboarding
        if (localStorage.getItem('kinetic_user_id')) {
            navigate('/dashboard');
        }
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        if (!name || !password) {
            setErrorMsg("Name and Password are required.");
            return;
        }

        setLoading(true);

        try {
            if (isLoginMode) {
                // Handle Login
                const usersRef = collection(db, 'users');
                const q = query(usersRef, where('name', '==', name), where('password', '==', password));
                const querySnapshot = await getDocs(q);

                if (querySnapshot.empty) {
                    setErrorMsg("Invalid Name or Password.");
                    setLoading(false);
                    return;
                }

                const docSnap = querySnapshot.docs[0];
                const userData = docSnap.data();

                localStorage.setItem('kinetic_user_id', docSnap.id);
                localStorage.setItem('kinetic_user_name', userData.name);
                localStorage.setItem('kinetic_user_gender', userData.gender);
                localStorage.setItem('kinetic_user_age', userData.age || '25');
                navigate('/dashboard');
            } else {
                // Handle Register
                if (!age) {
                    setErrorMsg("Age is required to build your profile.");
                    setLoading(false);
                    return;
                }

                // Check if name is taken
                const usersRef = collection(db, 'users');
                const checkQ = query(usersRef, where('name', '==', name));
                const checkSnap = await getDocs(checkQ);
                if (!checkSnap.empty) {
                    setErrorMsg("Name is already taken. Please choose another or Login.");
                    setLoading(false);
                    return;
                }

                const docRef = await addDoc(collection(db, 'users'), {
                    name,
                    password,
                    age: Number(age),
                    gender,
                    totalScore: 0,
                    createdAt: new Date().toISOString()
                });
                localStorage.setItem('kinetic_user_id', docRef.id);
                localStorage.setItem('kinetic_user_name', name);
                localStorage.setItem('kinetic_user_gender', gender);
                localStorage.setItem('kinetic_user_age', String(age));
                navigate('/dashboard');
            }
        } catch (error) {
            console.error("Error processing auth: ", error);
            setErrorMsg("Failed database operation. Check connectivity.");
        }
        setLoading(false);
    };

    return (
        <div className="bg-background text-on-background font-body min-h-screen overflow-x-hidden relative">
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background z-10"></div>
                <img
                    alt="Workout Energy"
                    className="w-full h-full object-cover opacity-60"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvSeG1eBwpiYJ_4M7_Q47Aze4vYvI6AH5ZPnrcEEU7OaXd66T1FXy1LLaaDedCabm-4aNqnVTQCRToVEq0icu05zQNgTGVHizBXmBUIKh3A99J4Reg_857tJU7jaqUS832URtjla9GJ94FCl-ecLVl8eDfG7TS4e8AxhZgzxS-PulTpl0ljq0TEZhk7v66U1bsNPIIPrJLY2MgZ02usiGkwPeJzD3jXAvbKSLEBxJ2TQzV2RSTFm30CkNNFvOm7345NTMXAVXA5GY"
                />
            </div>

            <main className="relative z-20 min-h-screen flex flex-col items-center justify-center px-6 py-12 md:py-24 max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="font-headline text-5xl md:text-7xl font-black italic tracking-tighter text-primary drop-shadow-[0_0_15px_rgba(0,240,255,0.4)] mb-2">
                        KINETIC
                    </h1>
                    <p className="font-headline text-on-surface-variant tracking-[0.2em] text-xs font-bold uppercase">
                        Ignite Your Performance
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
                    <div className="md:col-span-12 flex flex-col gap-6 items-center">
                        <section className="kinetic-glass p-8 rounded-xl border border-outline-variant/20 shadow-2xl w-full max-w-md">
                            <div className="mb-8 flex justify-between items-center">
                                <div>
                                    <h2 className="font-headline text-3xl font-bold tracking-tight mb-2 uppercase">
                                        {isLoginMode ? 'Access Uplink' : 'Initial Calibration'}
                                    </h2>
                                    <div className="h-1 w-12 bg-primary rounded-full"></div>
                                </div>
                            </div>

                            {errorMsg && (
                                <div className="mb-6 p-4 bg-error-dim/20 border border-error-dim rounded-lg text-error-dim text-xs font-bold tracking-widest uppercase text-center">
                                    {errorMsg}
                                </div>
                            )}

                            <form className="space-y-6" onSubmit={handleSubmit}>
                                <div className="group border-b pb-6 border-outline-variant/20 space-y-4">
                                    <div>
                                        <label className="block font-headline text-[10px] font-bold tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Athlete Name</label>
                                        <div className="relative">
                                            <input
                                                required
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="w-full bg-surface-container-highest border-none rounded-lg p-4 font-headline font-bold text-primary placeholder:text-outline-variant transition-all focus:ring-1 focus:ring-primary"
                                                placeholder="ENTER REGISTERED NAME"
                                                type="text"
                                            />
                                            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant">fingerprint</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block font-headline text-[10px] font-bold tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Access Passcode</label>
                                        <div className="relative">
                                            <input
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="w-full bg-surface-container-highest border-none rounded-lg p-4 font-headline font-bold text-primary placeholder:text-outline-variant transition-all focus:ring-1 focus:ring-primary"
                                                placeholder="••••••••"
                                                type="password"
                                            />
                                            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline-variant">lock</span>
                                        </div>
                                    </div>
                                </div>

                                {!isLoginMode && (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="group">
                                            <label className="block font-headline text-[10px] font-bold tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Current Age</label>
                                            <input
                                                required={!isLoginMode}
                                                value={age}
                                                onChange={(e) => setAge(e.target.value)}
                                                className="w-full bg-surface-container-highest border-none rounded-lg p-4 font-headline font-bold text-primary placeholder:text-outline-variant focus:ring-1 focus:ring-primary uppercase"
                                                placeholder="25"
                                                type="number"
                                                min="10"
                                                max="100"
                                            />
                                        </div>

                                        <div className="group">
                                            <label className="block font-headline text-[10px] font-bold tracking-widest text-on-surface-variant uppercase mb-2 ml-1">Gender Class</label>
                                            <div className="flex bg-surface-container-highest p-1 rounded-lg h-[56px]">
                                                <button
                                                    onClick={() => setGender('MALE')}
                                                    type="button"
                                                    className={`flex-1 font-headline font-bold text-xs rounded-md transition-all active:scale-95 ${gender === 'MALE' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
                                                >
                                                    MALE
                                                </button>
                                                <button
                                                    onClick={() => setGender('FEMALE')}
                                                    type="button"
                                                    className={`flex-1 font-headline font-bold text-xs rounded-md transition-all active:scale-95 ${gender === 'FEMALE' ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'}`}
                                                >
                                                    FEMALE
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full mt-6 h-16 bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-black italic text-xl tracking-widest rounded-full shadow-[0_8px_32px_rgba(0,240,255,0.3)] hover:scale-[1.02] active:scale-95 transition-all uppercase flex justify-center items-center"
                                >
                                    {loading ? 'Processing...' : (isLoginMode ? 'Log In' : 'Initialize Profile')}
                                </button>
                            </form>

                            <div className="mt-8 text-center border-t border-outline-variant/20 pt-6">
                                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
                                    {isLoginMode ? "Need an identity?" : "Already Authorized?"}
                                </p>
                                <button
                                    onClick={() => { setIsLoginMode(p => !p); setErrorMsg(''); }}
                                    className="mt-2 text-primary font-bold tracking-widest border-b border-primary/50 hover:text-white transition-colors"
                                >
                                    {isLoginMode ? 'INITIALIZE NEW PROFILE' : 'ACCESS UPLINK NOW'}
                                </button>
                            </div>
                        </section>
                    </div>
                </div>

                <footer className="mt-12 text-center max-w-md">
                    <p className="text-[10px] text-on-surface-variant font-bold tracking-widest uppercase opacity-60">
                        By initializing, you agree to our performance protocols and biometric data processing. Secure your password.
                    </p>
                </footer>
            </main>

            <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-30 z-50"></div>
            <div className="fixed bottom-10 right-10 z-10 pointer-events-none opacity-20">
                <span className="material-symbols-outlined text-[120px] text-primary" style={{ fontVariationSettings: "'wght' 100" }}>settings_motion_mode</span>
            </div>
        </div>
    );
}
