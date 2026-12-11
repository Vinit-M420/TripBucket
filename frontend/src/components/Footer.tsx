import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="dotted-green px-5 pb-8 pt-20 text-center">
    <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">Start with one place you’ve always wanted to see</h2>
    <Link to="/signup" className="btn btn-light mt-8">Create Your Bucket List</Link>
    <p className="mt-20 flex items-center justify-center gap-1.5 text-green-100">
      Made with <Heart className="size-4 fill-current" role="img" aria-label="love" /> by Vinit
    </p>
  </footer>
);

export default Footer;
