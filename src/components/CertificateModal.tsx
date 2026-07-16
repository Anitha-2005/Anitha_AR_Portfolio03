import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, FileText, Sparkles, Code, Zap, X, Calendar, Building } from "lucide-react";
import { Certification } from "../data";

interface CertificateModalProps {
  certificates: Certification[];
}

export default function CertificateModal({ certificates }: CertificateModalProps) {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const getIcon = (type: string) => {
    switch (type) {
      case "award":
        return <Award className="w-5 h-5 text-pink-400" />;
      case "paper":
        return <FileText className="w-5 h-5 text-cyan-400" />;
      case "code":
        return <Code className="w-5 h-5 text-purple-400" />;
      case "zap":
        return <Zap className="w-5 h-5 text-yellow-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div>
      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            onClick={() => setSelectedCert(cert)}
            className="glass-card cursor-pointer p-6 rounded-2xl flex flex-col justify-between border border-white/5 hover:border-purple-500/30 hover:glow-purple transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  {getIcon(cert.iconType)}
                </div>
                <span className="text-xs font-mono text-gray-500">{cert.year}</span>
              </div>
              <h3 className="font-display font-bold text-white text-base leading-snug group-hover:text-purple-400 transition-colors">
                {cert.title}
              </h3>
              <p className="text-gray-400 text-xs mt-2 font-medium flex items-center gap-1.5">
                <Building className="w-3.5 h-3.5 text-gray-500" />
                {cert.issuer}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs font-mono text-cyan-400">
              <span>View Credential Details</span>
              <span>→</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pop-up Overlay Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Dark background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Card Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg glass-card rounded-3xl p-6 md:p-8 border border-white/10 z-10 overflow-hidden"
            >
              {/* Accent glow background */}
              <div className="absolute -left-16 -top-16 w-48 h-48 rounded-full bg-purple-500/10 blur-3xl" />
              <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full bg-cyan-500/10 blur-3xl" />

              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Body */}
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getIcon(selectedCert.iconType)}
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                      Verified Credential
                    </span>
                    <h4 className="font-mono text-xs text-gray-400 flex items-center gap-1.5 mt-0.5">
                      <Calendar className="w-3.5 h-3.5" />
                      Class of {selectedCert.year}
                    </h4>
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-xl md:text-2xl text-white leading-tight mb-4">
                  {selectedCert.title}
                </h3>

                <div className="space-y-4 mb-6 font-sans">
                  <div>
                    <span className="text-xs font-mono text-gray-500 block uppercase tracking-wider mb-1">
                      Issuing Organization
                    </span>
                    <div className="flex items-center gap-2 text-gray-200 font-semibold text-sm">
                      <Building className="w-4 h-4 text-purple-400" />
                      {selectedCert.issuer}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-mono text-gray-500 block uppercase tracking-wider mb-1">
                      Summary & Highlights
                    </span>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {selectedCert.details}
                    </p>
                  </div>
                </div>

                {/* Verification Badge */}
                <div className="border-t border-white/5 pt-4 flex items-center justify-between text-xs text-gray-500 font-mono">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    Status: Active Record
                  </span>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="py-1.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-gray-300 hover:text-white transition-colors"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
