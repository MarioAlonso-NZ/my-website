import React, { useState } from 'react';

type DatasetSize = 'small' | 'large';
type DataSimilarity = 'similar' | 'different';
type CaseId = 'case1' | 'case2' | 'case3' | 'case4';
type LayerStatus = 'frozen' | 'trainable-pretrained' | 'trainable-random' | 'sliced';

interface LayerSpec {
  id: string;
  name: string;
  role: string;
  kind: 'conv' | 'fc';
}

const DEMO_LAYERS: LayerSpec[] = [
  { id: 'conv1', name: 'Conv 1', role: 'Edges', kind: 'conv' },
  { id: 'conv2', name: 'Conv 2', role: 'Shapes', kind: 'conv' },
  { id: 'conv3', name: 'Conv 3', role: 'High-Level Features', kind: 'conv' },
  { id: 'fc1', name: 'FC 1', role: 'Dense Features', kind: 'fc' },
  { id: 'fc2', name: 'FC 2', role: 'Dense Features', kind: 'fc' },
  { id: 'fc3', name: 'New Output FC', role: 'New Classes', kind: 'fc' },
];

interface CaseConfig {
  id: CaseId;
  title: string;
  size: DatasetSize;
  similarity: DataSimilarity;
  example: string;
  overfitRisk: 'High' | 'Low';
  steps: string[];
  why: string;
}

const CASES: Record<CaseId, CaseConfig> = {
  case1: {
    id: 'case1',
    title: 'Case 1: Small Data Set, Similar Data',
    size: 'small',
    similarity: 'similar',
    example: '~2,000 wolf images (pre-trained on dogs)',
    overfitRisk: 'High',
    steps: [
      'Slice off the last fully connected layer of the pre-trained network.',
      'Add a new fully connected layer matching the number of classes in your new dataset.',
      'Randomize the new layer’s weights and freeze all pre-trained weights.',
      'Train only the new fully connected layer.',
    ],
    why: 'Freezing the pre-trained weights prevents overfitting on the small dataset, while keeping the deeper layers preserves the shared high-level features.',
  },
  case2: {
    id: 'case2',
    title: 'Case 2: Small Data Set, Different Data',
    size: 'small',
    similarity: 'different',
    example: '~2,000 flower images (pre-trained on dogs)',
    overfitRisk: 'High',
    steps: [
      'Slice off most of the pre-trained layers, keeping only the early layers near the beginning.',
      'Attach a new fully connected layer matching your new number of classes.',
      'Randomize the new layer’s weights and freeze the remaining pre-trained layers.',
      'Train only the new fully connected layer.',
    ],
    why: 'Because the dataset is small, freezing prevents overfitting. Because the domains are different, only generic lower-level features (edges/shapes) transfer.',
  },
  case3: {
    id: 'case3',
    title: 'Case 3: Large Data Set, Similar Data',
    size: 'large',
    similarity: 'similar',
    example: '~1,000,000 wolf images (pre-trained on dogs)',
    overfitRisk: 'Low',
    steps: [
      'Remove the last fully connected layer and replace it with one matching your new classes.',
      'Randomly initialize the weights in the new fully connected layer.',
      'Initialize the rest of the network using the pre-trained weights.',
      'Re-train the entire neural network.',
    ],
    why: 'With a large dataset, overfitting is much less of a concern—so you can safely fine-tune all weights while benefiting from the shared high-level features.',
  },
  case4: {
    id: 'case4',
    title: 'Case 4: Large Data Set, Different Data',
    size: 'large',
    similarity: 'different',
    example: '~1,000,000 flower images (pre-trained on dogs)',
    overfitRisk: 'Low',
    steps: [
      'Remove the last fully connected layer and replace it with one matching your new classes.',
      'Either initialize with pre-trained weights (same as Case 3) to speed up training, OR randomly initialize all weights.',
      'Re-train the entire neural network on your large dataset.',
    ],
    why: 'Even when datasets differ, starting from pre-trained weights often converges faster. If it does not perform well, train the full architecture from scratch with random weights.',
  },
};

const getCaseId = (size: DatasetSize, similarity: DataSimilarity): CaseId => {
  if (size === 'small' && similarity === 'similar') return 'case1';
  if (size === 'small' && similarity === 'different') return 'case2';
  if (size === 'large' && similarity === 'similar') return 'case3';
  return 'case4';
};

const getLayerStatuses = (
  caseId: CaseId,
  case4FromScratch: boolean
): Record<string, LayerStatus> => {
  switch (caseId) {
    case 'case1':
      return {
        conv1: 'frozen',
        conv2: 'frozen',
        conv3: 'frozen',
        fc1: 'frozen',
        fc2: 'frozen',
        fc3: 'trainable-random',
      };
    case 'case2':
      return {
        conv1: 'frozen',
        conv2: 'frozen',
        conv3: 'sliced',
        fc1: 'sliced',
        fc2: 'sliced',
        fc3: 'trainable-random',
      };
    case 'case3':
      return {
        conv1: 'trainable-pretrained',
        conv2: 'trainable-pretrained',
        conv3: 'trainable-pretrained',
        fc1: 'trainable-pretrained',
        fc2: 'trainable-pretrained',
        fc3: 'trainable-random',
      };
    case 'case4': {
      const baseStatus: LayerStatus = case4FromScratch
        ? 'trainable-random'
        : 'trainable-pretrained';
      return {
        conv1: baseStatus,
        conv2: baseStatus,
        conv3: baseStatus,
        fc1: baseStatus,
        fc2: baseStatus,
        fc3: 'trainable-random',
      };
    }
  }
};

const STATUS_STYLE: Record<
  LayerStatus,
  { badge: string; card: string; label: string }
> = {
  frozen: {
    badge: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    card: 'bg-slate-800/90 border-sky-500/50 text-slate-100',
    label: 'Frozen',
  },
  'trainable-pretrained': {
    badge: 'bg-indigo-500/25 text-indigo-300 border-indigo-400/50',
    card: 'bg-slate-800/90 border-indigo-400/60 text-slate-100',
    label: 'Fine-Tune',
  },
  'trainable-random': {
    badge: 'bg-emerald-500/25 text-emerald-300 border-emerald-400/50',
    card: 'bg-emerald-950/60 border-emerald-400/60 text-emerald-50',
    label: 'Random + Train',
  },
  sliced: {
    badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    card: 'bg-slate-900/50 border-dashed border-slate-700 text-slate-500 opacity-55',
    label: 'Sliced Off',
  },
};

export const TransferLearning: React.FC = () => {
  const [size, setSize] = useState<DatasetSize>('small');
  const [similarity, setSimilarity] = useState<DataSimilarity>('similar');
  const [case4FromScratch, setCase4FromScratch] = useState<boolean>(false);

  const activeCaseId = getCaseId(size, similarity);
  const activeCase = CASES[activeCaseId];
  const layerStatuses = getLayerStatuses(activeCaseId, case4FromScratch);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Transfer Learning: The Four Cases
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Adapt a pre-trained CNN based on your new dataset&apos;s{' '}
            <strong>size</strong> and <strong>similarity</strong> to the original training data.
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-bold self-start sm:self-auto ${
            activeCase.overfitRisk === 'High'
              ? 'bg-amber-100 text-amber-800'
              : 'bg-emerald-100 text-emerald-800'
          }`}
        >
          Overfitting Risk: {activeCase.overfitRisk}
        </span>
      </div>

      {/* Interactive 2x2 Decision Matrix */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-500">
            Select Your Scenario (2×2 Matrix)
          </span>
          <span className="text-slate-500">
            Example: <strong className="text-slate-700">{activeCase.example}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(
            [
              { id: 'case1', size: 'small', sim: 'similar', short: 'Case 1: Small + Similar', sub: 'Freeze pre-trained, train new FC' },
              { id: 'case2', size: 'small', sim: 'different', short: 'Case 2: Small + Different', sub: 'Keep early layers frozen, train new FC' },
              { id: 'case3', size: 'large', sim: 'similar', short: 'Case 3: Large + Similar', sub: 'Re-train full network from pre-trained' },
              { id: 'case4', size: 'large', sim: 'different', short: 'Case 4: Large + Different', sub: 'Re-train full network (pre-trained or scratch)' },
            ] as const
          ).map((item) => {
            const isSelected = activeCaseId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setSize(item.size);
                  setSimilarity(item.sim);
                }}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40'
                }`}
              >
                <div className="text-xs font-bold">{item.short}</div>
                <div
                  className={`text-[11px] mt-0.5 ${
                    isSelected ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {item.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Demonstration Network Architecture Pipeline */}
      <div className="p-5 rounded-xl bg-slate-900 text-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Demonstration Pre-Trained CNN (3 Conv + 3 FC)
            </div>
            <div className="text-sm font-bold text-white mt-0.5">
              {activeCase.title}
            </div>
          </div>

          {activeCaseId === 'case4' && (
            <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
              <button
                onClick={() => setCase4FromScratch(false)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                  !case4FromScratch
                    ? 'bg-indigo-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Pre-trained Start
              </button>
              <button
                onClick={() => setCase4FromScratch(true)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                  case4FromScratch
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                From Scratch
              </button>
            </div>
          )}
        </div>

        {/* Layer Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          {DEMO_LAYERS.map((layer) => {
            const status = layerStatuses[layer.id];
            const style = STATUS_STYLE[status];
            return (
              <div
                key={layer.id}
                className={`p-3 rounded-lg border flex flex-col justify-between gap-2 transition-all ${style.card}`}
              >
                <div>
                  <div className="text-[10px] font-mono uppercase opacity-70">
                    {layer.kind === 'conv' ? 'Conv Layer' : 'Fully Conn.'}
                  </div>
                  <div className="text-xs font-bold mt-0.5">{layer.name}</div>
                  <div className="text-[10px] opacity-75 mt-0.5">{layer.role}</div>
                </div>
                <span
                  className={`inline-block text-center px-1.5 py-0.5 rounded border text-[10px] font-bold ${style.badge}`}
                >
                  {style.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Compact Legend */}
        <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-sky-400 inline-block" />
            Frozen (weights held constant)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-indigo-400 inline-block" />
            Fine-Tune (pre-trained → updated)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block" />
            Random Init + Train
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-rose-400/70 inline-block" />
            Sliced Off
          </span>
        </div>
      </div>

      {/* Step-by-Step Procedure & Rationale */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-7 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            How to Adapt the Network
          </div>
          <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-700">
            {activeCase.steps.map((step, idx) => (
              <li key={idx} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="md:col-span-5 p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Why This Strategy Works
          </div>
          <p className="text-xs sm:text-sm text-indigo-950 leading-relaxed">
            {activeCase.why}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TransferLearning;