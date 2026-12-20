import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Github, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { CORETHER_DATA } from '../data/corether';
import Silk from './reactbits/Silk';
import StarBorder from './reactbits/StarBorder';
import AnimatedContent from './reactbits/AnimatedContent';

interface FormState {
  name: string;
  email: string;
  specialty: string;
  message: string;
}

const ContactSection: React.FC = () => {
  const { company, specialties } = CORETHER_DATA;
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    specialty: specialties[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) next.name = 'Indica el teu nom o empresa.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Introdueix un correu electrònic vàlid.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Escriu almenys 10 caràcters explicant la teva consulta.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contacte"
      className="relative overflow-hidden py-24 sm:py-28 border-t border-[#7DD3FC]/10"
    >
      {/* React Bits Silk WebGL flowing folds backdrop */}
      <Silk
        speed={0.42}
        scale={1.35}
        color="#0EA5E9"
        secondaryColor="#5EEAD4"
        noiseIntensity={0.85}
        rotation={0.22}
        className="absolute inset-0 z-0 opacity-60"
      />

      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#050A14] via-transparent to-[#050A14]/90"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Corporate Info */}
          <AnimatedContent className="space-y-6 lg:col-span-5">
            <span className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#38BDF8]">
              05 // CONTACTE
            </span>
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#F0F9FF] sm:text-4xl lg:text-[44px]">
              Impulsem el teu projecte junts?
            </h2>
            <p className="text-base leading-relaxed text-[#94A3B8]">
              Explica&apos;ns què necessita la teva empresa i l&apos;equip de Corether et respondrà en menys de 24 hores laborables.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl glass-panel p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
                <div>
                  <div className="font-mono-tech text-[11px] text-[#5EEAD4]">UBICACIÓ</div>
                  <div className="mt-0.5 text-sm text-[#F0F9FF]">{company.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl glass-panel p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
                <div>
                  <div className="font-mono-tech text-[11px] text-[#38BDF8]">TELÈFON I CORREU</div>
                  <div className="mt-0.5 text-sm text-[#F0F9FF]">
                    {company.phone} ·{' '}
                    <a href={`mailto:${company.email}`} className="underline decoration-[#38BDF8]/50 hover:text-[#5EEAD4]">
                      {company.email}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={company.githubRepoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3.5 rounded-2xl glass-panel p-4 transition-colors hover:border-[#38BDF8]/45"
              >
                <Github className="mt-0.5 h-5 w-5 shrink-0 text-[#818CF8]" />
                <div>
                  <div className="font-mono-tech text-[11px] text-[#818CF8]">REPOSITORI GITHUB</div>
                  <div className="mt-0.5 text-sm text-[#F0F9FF] break-all">{company.githubRepoUrl}</div>
                </div>
              </a>
            </div>
          </AnimatedContent>

          {/* Right Interactive Contact Form */}
          <AnimatedContent delay={0.12} className="lg:col-span-7">
            <div className="rounded-3xl glass-panel-active p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#5EEAD4]/50 bg-[#5EEAD4]/15 text-[#5EEAD4] shadow-[0_0_32px_rgba(94,234,212,0.3)]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-[#F0F9FF]">
                      Missatge enviat amb èxit!
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-[#94A3B8]">
                      Gràcies, <span className="text-[#F0F9FF] font-semibold">{form.name}</span>. Hem rebut la teva consulta sobre{' '}
                      <span className="text-[#38BDF8]">{form.specialty}</span> i ens posarem en contacte a{' '}
                      <span className="text-[#5EEAD4]">{form.email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: '', email: '', specialty: specialties[0].title, message: '' });
                      }}
                      className="mt-6 rounded-full border border-[#38BDF8]/40 px-5 py-2 font-mono-tech text-xs text-[#38BDF8] hover:bg-[#38BDF8]/15 cursor-pointer"
                    >
                      Enviar una altra consulta
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="cf-name" className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8]">
                          Nom i empresa
                        </label>
                        <input
                          id="cf-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Jordi Puig · TecManresa SL"
                          className={`mt-2 w-full rounded-xl border bg-[#0B1424]/90 px-4 py-3 text-sm text-[#F0F9FF] placeholder-[#64748B] outline-none transition-all focus:border-[#38BDF8] focus:shadow-[0_0_20px_rgba(56,189,248,0.2)] ${
                            errors.name ? 'border-rose-400/70' : 'border-[#7DD3FC]/15'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                            <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="cf-email" className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8]">
                          Correu electrònic
                        </label>
                        <input
                          id="cf-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="nom@empresa.cat"
                          className={`mt-2 w-full rounded-xl border bg-[#0B1424]/90 px-4 py-3 text-sm text-[#F0F9FF] placeholder-[#64748B] outline-none transition-all focus:border-[#38BDF8] focus:shadow-[0_0_20px_rgba(56,189,248,0.2)] ${
                            errors.email ? 'border-rose-400/70' : 'border-[#7DD3FC]/15'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                            <AlertCircle className="h-3.5 w-3.5" /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="cf-spec" className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8]">
                        Especialitat d&apos;interès
                      </label>
                      <select
                        id="cf-spec"
                        value={form.specialty}
                        onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                        className="mt-2 w-full rounded-xl border border-[#7DD3FC]/15 bg-[#0B1424]/90 px-4 py-3 text-sm text-[#F0F9FF] outline-none transition-all focus:border-[#38BDF8]"
                      >
                        {specialties.map((s) => (
                          <option key={s.id} value={s.title} className="bg-[#0B1424] text-[#F0F9FF]">
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="cf-msg" className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#94A3B8]">
                        Missatge / Consulta
                      </label>
                      <textarea
                        id="cf-msg"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Explica'ns en quina de les 4 especialitats et podem ajudar..."
                        className={`mt-2 w-full resize-none rounded-xl border bg-[#0B1424]/90 px-4 py-3 text-sm text-[#F0F9FF] placeholder-[#64748B] outline-none transition-all focus:border-[#38BDF8] focus:shadow-[0_0_20px_rgba(56,189,248,0.2)] ${
                          errors.message ? 'border-rose-400/70' : 'border-[#7DD3FC]/15'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5" /> {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <StarBorder
                        as="button"
                        type="submit"
                        color="#5EEAD4"
                        speed="4.2s"
                        className="w-full"
                        innerClassName="w-full bg-[#38BDF8] px-7 py-3.5 text-sm font-semibold text-[#050A14] shadow-[0_8px_30px_rgba(56,189,248,0.32)] group-hover:bg-[#5EEAD4]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Enviar missatge</span>
                      </StarBorder>
                    </div>

                    <p className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[#64748B]">
                      <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                      També ens pots escriure directament a {company.email}
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
