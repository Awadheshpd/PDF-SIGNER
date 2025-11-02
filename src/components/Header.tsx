import React from "react";

type Props = {
  title?: string;
  subtitle?: string;
};

const Header: React.FC<Props> = ({ title = "Mobile PDF Signer", subtitle }) => {
  return (
    <header className="flex items-center justify-between mb-4">
      <h1 className="text-lg sm:text-xl font-semibold">{title}</h1>
      {subtitle ? <div className="text-sm text-gray-500">{subtitle}</div> : null}
    </header>
  );
};

export default Header;
