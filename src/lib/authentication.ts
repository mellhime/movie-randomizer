import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import firebase from "firebase/compat/app";

import { toast } from "@lib";
import { auth } from "@lib";
import { IUser } from "@entities";
import { convertFirebaseUserToUser } from "@adapters";
import AuthError = firebase.auth.AuthError;

const handleAuthError = (error: AuthError) => {
  toast.error(error.message);
  throw error;
};

const signup = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => userCredential)
    .catch((error: AuthError) => {
      handleAuthError(error);
    });
};

const signin = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => userCredential)
    .catch((error: AuthError) => {
      handleAuthError(error);
    });
};

const signout = () => {
  return signOut(auth).catch((error: AuthError) => {
    handleAuthError(error);
  });
};

const subscribeToAuthChanges = (callback: (user: IUser | null) => void) => {
  return onAuthStateChanged(auth, (user) => {
    callback(user && convertFirebaseUserToUser(user));
  });
};

export { signin, signout, signup, subscribeToAuthChanges };
