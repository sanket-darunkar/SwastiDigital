const CLIENTS = [
  { name: "DCM Maharashtra – Eknath Shinde", image: "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615812/155962521_98f4522e-3f6b-4677-82ac-fcf8ae941b38.jpg_iddta3.jpg" },
  { name: "Techfest IIT Bombay", image: "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615368/Logo_techfest_ywjzri_oqolub.jpg" },
  { name: "Babulal Ice Cream", image: "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770616993/babulal_icecream_logo_for_display_1_1_f0s9cg_zia4oc_1_tfgrju.png" },
  { name: "Priyadarshini College of Engineering", image: "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615778/WhatsApp_Image_2026-02-06_at_9.58.03_PM_ptee5o.jpg" },
  { name: "Mukesh Jiwtode – Personal Brand", image: "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615418/DSC09109_1_1_sw3nbo_iyvzdm.jpg" },
  { name: "Junghare Opticals", image: "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615355/junghare_opticals_d5a06x_r2ic7c.png" },
];

export default function ClientsSection() {
  // Double for seamless marquee
  const doubled = [...CLIENTS, ...CLIENTS];

  return (
    <section
      className="py-12 border-y border-white/[0.06] overflow-hidden"
      aria-label="Clients we've worked with"
    >
      <div className="container-site mb-7">
        <p className="text-eyebrow text-center text-white/25">
          Brands We've Worked With
        </p>
      </div>

      <div
        className="flex gap-10 items-center w-max"
        style={{ animation: "marqueeScroll 30s linear infinite" }}
        aria-hidden="true"
      >
        {doubled.map((client, i) => (
          <div
            key={i}
            className="flex items-center gap-3 shrink-0 px-6 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02]"
          >
            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
              <img
                src={client.image}
                alt={client.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <span className="text-xs font-semibold text-white/35 whitespace-nowrap">
              {client.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
