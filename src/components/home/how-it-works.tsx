import { Search, UserCheck, ThumbsUp } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Busque e compare",
    description:
      "Filtre por categoria, localização e score de confiança. Veja portfólio e histórico real.",
  },
  {
    icon: UserCheck,
    title: "Contrate com segurança",
    description:
      "Avaliações verificadas, preço transparente e profissionais com reputação pública.",
  },
  {
    icon: ThumbsUp,
    title: "Avalie após o serviço",
    description:
      "Sua avaliação verificada fortalece a comunidade e ajuda outros clientes.",
  },
];

export function HowItWorks() {
  return (
    <section className="px-4 py-12">
      <div className="container mx-auto max-w-3xl text-center">
        <h2 className="text-xl font-bold tracking-tight md:text-2xl">
          Como funciona
        </h2>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          Contratar um profissional confiável nunca foi tão simples
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="relative flex flex-col items-center">
              {index < steps.length - 1 && (
                <div className="absolute left-[calc(50%+2rem)] top-8 hidden h-px w-[calc(100%-4rem)] bg-border md:block" />
              )}
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 shadow-sm">
                <step.icon className="h-6 w-6" />
              </span>
              <span className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-600">
                Passo {index + 1}
              </span>
              <h3 className="font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
