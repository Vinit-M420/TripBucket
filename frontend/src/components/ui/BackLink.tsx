import { Link } from "react-router-dom";
import { MemoizedLeft } from "../../assets/left";

const BackLink = ({ to, label, light = false }: { to: string; label: string; light?: boolean }) => (
  <Link to={to} aria-label={label} title={label} className={`btn shrink-0 ${light ? "btn-light" : "btn-primary"}`}>
    <MemoizedLeft />
  </Link>
);

export default BackLink;
