import React, { useState } from 'react';
import { AlertCircle, CheckCircle, DollarSign, TrendingUp, Shield, PiggyBank, GraduationCap, Heart, HelpCircle, ChevronDown, ChevronUp, Settings, Zap } from 'lucide-react';

const SmartMoneyAllocator = () => {
  const [screen, setScreen] = useState('welcome');
  const [mode, setMode] = useState('simple');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [expandedInfo, setExpandedInfo] = useState({});

  const LearnMore = ({ id, title, children }) => {
    const isExpanded = expandedInfo[id];
    return (
      <div className="mt-2 border border-blue-200 rounded-lg overflow-hidden">
        <button
          onClick={() => setExpandedInfo({ ...expandedInfo, [id]: !isExpanded })}
          className="w-full px-4 py-2 bg-blue-50 hover:bg-blue-100 flex items-center justify-between text-left transition-colors"
        >
          <span className="flex items-center gap-2 text-sm font-medium text-blue-900">
            <HelpCircle size={16} />
            {title}
          </span>
          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {isExpanded && (
          <div className="px-4 py-3 bg-blue-50 text-sm text-gray-700 border-t border-blue-200">
            {children}
          </div>
        )}
      </div>
    );
  };

  const questions = [
    {
      id: 'amount',
      title: 'How much money do you want to allocate?',
      type: 'currency',
      icon: DollarSign,
      info: 'Bonus, inheritance, savings, tax refund, or any lump sum.',
      priority: 0,
      mode: 'both',
      learnMore: {
        title: 'What types of money should I use this for?',
        content: 'Use this for any lump sum: year-end bonus, tax refund, inheritance, side hustle income, stock options, accumulated savings, or windfall.'
      }
    },
    {
      id: 'age',
      title: 'Your age',
      type: 'number',
      icon: TrendingUp,
      info: 'Determines contribution limits and catch-up eligibility.',
      priority: 1,
      mode: 'both'
    },
    {
      id: 'maritalStatus',
      title: 'Marital status?',
      type: 'select',
      icon: Heart,
      priority: 2,
      mode: 'both',
      options: [
        { value: 'single', label: 'Single' },
        { value: 'married', label: 'Married' }
      ],
      learnMore: {
        title: 'Why does this matter?',
        content: 'Married couples can use Spousal IRAs and have different income limits for Roth contributions.'
      }
    },
    {
      id: 'emergencyFund',
      title: 'Emergency Fund Status',
      type: 'select',
      icon: Shield,
      info: 'Need 2-3 months of expenses saved.',
      priority: 10,
      mode: 'both',
      options: [
        { value: 'yes', label: 'Have 3+ months saved' },
        { value: 'partial', label: 'Have less than 2 months' },
        { value: 'no', label: 'No emergency fund' }
      ],
      learnMore: {
        title: 'Why is this priority #1?',
        content: 'Without emergency savings, unexpected costs force you to raid retirement accounts or take on high-interest debt.'
      }
    },
    {
      id: 'monthlyExpenses',
      title: 'Monthly expenses?',
      type: 'currency',
      icon: DollarSign,
      info: 'Include all bills, rent, food, insurance, debt payments.',
      showIf: (ans) => ans.emergencyFund !== 'yes',
      priority: 10,
      mode: 'both'
    },
    {
      id: 'currentEmergencyFund',
      title: 'Current emergency savings?',
      type: 'currency',
      icon: PiggyBank,
      showIf: (ans) => ans.emergencyFund === 'partial',
      priority: 10,
      mode: 'both'
    },
    {
      id: 'highInterestDebt',
      title: 'Debt above 7% interest?',
      type: 'select',
      icon: AlertCircle,
      info: 'Credit cards, personal loans, etc.',
      priority: 11,
      mode: 'both',
      options: [
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' }
      ],
      learnMore: {
        title: 'Why pay debt before investing?',
        content: 'At 18% interest, you need 18%+ returns just to break even. Pay debt first for guaranteed "return".'
      }
    },
    {
      id: 'debtAmount',
      title: 'Total high-interest debt?',
      type: 'currency',
      icon: AlertCircle,
      showIf: (ans) => ans.highInterestDebt === 'yes',
      priority: 11,
      mode: 'both'
    },
    {
      id: 'employerMatch',
      title: 'Getting FULL 401(k) match?',
      type: 'select',
      icon: TrendingUp,
      info: 'Free money with 100% return!',
      priority: 20,
      mode: 'both',
      options: [
        { value: 'yes', label: 'Yes, getting full match' },
        { value: 'no', label: 'No, not maxed' },
        { value: 'none', label: 'No match offered' }
      ],
      learnMore: {
        title: 'What is employer match?',
        content: 'If employer matches "100% up to 5%", they add $1 for every $1 you contribute, up to 5% of salary. Always get full match!'
      }
    },
    {
      id: 'matchGap',
      title: 'Amount to reach full match?',
      type: 'currency',
      showIf: (ans) => ans.employerMatch === 'no',
      priority: 20,
      mode: 'both'
    },
    {
      id: 'hasHDHP',
      title: 'Have High-Deductible Health Plan?',
      type: 'select',
      icon: Shield,
      info: 'Qualifies you for HSA - triple tax advantage.',
      priority: 30,
      mode: 'both',
      options: [
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' }
      ],
      learnMore: {
        title: 'What makes HSA special?',
        content: 'ONLY triple tax-advantaged account: tax-deductible in, grows tax-free, withdraws tax-free for medical.'
      }
    },
    {
      id: 'hsaType',
      title: 'HSA coverage type?',
      type: 'select',
      showIf: (ans) => ans.hasHDHP === 'yes',
      priority: 30,
      mode: 'both',
      options: [
        { value: 'single', label: 'Single' },
        { value: 'family', label: 'Family' }
      ]
    },
    {
      id: 'hsaContribution',
      title: '2025 HSA contributions so far?',
      type: 'currency',
      info: 'Max: $4,300 (single) / $8,550 (family) + $1,000 if 55+',
      showIf: (ans) => ans.hasHDHP === 'yes',
      priority: 30,
      mode: 'both'
    },
    {
      id: '401kContribution',
      title: '2025 401(k) contributions so far?',
      type: 'currency',
      info: 'Max: $23,500 or $31,000 if 50+',
      priority: 40,
      mode: 'both'
    },
    {
      id: 'householdIncome',
      title: 'Household income?',
      type: 'currency',
      info: 'For Roth IRA eligibility.',
      priority: 41,
      mode: 'both'
    },
    {
      id: 'iraContribution',
      title: '2025 IRA contributions?',
      type: 'currency',
      info: 'Max: $7,000 or $8,000 if 50+',
      priority: 42,
      mode: 'both'
    },
    {
      id: 'hasKids',
      title: 'Have children?',
      type: 'select',
      icon: GraduationCap,
      priority: 45,
      mode: 'advanced',
      options: [
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' }
      ]
    },
    {
      id: 'has529',
      title: 'Contribute to 529 plans?',
      type: 'select',
      showIf: (ans) => ans.hasKids === 'yes',
      priority: 45,
      mode: 'advanced',
      options: [
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' }
      ],
      learnMore: {
        title: 'What is a 529?',
        content: '529 plans grow tax-free for education. Many states offer tax deductions.'
      }
    },
    {
      id: 'annual529Target',
      title: 'Annual 529 target?',
      type: 'currency',
      showIf: (ans) => ans.has529 === 'yes',
      priority: 45,
      mode: 'advanced'
    },
    {
      id: 'current529',
      title: '2025 529 contributions?',
      type: 'currency',
      showIf: (ans) => ans.has529 === 'yes',
      priority: 45,
      mode: 'advanced'
    },
    {
      id: 'spouseWorking',
      title: 'Does spouse work?',
      type: 'select',
      showIf: (ans) => ans.maritalStatus === 'married',
      priority: 43,
      mode: 'advanced',
      options: [
        { value: 'yes', label: 'Yes' },
        { value: 'no', label: 'No' }
      ],
      learnMore: {
        title: 'What is Spousal IRA?',
        content: 'If spouse doesn\'t work, you can contribute to their IRA based on your income. Doubles family IRA capacity!'
      }
    },
    {
      id: 'spouseIRA',
      title: 'Spouse IRA contribution?',
      type: 'currency',
      showIf: (ans) => ans.spouseWorking === 'no',
      priority: 43,
      mode: 'advanced'
    }
  ];

  const calculateRecommendations = () => {
    const recs = [];
    let remaining = parseFloat(answers.amount) || 0;
    const age = parseInt(answers.age) || 0;

    // Emergency Fund
    if (answers.emergencyFund !== 'yes' && answers.monthlyExpenses) {
      const target = parseFloat(answers.monthlyExpenses) * 3;
      const current = parseFloat(answers.currentEmergencyFund) || 0;
      const gap = Math.max(0, target - current);
      if (gap > 0) {
        const amt = Math.min(remaining, gap);
        recs.push({
          priority: 10,
          category: 'Emergency Fund',
          amount: amt,
          reason: `Build 3 months expenses (${formatCurrency(target)})`,
          why: 'Protects from raiding retirement or taking on debt',
          action: 'Deposit in high-yield savings account',
          icon: Shield,
          color: 'bg-red-50 border-red-300'
        });
        remaining -= amt;
      }
    }

    // High Interest Debt
    if (answers.highInterestDebt === 'yes' && answers.debtAmount && remaining > 0) {
      const amt = Math.min(remaining, parseFloat(answers.debtAmount));
      recs.push({
        priority: 11,
        category: 'High-Interest Debt',
        amount: amt,
        reason: 'Guaranteed return by avoiding interest',
        why: 'Debt at 18% requires 18%+ returns to break even',
        action: 'Pay highest interest rate first',
        icon: AlertCircle,
        color: 'bg-orange-50 border-orange-300'
      });
      remaining -= amt;
    }

    // Employer Match
    if (answers.employerMatch === 'no' && answers.matchGap && remaining > 0) {
      const amt = Math.min(remaining, parseFloat(answers.matchGap));
      recs.push({
        priority: 20,
        category: '401(k) Employer Match',
        amount: amt,
        reason: 'Free money - 100% instant return',
        why: 'Never leave employer match on the table',
        action: 'Increase 401(k) contribution to get full match',
        icon: TrendingUp,
        color: 'bg-green-50 border-green-300'
      });
      remaining -= amt;
    }

    // HSA
    if (answers.hasHDHP === 'yes' && answers.hsaType && remaining > 0) {
      const max = answers.hsaType === 'family' ? 8550 : 4300;
      const catchup = age >= 55 ? 1000 : 0;
      const total = max + catchup;
      const current = parseFloat(answers.hsaContribution) || 0;
      const gap = Math.max(0, total - current);
      if (gap > 0) {
        const amt = Math.min(remaining, gap);
        recs.push({
          priority: 30,
          category: 'HSA',
          amount: amt,
          reason: 'Triple tax advantage',
          why: 'Tax-deductible, grows tax-free, withdraws tax-free for medical',
          action: 'Max HSA and invest it',
          icon: Shield,
          color: 'bg-blue-50 border-blue-300'
        });
        remaining -= amt;
      }
    }

    // 401k Additional
    if (remaining > 0) {
      const max = age >= 50 ? 31000 : 23500;
      const current = parseFloat(answers['401kContribution']) || 0;
      const gap = Math.max(0, max - current);
      if (gap > 0) {
        const amt = Math.min(remaining, gap);
        recs.push({
          priority: 40,
          category: '401(k) Additional',
          amount: amt,
          reason: 'Reduce taxable income now',
          why: 'Saves taxes at marginal rate, grows tax-deferred',
          action: 'Increase 401(k) beyond match',
          icon: TrendingUp,
          color: 'bg-indigo-50 border-indigo-300'
        });
        remaining -= amt;
      }
    }

    // IRA
    if (remaining > 0) {
      const max = age >= 50 ? 8000 : 7000;
      const current = parseFloat(answers.iraContribution) || 0;
      const gap = Math.max(0, max - current);
      if (gap > 0) {
        const amt = Math.min(remaining, gap);
        recs.push({
          priority: 42,
          category: 'IRA',
          amount: amt,
          reason: 'Until April 15, 2026 for 2025',
          why: 'Traditional = tax deduction now, Roth = tax-free later',
          action: 'Contribute to Traditional or Roth IRA',
          icon: PiggyBank,
          color: 'bg-teal-50 border-teal-300'
        });
        remaining -= amt;
      }
    }

    // Spousal IRA
    if (mode === 'advanced' && answers.spouseWorking === 'no' && remaining > 0) {
      const max = age >= 50 ? 8000 : 7000;
      const current = parseFloat(answers.spouseIRA) || 0;
      const gap = Math.max(0, max - current);
      if (gap > 0) {
        const amt = Math.min(remaining, gap);
        recs.push({
          priority: 43,
          category: 'Spousal IRA',
          amount: amt,
          reason: 'Double family IRA capacity',
          why: 'Contribute for non-working spouse',
          action: 'Open Spousal IRA',
          icon: Heart,
          color: 'bg-pink-50 border-pink-300'
        });
        remaining -= amt;
      }
    }

    // 529
    if (mode === 'advanced' && answers.has529 === 'yes' && answers.annual529Target && remaining > 0) {
      const target = parseFloat(answers.annual529Target) || 0;
      const current = parseFloat(answers.current529) || 0;
      const gap = Math.max(0, target - current);
      if (gap > 0) {
        const amt = Math.min(remaining, gap);
        recs.push({
          priority: 45,
          category: '529 College Savings',
          amount: amt,
          reason: 'Tax-free growth for education',
          why: 'Many states offer tax deductions',
          action: 'Contribute to 529 plan',
          icon: GraduationCap,
          color: 'bg-yellow-50 border-yellow-300'
        });
        remaining -= amt;
      }
    }

    // Taxable
    if (remaining > 0) {
      recs.push({
        priority: 70,
        category: 'Taxable Brokerage',
        amount: remaining,
        reason: 'All tax-advantaged accounts maxed!',
        why: 'Invest remaining in low-cost index funds',
        action: 'Open brokerage at Vanguard/Fidelity/Schwab',
        icon: TrendingUp,
        color: 'bg-gray-50 border-gray-300'
      });
    }

    return recs;
  };

  const formatCurrency = (amt) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amt);
  };

  const handleAnswer = (qid, val) => {
    setAnswers({ ...answers, [qid]: val });
  };

  const getVisibleQuestions = () => {
    return questions.filter(q => {
      if (q.mode === 'advanced' && mode !== 'advanced') return false;
      if (q.showIf && !q.showIf(answers)) return false;
      return true;
    });
  };

  const nextStep = () => {
    const visible = getVisibleQuestions();
    if (step < visible.length - 1) {
      setStep(step + 1);
    } else {
      setScreen('results');
    }
  };

  const prevStep = () => {
    if (step > 0) setStep(step - 1);
  };

  const visibleQuestions = getVisibleQuestions();
  const currentQuestion = visibleQuestions[step];
  const progress = ((step + 1) / visibleQuestions.length) * 100;

  // WELCOME SCREEN
  if (screen === 'welcome') {
    return (
      <div className="max-w-3xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
              <TrendingUp size={48} className="text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-3">Smart Money Allocator</h1>
            <p className="text-xl text-gray-600">Based on JP Morgan Guide to Retirement (2025)</p>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-blue-900 mb-3">What This Tool Does 🎯</h2>
            <p className="text-gray-700 mb-4">
              You have money (bonus, inheritance, savings). Where should it go?
            </p>
            <div className="bg-white rounded-lg p-4 mt-4">
              <p className="font-bold text-gray-900 mb-2">You'll Get:</p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                  <span><strong>Priority-ranked list</strong> of where to put money</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                  <span><strong>Specific dollar amounts</strong> for each category</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                  <span><strong>Clear explanations</strong> of WHY each matters</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                  <span><strong>Action steps</strong> to implement your plan</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Choose Your Mode:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <button
                onClick={() => {
                  setMode('simple');
                  setScreen('questions');
                }}
                className="p-6 border-2 border-blue-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="text-blue-600" size={24} />
                  <h4 className="text-xl font-bold">Simple Mode</h4>
                </div>
                <p className="text-gray-600 mb-2">~10 questions, 5 minutes</p>
                <p className="text-sm text-gray-700">Emergency fund, debt, 401(k), HSA, IRA</p>
              </button>

              <button
                onClick={() => {
                  setMode('advanced');
                  setScreen('questions');
                }}
                className="p-6 border-2 border-purple-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-left"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Settings className="text-purple-600" size={24} />
                  <h4 className="text-xl font-bold">Advanced Mode</h4>
                </div>
                <p className="text-gray-600 mb-2">~20 questions, 10 minutes</p>
                <p className="text-sm text-gray-700">+ Spousal IRA, 529, Mega Backdoor Roth, more</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // RESULTS SCREEN
  if (screen === 'results') {
    const recommendations = calculateRecommendations();

    return (
      <div className="max-w-4xl mx-auto p-6 bg-white">
        <div className="mb-6">
          <button
            onClick={() => {
              setScreen('welcome');
              setStep(0);
              setAnswers({});
            }}
            className="text-sm text-blue-600 hover:text-blue-800 mb-4"
          >
            ← Start Over
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Allocation Plan 🎯</h1>
          <p className="text-gray-600">Based on JP Morgan retirement planning principles</p>
        </div>

        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="text-green-600" size={24} />
            <h2 className="text-xl font-bold text-green-900">
              Amount: {formatCurrency(answers.amount)}
            </h2>
          </div>
          <p className="text-green-800">Here's how to allocate it (in priority order):</p>
        </div>

        <div className="space-y-4 mb-8">
          {recommendations.map((rec, idx) => {
            const Icon = rec.icon;
            return (
              <div key={idx} className={`p-5 border-2 rounded-lg ${rec.color}`}>
                <div className="flex items-start gap-3">
                  <Icon size={24} className="flex-shrink-0 mt-1" />
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg">
                        Priority {rec.priority}: {rec.category}
                      </h3>
                      <span className="font-bold text-2xl ml-4">{formatCurrency(rec.amount)}</span>
                    </div>
                    <p className="font-medium mb-2">{rec.reason}</p>
                    <p className="text-sm mb-2">💡 <strong>Why:</strong> {rec.why}</p>
                    <p className="text-sm">✅ <strong>Action:</strong> {rec.action}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg mb-6">
          <h3 className="font-bold text-lg mb-3">📚 Key Principles:</h3>
          <ul className="space-y-2 text-sm">
            <li>🛡️ <strong>Foundation first:</strong> Emergency fund prevents disasters</li>
            <li>💰 <strong>Free money:</strong> Always get employer match</li>
            <li>🏥 <strong>HSA is gold:</strong> Triple tax advantage</li>
            <li>📅 <strong>IRA deadline:</strong> April 15, 2026 for 2025 contributions</li>
          </ul>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => window.print()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Print Plan
          </button>
          <button
            onClick={() => {
              setMode(mode === 'simple' ? 'advanced' : 'simple');
              setScreen('questions');
              setStep(0);
            }}
            className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
          >
            Switch to {mode === 'simple' ? 'Advanced' : 'Simple'}
          </button>
        </div>

        <div className="mt-8 p-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600">
          <p><strong>Disclaimer:</strong> Educational tool based on JP Morgan Guide to Retirement (2025). 
          Not personalized financial advice. Consult a financial advisor.</p>
        </div>
      </div>
    );
  }

  // QUESTIONS SCREEN
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white min-h-screen">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-gray-900">Smart Money Allocator</h1>
          <button
            onClick={() => {
              setMode(mode === 'simple' ? 'advanced' : 'simple');
              setStep(0);
            }}
            className="text-sm px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 flex items-center gap-1"
          >
            <Settings size={14} />
            {mode === 'simple' ? 'Advanced' : 'Simple'}
          </button>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Question {step + 1} of {visibleQuestions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {currentQuestion && (
        <div className="mb-8">
          <div className="flex items-start gap-3 mb-4">
            {currentQuestion.icon && <currentQuestion.icon className="text-blue-600 flex-shrink-0 mt-1" size={28} />}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentQuestion.title}</h2>
              {currentQuestion.info && (
                <p className="text-gray-600 text-sm">{currentQuestion.info}</p>
              )}
            </div>
          </div>

          <div className="mt-6">
            {currentQuestion.type === 'currency' && (
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">$</span>
                <input
                  type="number"
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                  className="w-full pl-8 pr-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  placeholder="0"
                  min="0"
                />
              </div>
            )}

            {currentQuestion.type === 'number' && (
              <input
                type="number"
                value={answers[currentQuestion.id] || ''}
                onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                placeholder="Enter age"
                min="0"
              />
            )}

            {currentQuestion.type === 'select' && (
              <div className="space-y-3">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleAnswer(currentQuestion.id, opt.value)}
                    className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
                      answers[currentQuestion.id] === opt.value
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        answers[currentQuestion.id] === opt.value
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-300'
                      }`}>
                        {answers[currentQuestion.id] === opt.value && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                      <span className="font-medium">{opt.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {currentQuestion.learnMore && (
            <LearnMore id={currentQuestion.id} title={currentQuestion.learnMore.title}>
              {currentQuestion.learnMore.content}
            </LearnMore>
          )}
        </div>
      )}

      <div className="flex gap-4">
        {step > 0 && (
          <button
            onClick={prevStep}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
          >
            Back
          </button>
        )}
        <button
          onClick={nextStep}
          disabled={!answers[currentQuestion?.id]}
          className={`flex-grow px-6 py-3 rounded-lg font-medium transition-colors ${
            answers[currentQuestion?.id]
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {step === visibleQuestions.length - 1 ? 'See My Plan' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default SmartMoneyAllocator;