"use client";
import React from "react";

import Image from "next/image";
import Link from "next/link";

import _KlerosLogo from "@/assets/png/kleros-built-by.png";
import _RootstockLogo from "@/assets/png/rootstock-logo.png";

const Logo: React.FC = () => {
  return (
    <div className="flex items-center gap-4 md:ml-6">
      <Link href={"/"} className="flex items-center gap-4">
        <Image
          src={_RootstockLogo}
          alt="Rootstock logo"
          className="h-8 w-auto max-h-8 hover:brightness-105"
        />
        <Image
          src={_KlerosLogo}
          alt="Built by Kleros"
          className="h-6 w-auto max-h-6 hover:brightness-105"
        />
      </Link>
    </div>
  );
};

export default Logo;
