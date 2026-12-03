import type { User } from "firebase/auth";

import { IUser } from "@entities";

const convertFirebaseUserToUser = (user: User): IUser => ({
  uid: user.uid,
});

export { convertFirebaseUserToUser };
