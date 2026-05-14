import { useState } from "react";
import { AlertCircle, CheckCircle, Loader2, Phone, X } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { initiateCall } from "../services/vapi.service";
import { vapiFormContent } from "../data/content";

interface CallPopupProps {
  open: boolean;
  onClose: () => void;
}

type CallStatus = "form" | "calling" | "done" | "error";

export default function CallPopup({ open, onClose }: CallPopupProps) {
  const { user } = useAuth();
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState<CallStatus>("form");

  const handleSubmit = async (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!phone || !course || !topic) {
      toast.error("Please fill in all fields");
      return;
    }

    setStatus("calling");
    try {
      await initiateCall({ phone, course, topic });
      setStatus("done");
      toast.success("Enquiry submitted");
    } catch {
      setStatus("error");
      toast.error("Failed to submit enquiry");
    }
  };

  const reset = () => {
    setStatus("form");
    setPhone("");
    setCourse("");
    setTopic("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-4">
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <button onClick={handleClose} className="absolute right-4 top-4 z-10 text-gray-400 transition-colors hover:text-gray-700">
          <X className="h-5 w-5" />
        </button>

        <div className="rounded-t-3xl bg-maroon px-6 py-5">
          <h3 className="font-heading text-2xl font-bold text-white">Admissions Enquiry</h3>
          <p className="mt-1 text-sm text-white/75">Create a callback request for program and admissions guidance.</p>
        </div>

        <div className="p-6">
          {status === "form" ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Your Name</label>
                <input
                  type="text"
                  value={user?.name || ""}
                  readOnly
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Phone Number *</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+91 9392 11 9392"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-maroon"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Interested Program *</label>
                <select
                  value={course}
                  onChange={(event) => setCourse(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-colors focus:border-maroon"
                >
                  <option value="">Select a program</option>
                  {vapiFormContent.courses.map((entry) => (
                    <option key={entry} value={entry}>{entry}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Topic *</label>
                <select
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition-colors focus:border-maroon"
                >
                  <option value="">Select a topic</option>
                  {vapiFormContent.topics.map((entry) => (
                    <option key={entry} value={entry}>{entry}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-maroon py-3 font-semibold text-white transition-colors hover:bg-maroon-dark"
              >
                Submit Enquiry
              </button>
            </form>
          ) : null}

          {status === "calling" ? (
            <div className="py-12 text-center">
              <Loader2 className="mx-auto mb-3 h-10 w-10 animate-spin text-maroon" />
              <h3 className="font-heading text-xl font-bold text-gray-900">Submitting your request...</h3>
              <p className="mt-2 text-sm text-gray-500">Please wait while we save your enquiry.</p>
            </div>
          ) : null}

          {status === "done" ? (
            <div className="py-12 text-center">
              <CheckCircle className="mx-auto mb-3 h-10 w-10 text-green-500" />
              <h3 className="font-heading text-xl font-bold text-gray-900">Enquiry saved</h3>
              <p className="mt-2 text-sm text-gray-500">A follow-up request has been stored for {phone}.</p>
              <button onClick={reset} className="mt-4 text-sm font-semibold text-maroon hover:underline">
                Create another enquiry
              </button>
            </div>
          ) : null}

          {status === "error" ? (
            <div className="py-12 text-center">
              <AlertCircle className="mx-auto mb-3 h-10 w-10 text-red-500" />
              <h3 className="font-heading text-xl font-bold text-gray-900">Unable to submit</h3>
              <p className="mt-2 text-sm text-gray-500">Please try again in a moment.</p>
              <button
                onClick={reset}
                className="mt-4 rounded-xl bg-maroon px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-maroon-dark"
              >
                Try Again
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
