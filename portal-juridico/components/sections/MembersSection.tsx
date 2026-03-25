import { MEMBERS } from "@/lib/data";

export function MembersSection() {
  return (
    <section id="miembros" className="border-t border-ink-600 py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="text-2xs text-copper font-semibold uppercase tracking-widest">El Estudio</span>
          <h2 className="font-serif text-3xl md:text-4xl text-sand font-bold mt-2 mb-4">
            Socios Fundadores
          </h2>
          <div className="copper-rule w-16 mx-auto" />
          <p className="text-sand-muted text-base mt-6 max-w-2xl mx-auto leading-relaxed">
            IURA fue fundado por dos abogados con amplia trayectoria en el ejercicio profesional peruano,
            unidos por el compromiso con la excelencia jurídica y el servicio al cliente.
          </p>
        </div>

        {/* Members grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {MEMBERS.map((member) => (
            <div
              key={member.id}
              className="bg-ink-900 border border-ink-600 rounded-sm overflow-hidden hover:border-copper-dark/50 transition-colors"
            >
              {/* Card header */}
              <div className="flex items-start gap-6 p-6 border-b border-ink-600">
                {/* Avatar placeholder */}
                <div className="w-20 h-20 rounded-sm bg-ink-700 border border-ink-500 flex items-center justify-center shrink-0">
                  <span className="font-serif text-2xl text-copper font-bold">
                    {member.name.split(" ").pop()?.charAt(0)}
                  </span>
                </div>
                <div className="min-w-0">
                  <span className="text-2xs text-copper font-semibold uppercase tracking-wider">
                    {member.title}
                  </span>
                  <h3 className="font-serif text-xl text-sand font-bold mt-1 mb-0.5">
                    {member.name}
                  </h3>
                  <p className="text-sand-muted text-sm">{member.role}</p>
                  {/* Areas */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {member.areas.map((area) => (
                      <span
                        key={area}
                        className="text-2xs bg-ink-700 border border-ink-500 text-sand-muted px-2 py-0.5 rounded-sm"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div className="p-6">
                <p className="text-sand-muted text-sm leading-relaxed mb-6">
                  {member.bio}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Education */}
                  <div>
                    <h4 className="text-sand text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="text-copper">◈</span> Formación
                    </h4>
                    <ul className="space-y-2">
                      {member.education.map((edu) => (
                        <li key={edu} className="text-xs text-sand-muted leading-snug flex gap-2">
                          <span className="text-copper mt-0.5 shrink-0">–</span>
                          {edu}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Memberships */}
                  <div>
                    <h4 className="text-sand text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-2">
                      <span className="text-copper">§</span> Membresías
                    </h4>
                    <ul className="space-y-2">
                      {member.memberships.map((m) => (
                        <li key={m} className="text-xs text-sand-muted leading-snug flex gap-2">
                          <span className="text-copper mt-0.5 shrink-0">–</span>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-sand-muted text-sm mt-10 max-w-xl mx-auto leading-relaxed">
          Nuestro equipo también cuenta con abogados asociados y especialistas en áreas complementarias
          para ofrecer un servicio integral a cada cliente.
        </p>
      </div>
    </section>
  );
}
