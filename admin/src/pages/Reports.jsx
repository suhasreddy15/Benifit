import React from 'react';
import { BarChart3, TrendingUp, DollarSign } from 'lucide-react';

const Reports = () => {
    return (
        <div className="p-8 max-w-7xl mx-auto w-full">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
                        <BarChart3 className="text-primary" /> Reports & Revenue
                    </h1>
                    <p className="text-slate-500 mt-2">Financial analytics and platform growth.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="card bg-white border-slate-200">
                    <h3 className="font-bold flex items-center gap-2 mb-6 text-slate-700">
                        <TrendingUp className="text-indigo-500" /> Platform Growth
                    </h3>
                    <div className="h-64 flex items-center justify-center bg-slate-50 border border-dashed border-slate-300 rounded-lg">
                        <span className="text-slate-400 font-medium">Chart Visualization Pending Integration</span>
                    </div>
                </div>

                <div className="card bg-white border-slate-200">
                    <h3 className="font-bold flex items-center gap-2 mb-6 text-slate-700">
                        <DollarSign className="text-emerald-500" /> Escrow Revenue
                    </h3>
                    <div className="h-64 flex items-center justify-center bg-slate-50 border border-dashed border-slate-300 rounded-lg">
                        <span className="text-slate-400 font-medium">Financial Data API Disabled</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reports;
