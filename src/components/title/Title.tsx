import { useLocation } from "react-router";
import { TypographyH2 } from "../ui/typography";

export const Title = ({ text }: { text: string }) => {
  const pathName = useLocation().pathname;

  const pathNameArray = pathName.split("/")[1];

  if (pathName.includes("solicitudes")) {
    return (
      <div className="flex gap-2">
        <TypographyH2 className="capitalize" text={`${pathNameArray} /`} />
        <span className="text-muted-foreground text-3xl">{text}</span>
      </div>
    );
  }

  return <TypographyH2 className="capitalize" text={pathName === "/" ? "Inicio" : ""} />;
};
