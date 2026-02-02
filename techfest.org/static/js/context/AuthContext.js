// context/AuthContext.js
import React, {
    createContext,
    useContext,
    useEffect,
    useState
} from 'react';
import {
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from 'firebase/auth';
import {
    auth
} from '../firebase';

const AuthContext = createContext();

export const AuthContextProvider = ({
    children
}) => {
    const [user, setUser] = useState(null);

    const googleSignIn = () => {
        const provider = new GoogleAuthProvider();
        return signInWithPopup(auth, provider);
    };

    const logOut = () => signOut(auth);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
        });
        return () => unsubscribe();
    }, []);

    return ( <
        AuthContext.Provider value = {
            {
                user,
                googleSignIn,
                logOut
            }
        } > {
            children
        } <
        /AuthContext.Provider>
    );
};

export const UserAuth = () => useContext(AuthContext);