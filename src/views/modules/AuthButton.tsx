import { FC } from "react";

import { Button } from "primereact/button";

import { signout, texts } from "@lib";
import { IUser } from "@entities";

interface IProps {
  currentUser: IUser | null;
  onSignIn: () => void;
}

const AuthButton: FC<IProps> = ({ currentUser, onSignIn }) => {
  const label = currentUser ? texts.app.signOut : texts.app.signIn;

  return (
    <Button
      className="p-button-secondary mb-2 md:mb-0"
      label={label}
      type="button"
      onClick={currentUser ? signout : onSignIn}
    />
  );
};

export { AuthButton };
