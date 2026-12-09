import Image from "next/image";
import { Fragment } from "react";
import { siteConfig, siteLogo } from "@/data/site";

export function BrandCopy({ children, sizes = "96px" }: { children: string; sizes?: string }) {
  return children.split(siteConfig.name).map((text, index) => (
    <Fragment key={index}>
      {index > 0 && (
        <Image
          {...siteLogo}
          alt={siteConfig.name}
          sizes={sizes}
          className="inline-block h-[0.72em] w-auto align-[-0.025em]"
        />
      )}
      {text}
    </Fragment>
  ));
}
