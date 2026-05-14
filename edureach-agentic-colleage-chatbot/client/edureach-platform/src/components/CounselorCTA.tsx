import { PhoneCall } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { collegeData } from "../data/collegeData";

interface CounselorCTAProps {
  onOpenCall: () => void;
}

export default function CounselorCTA({ onOpenCall }: CounselorCTAProps) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleClick = () => {
    if (user) {
      onOpenCall();
      return;
    }
    navigate("/login");
  };

  return (
    <section className="overflow-hidden bg-[linear-gradient(135deg,_#671724_0%,_#7B1E2B_45%,_#3f0e17_100%)] py-20">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-white/10 bg-white/5 px-6 py-10 text-center shadow-2xl shadow-black/10 backdrop-blur md:px-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-amber-300">
          Admissions Support
        </p>
        <h2 className="font-heading text-3xl font-bold leading-tight text-white md:text-5xl">
          Need help with admissions, hostel, placements, or contact details?
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/80">
          The assistant uses official Sphoorthy Engineering College information. For one-to-one follow-up,
          you can create an enquiry and keep the official admissions contacts handy.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={handleClick}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-lg font-semibold text-maroon transition-colors hover:bg-amber-300 hover:text-maroon-dark"
          >
            <PhoneCall className="h-5 w-5" />
            Request Callback
          </button>
          <a
            href={`mailto:${collegeData.contact.email}`}
            className="inline-flex items-center rounded-xl border border-white/20 px-7 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/10"
          >
            Email Admissions
          </a>
        </div>
      </div>
    </section>
  );
}
