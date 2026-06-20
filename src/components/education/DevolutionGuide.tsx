"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Landmark,
  Building2,
  ArrowUpDown,
  Users,
  HandCoins,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Responsibility {
  title: string;
  items: string[];
}

interface DevolutionData {
  nationalResponsibilities: Responsibility[];
  countyResponsibilities: Responsibility[];
  revenueFlow: { label: string; share: string; icon: LucideIcon }[];
  publicParticipation: {
    title: string;
    description: string;
  }[];
}

function resolveDevolutionData(): DevolutionData {
  return {
    nationalResponsibilities: [
      {
        title: "Defence & Security",
        items: [
          "National defence and Kenya Defence Forces",
          "National Police Service",
          "Prisons and correctional services",
          "National security policy and coordination",
        ],
      },
      {
        title: "Foreign Affairs",
        items: [
          "Foreign policy and diplomacy",
          "International treaties and agreements",
          "Embassies and consulates abroad",
          "Regional integration (EAC, AU)",
        ],
      },
      {
        title: "Economic Policy",
        items: [
          "National monetary policy and currency",
          "National taxation and revenue",
          "National economic planning and statistics",
          "Regulation of banking and financial services",
        ],
      },
      {
        title: "Education & Health Policy",
        items: [
          "University education and tertiary institutions",
          "National health policy and referral hospitals",
          "Education standards and curriculum",
          "National examination bodies",
        ],
      },
    ],
    countyResponsibilities: [
      {
        title: "County Health Services",
        items: [
          "County health facilities and pharmacies",
          "Ambulance and emergency services",
          "Promotion of primary health care",
          "Refuse removal and solid waste disposal",
        ],
      },
      {
        title: "County Infrastructure",
        items: [
          "County roads and street lighting",
          "Public road transport within the county",
          "Water and sanitation services",
          "County markets and trading centres",
        ],
      },
      {
        title: "Agriculture & Livestock",
        items: [
          "Crop and animal husbandry extension",
          "County abattoirs and livestock sale yards",
          "County agricultural land management",
          "Fisheries within county waters",
        ],
      },
      {
        title: "Local Services",
        items: [
          "Early childhood education and village polytechnics",
          "County cultural activities and libraries",
          "County parks, recreation, and sports",
          "Animal control and welfare",
        ],
      },
    ],
    revenueFlow: [
      {
        label: "Constituency Development Fund (CDF)",
        share: "2.5%",
        icon: Building2,
      },
      { label: "County Equitable Share", share: "15%+", icon: Landmark },
      { label: "National Government Budget", share: "82.5%", icon: Building2 },
    ],
    publicParticipation: [
      {
        title: "County Budget Forums",
        description:
          "Attend public budget hearings where county governments present proposed budgets. Citizens can give input on spending priorities for their ward.",
      },
      {
        title: "Public Barazas",
        description:
          "Regular community meetings convened by county officials, MCAs, and chiefs where residents discuss development needs and hold leaders accountable.",
      },
      {
        title: "County Integrated Development Plan (CIDP)",
        description:
          "Participate in the 5-year county planning process that determines development projects. Public input is legally required before approval.",
      },
      {
        title: "Social Audit Committees",
        description:
          "Join or form citizen groups that monitor county projects and spending. Report findings to the County Assembly's Public Accounts Committee.",
      },
    ],
  };
}

function ResponsibilityColumn({
  title,
  responsibilities,
  icon: Icon,
  accent,
}: {
  title: string;
  responsibilities: Responsibility[];
  icon: LucideIcon;
  accent: string;
}) {
  return (
    <div
      className={cn(
        "p-6 sm:p-8 relative",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
      )}
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${accent}20`, color: accent }}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-white">{title}</h3>
      </div>

      <div className="space-y-5">
        {responsibilities.map((section) => (
          <div key={section.title}>
            <h4 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-2">
              {section.title}
            </h4>
            <ul className="space-y-1.5">
              {section.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <span className="text-white/50">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function RevenueFlowSection({
  revenueFlow,
}: {
  revenueFlow: DevolutionData["revenueFlow"];
}) {
  return (
    <motion.div
      className={cn(
        "p-6 sm:p-8 mt-8",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
      )}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#C8A951]/20 text-[#C8A951]">
          <HandCoins className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-white">How Revenue Flows</h3>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
        {revenueFlow.map((item, i) => (
          <div key={item.label} className="flex-1 flex items-center gap-3">
            <div
              className={cn(
                "flex-1 p-4 rounded-xl text-center",
                "bg-white/[0.04] border border-white/[0.08]",
              )}
            >
              <item.icon className="h-5 w-5 text-[#C8A951] mx-auto mb-2" />
              <div className="text-2xl font-bold text-[#C8A951]">
                {item.share}
              </div>
              <div className="text-xs text-white/40 mt-1">{item.label}</div>
            </div>
            {i < revenueFlow.length - 1 && (
              <ArrowUpDown className="h-5 w-5 text-white/20 shrink-0 hidden sm:block" />
            )}
          </div>
        ))}
      </div>

      <p className="text-white/40 text-sm leading-relaxed">
        National revenue is collected by the Kenya Revenue Authority (KRA) and
        allocated by the Commission on Revenue Allocation (CRA). Counties
        receive at least 15% of the most recent audited national revenue as
        their equitable share. The Constituency Development Fund receives 2.5%
        of national revenue for local development projects.
      </p>
    </motion.div>
  );
}

function PublicParticipationCard({
  items,
}: {
  items: DevolutionData["publicParticipation"];
}) {
  return (
    <motion.div
      className={cn(
        "p-6 sm:p-8 mt-8",
        "backdrop-blur-2xl bg-white/[0.03] border border-white/[0.08] rounded-2xl shadow-2xl",
      )}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#2A9D8F]/20 text-[#2A9D8F]">
          <Users className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-white">Public Participation</h3>
      </div>

      <p className="text-white/50 text-sm leading-relaxed mb-6">
        The Constitution requires both national and county governments to
        facilitate public participation in law-making and policy development.
        Here&apos;s how citizens can engage with county budgets and governance:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.title}
            className={cn(
              "p-4 rounded-xl",
              "bg-white/[0.03] border border-white/[0.06]",
              "hover:bg-white/[0.05] transition-all duration-300",
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <Scale className="h-4 w-4 text-[#2A9D8F] shrink-0" />
              <h4 className="text-white font-medium text-sm">{item.title}</h4>
            </div>
            <p className="text-white/40 text-xs leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function DevolutionSkeleton() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-5xl mx-auto animate-pulse">
        <div className="mb-8">
          <div className="h-8 w-72 bg-white/[0.06] rounded mb-3" />
          <div className="h-4 w-full max-w-xl bg-white/[0.04] rounded" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-80 bg-white/[0.03] border border-white/[0.08] rounded-2xl" />
          <div className="h-80 bg-white/[0.03] border border-white/[0.08] rounded-2xl" />
        </div>
      </div>
    </section>
  );
}

export default function DevolutionGuide() {
  const [data, setData] = useState<DevolutionData | null>(null);
  const [loading, setLoading] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    let cancelled = false;

    function loadDevolutionData() {
      const result = resolveDevolutionData();
      if (!cancelled) {
        setData(result);
        setLoading(false);
      }
    }

    const timer = setTimeout(loadDevolutionData, 100);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  if (loading) {
    return <DevolutionSkeleton />;
  }

  if (!data) {
    return (
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto text-center py-20">
          <p className="text-white/40">No devolution data available.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-white mb-2">
            Understanding Devolution
          </h2>
          <p className="text-white/50 max-w-2xl">
            Kenya&apos;s 2010 Constitution established a two-tier system of
            government — national and county — to bring services and
            decision-making closer to the people.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <ResponsibilityColumn
            title="National Government"
            responsibilities={data.nationalResponsibilities}
            icon={Building2}
            accent="#1D3557"
          />
          <ResponsibilityColumn
            title="County Government"
            responsibilities={data.countyResponsibilities}
            icon={Landmark}
            accent="#006400"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <RevenueFlowSection revenueFlow={data.revenueFlow} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          <PublicParticipationCard items={data.publicParticipation} />
        </motion.div>
      </div>
    </section>
  );
}
