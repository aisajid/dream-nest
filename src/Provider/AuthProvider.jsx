
import { useEffect, useState } from 'react';
import AuthContext from './AuthContext';
import { createUserWithEmailAndPassword, EmailAuthProvider, getAuth, onAuthStateChanged, reauthenticateWithCredential, signInWithEmailAndPassword, signInWithPopup, signOut, updateEmail, updatePassword, updateProfile } from "firebase/auth";
import app from '../firebase/firebase';
import { GoogleAuthProvider } from "firebase/auth";
import { FacebookAuthProvider } from "firebase/auth";


const auth = getAuth(app);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const googleProvider = new GoogleAuthProvider();
    const facebookProvider = new FacebookAuthProvider();
    
    const handleCreate = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const singInWithGoogle =()=>{
        return signInWithPopup(auth, googleProvider);
    }
    const singInWithFacebook =()=>{
        return signInWithPopup(auth, facebookProvider);
    }
    const handleProfileUpdate = (name, photo) => {
        return updateProfile(auth.currentUser, {
            displayName: name, photoURL: photo
        })
    }

    const handleUpdateEmail =(email)=>{
        return updateEmail(auth.currentUser, email);
    }
    const handleUpdatePassWord =(password)=>{
        return updatePassword(auth.currentUser, password);
    }

    const handleLogin = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    const handleLogOut = () => {
        setLoading(true);
        return signOut(auth);
    }

    const handleReauthenticate = (currentPassword) => {

        const user = auth.currentUser;
        const credential = EmailAuthProvider.credential( user.email, currentPassword);
        return reauthenticateWithCredential(user, credential);
    };

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setLoading(false);
            setUser(currentUser);
            console.log("currentUser is set: ", currentUser);
        })
        return () => {
            unsubscribe();
        };
    }, [])


    const authInfo = {
        user,
        loading,
        handleCreate,
        handleLogin,
        handleLogOut,
        handleProfileUpdate,
        singInWithGoogle,
        handleUpdateEmail,
        handleUpdatePassWord,
        handleReauthenticate,
        singInWithFacebook

    }
    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;