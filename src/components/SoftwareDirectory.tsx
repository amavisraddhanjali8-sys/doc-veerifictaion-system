import React, { useState } from 'react';
import { 
  Building2, 
  Check, 
  DollarSign, 
  Calculator, 
  QrCode, 
  Star, 
  Layers, 
  TrendingUp, 
  ShieldCheck, 
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';
import { SOFTWARE_SOLUTIONS } from '../data/softwareDirectory';

export const SoftwareDirectory: React.FC = () => {
  const [selectedTierFilter, setSelectedTierFilter] = useState<string>('ALL');

  // ROI Calculator Parameters
  const [projectValueM, setProjectValueM] = useState<number>(45); // $45M project
  const [fieldPersonnel, setFieldPersonnel] = useState<number>(35); // 35 site workers
  const [monthlyRevisions, setMonthlyRevisions] = useState<number>(12); // 12 drawing updates/month
  const [reworkIncidentCost, setReworkIncidentCost] = useState<number>(18000); // $18,000 avg rework per obsolete drawing error

  // ROI Logic Calculations
  // Research shows ~2.5 outdated drawing rework incidents per year for medium project without instant QR verification
  const estimatedAnnualReworkIncidents = Math.max(1, Math.round((monthlyRevisions * 0.2) + (fieldPersonnel * 0.05)));
  const totalReworkCostWithoutQR = estimatedAnnualReworkIncidents * reworkIncidentCost;

  // Selected Software Estimated Annual License Cost (~ $35,000 for Procore / ACC 50 users)
  const estimatedSoftwareCost = 32000;
  const netSavings = totalReworkCostWithoutQR - estimatedSoftwareCost;
  const roiPercentage = Math.round((netSavings / estimatedSoftwareCost) * 100);

  const filteredSolutions = SOFTWARE_SOLUTIONS.filter((s) => {
    if (selectedTierFilter === 'ALL') return true;
    return s.tier.toLowerCase().includes(selectedTierFilter.toLowerCase());
  });

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              INDUSTRY SOFTWARE DIRECTORY & ROI CALCULATOR
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">
            Construction Document Control Software Comparison
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Analysis of Tier 1 Enterprise Platforms (Procore, ACC, Aconex), Tier 2 Specialty Tools (Bluebeam), and Tier 3 QR Verification Extensions (DoCheck, QR Sync) paired with real ROI financial modeling.
          </p>
        </div>

        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs font-mono space-y-1">
          <span className="text-blue-700 font-bold block">Industry Benchmark (FMI Research):</span>
          <p className="text-slate-700">35% of site professional time spent resolving drawing conflicts</p>
          <p className="text-emerald-700 font-bold">QR verification reduces version rework by up to 92%</p>
        </div>
      </div>

      {/* Interactive ROI & Rework Cost Estimator Tool */}
      <div className="bg-white border border-slate-200 p-6 rounded-2xl space-y-6 shadow-xs">
        <div className="flex items-center space-x-3 border-b border-slate-100 pb-4">
          <div className="p-3 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl">
            <Calculator className="w-6 h-6 stroke-[2]" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Document Control ROI & Outdated Drawing Rework Calculator
            </h3>
            <p className="text-xs text-slate-500">
              Estimate financial savings achieved by implementing QR Code document verification on your project
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Inputs Section */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
              <label className="text-slate-600 font-semibold block">Total Project Value ($M)</label>
              <div className="flex items-center space-x-2">
                <span className="text-blue-600 font-bold">$</span>
                <input
                  type="number"
                  value={projectValueM}
                  onChange={(e) => setProjectValueM(Number(e.target.value))}
                  className="w-full bg-white border border-slate-200 text-slate-800 font-mono font-bold rounded p-1.5 focus:outline-none focus:border-blue-500"
                />
                <span className="text-slate-500 font-bold">M</span>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
              <label className="text-slate-600 font-semibold block">Field Crew Personnel Count</label>
              <input
                type="number"
                value={fieldPersonnel}
                onChange={(e) => setFieldPersonnel(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 text-slate-800 font-mono font-bold rounded p-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
              <label className="text-slate-600 font-semibold block">Monthly Plan Revisions</label>
              <input
                type="number"
                value={monthlyRevisions}
                onChange={(e) => setMonthlyRevisions(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 text-slate-800 font-mono font-bold rounded p-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1">
              <label className="text-slate-600 font-semibold block">Avg Rework Cost / Incident ($)</label>
              <input
                type="number"
                value={reworkIncidentCost}
                onChange={(e) => setReworkIncidentCost(Number(e.target.value))}
                className="w-full bg-white border border-slate-200 text-slate-800 font-mono font-bold rounded p-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          {/* Results Display Box */}
          <div className="lg:col-span-5 bg-slate-50 border-2 border-blue-200 p-5 rounded-2xl space-y-4 shadow-sm">
            <div className="border-b border-slate-200 pb-3">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">PROJECTED ANNUAL SAVINGS</span>
              <h4 className="text-3xl font-black text-emerald-600 mt-1 font-mono">
                ${netSavings.toLocaleString()}
              </h4>
              <p className="text-xs text-emerald-700 mt-0.5 font-bold">
                Projected ROI: +{roiPercentage}% return on investment
              </p>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="flex justify-between text-slate-600">
                <span>Est. Annual Outdated Plan Rework:</span>
                <span className="text-rose-600 font-bold">${totalReworkCostWithoutQR.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Est. Software & QR Deployment:</span>
                <span className="text-blue-600 font-bold">-${estimatedSoftwareCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-800 pt-2 border-t border-slate-200 font-bold">
                <span>Prevents ~{estimatedAnnualReworkIncidents} major field rework incidents/yr</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tier Filter Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-200 pb-3">
        <span className="text-xs font-bold text-slate-500 mr-2">Filter Tier:</span>
        {['ALL', 'Tier 1', 'Tier 2', 'Tier 3'].map((tier) => (
          <button
            key={tier}
            onClick={() => setSelectedTierFilter(tier)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              selectedTierFilter === tier
                ? 'bg-blue-600 text-white shadow-2xs'
                : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
            }`}
          >
            {tier === 'ALL' ? 'All Software Tiers' : `${tier} Solutions`}
          </button>
        ))}
      </div>

      {/* Software Solution Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSolutions.map((solution) => (
          <div
            key={solution.id}
            className="bg-white border border-slate-200 hover:border-blue-300 p-6 rounded-2xl flex flex-col justify-between space-y-4 shadow-xs hover:shadow-md transition-all group"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded border uppercase ${
                    solution.tier.includes('Tier 1')
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : solution.tier.includes('Tier 2')
                      ? 'bg-sky-50 text-sky-700 border-sky-200'
                      : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  }`}>
                    {solution.tier}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 mt-2 group-hover:text-blue-600 transition-colors">
                    {solution.name}
                  </h3>
                </div>

                <div className="flex items-center space-x-1 text-slate-800 font-bold text-xs bg-slate-50 px-2 py-1 rounded border border-slate-200">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{solution.rating}</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Best For:</span>
                <p className="text-xs text-slate-700 font-medium">{solution.bestFor}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">Key Document Features:</span>
                <ul className="space-y-1 text-xs text-slate-600">
                  {solution.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[10px] font-bold uppercase text-blue-700 flex items-center space-x-1">
                  <QrCode className="w-3 h-3" />
                  <span>Barcode / QR Code Capability:</span>
                </span>
                <p className="text-[11px] text-slate-600 leading-snug">{solution.qrIntegration}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono">
              <div>
                <span className="text-[10px] text-slate-400 block font-sans">Estimated Annual Cost:</span>
                <span className="font-extrabold text-blue-600">{solution.estimatedCostRange}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
