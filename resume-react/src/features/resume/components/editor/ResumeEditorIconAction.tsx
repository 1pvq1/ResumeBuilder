import type { IconType } from "react-icons";
import { Link } from "react-router-dom";
import { classNames } from "../../../../shared/lib/classNames";

interface ResumeEditorIconActionProps {
  label: string;
  icon: IconType;
  to?: string;
  onClick?: () => void;
  active?: boolean;
  destructive?: boolean;
}

export function ResumeEditorIconAction({ label, icon: Icon, to, onClick, active, destructive }: ResumeEditorIconActionProps) {
  const className = classNames(
    "c-button",
    active ? "c-button--primary" : "c-button--secondary",
    "pg-resume-editor__icon-button",
    destructive ? "pg-resume-editor__icon-button--danger" : undefined,
  );

  return <span className="pg-resume-editor__tool-hint" data-tooltip={label}>
    {to
      ? <Link to={to} className={className} aria-label={label}><Icon aria-hidden="true" /></Link>
      : <button type="button" className={className} aria-label={label} aria-pressed={active} onClick={onClick}><Icon aria-hidden="true" /></button>}
  </span>;
}
