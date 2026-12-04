import { FC, ReactNode } from "react";

interface IProps {
  content?: ReactNode;
}

const RightHeaderPart: FC<IProps> = ({ content }) => {
  return <div className="flex gap-2">{content}</div>;
};

export { RightHeaderPart };
