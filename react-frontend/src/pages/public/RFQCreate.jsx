import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronRight, Calendar, ArrowRight, ShieldCheck, ShoppingCart } from 'lucide-react';
import Button from '../../components/common/Button';
import Input, { Select, Textarea } from '../../components/common/Input';

export const RFQCreate = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  
  // Form States
  const [formData, setFormData] = useState({
    title: 'Bulk Sourcing Core i9 Nodes',
    category: 'cpus',
    productName: 'Intel Core i9-14900K Tray Bulk Pack',
    quantity: '100',
    targetPrice: '44000',
    deadline: '2026-06-25',
    fob: 'ddp',
    payment: 'net30',
    shippingAddress: 'Infosys Technologies Warehouse B2, Electronic City, Bengaluru - 560100',
    gstin: '29AAACI9876D1ZS',
    specs: 'LGA1700 sockets compatibility. Must offer original warranty certificate for 3 years. Batch brand new original tray packing.'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission, store target price details for orders page, and redirect!
    localStorage.setItem('lastAcceptedSupplier', 'CompuParts India Pvt. Ltd.');
    localStorage.setItem('lastAcceptedPrice', formData.targetPrice * formData.quantity);
    
    alert('RFQ Created Successfully! Alerting active distributors.');
    navigate('/buyer/rfqs');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 font-sans">
      
      {/* Stepper Header Progress */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-gray-800">Submit Request For Quote (RFQ)</h1>
        <p className="text-xs text-gray-500 mt-1">Acquire competitive bids from top verified distributors.</p>
        
        {/* Stepper dots */}
        <div className="flex items-center justify-between mt-8 relative">
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-gray-200 -z-10"></div>
          
          <div className="flex items-center gap-2 bg-slate-50 px-2">
            <span className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border-2
              ${step >= 1 ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300 text-gray-500'}
            `}>1</span>
            <span className={`text-xs font-bold ${step >= 1 ? 'text-gray-800' : 'text-gray-400'}`}>Basic Info</span>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 px-2">
            <span className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border-2
              ${step >= 2 ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300 text-gray-500'}
            `}>2</span>
            <span className={`text-xs font-bold ${step >= 2 ? 'text-gray-800' : 'text-gray-400'}`}>Specs &amp; Qty</span>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 px-2">
            <span className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border-2
              ${step >= 3 ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300 text-gray-500'}
            `}>3</span>
            <span className={`text-xs font-bold ${step >= 3 ? 'text-gray-800' : 'text-gray-400'}`}>Sourcing Terms</span>
          </div>

          <div className="flex items-center gap-2 bg-slate-50 px-2">
            <span className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs border-2
              ${step >= 4 ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300 text-gray-500'}
            `}>4</span>
            <span className={`text-xs font-bold ${step >= 4 ? 'text-gray-800' : 'text-gray-400'}`}>Review</span>
          </div>
        </div>
      </div>

      {/* Stepper Card Body */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* STEP 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-gray-800 border-b pb-2 mb-4">Step 1: RFQ Basic Information</h3>
              <Input
                label="RFQ Title / Campaign Reference"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
              <Select
                label="Component Sourcing Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                options={[
                  { value: 'cpus', label: 'CPUs / Processors' },
                  { value: 'ram', label: 'RAM / Memory Modules' },
                  { value: 'storage', label: 'SSD / Enterprise Storage' },
                  { value: 'gpus', label: 'Graphics Cards' },
                  { value: 'networking', label: 'Networking switchboards' }
                ]}
              />
            </div>
          )}

          {/* STEP 2: Products & Specs */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-gray-800 border-b pb-2 mb-4">Step 2: Sourcing Product Specs</h3>
              <Input
                label="Required Hardware Sourced Item"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Required Quantity (Units)"
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Target Unit cost (INR ex-GST)"
                  type="number"
                  name="targetPrice"
                  value={formData.targetPrice}
                  onChange={handleChange}
                  required
                />
              </div>
              <Textarea
                label="Detailed Technical Specifications"
                name="specs"
                value={formData.specs}
                onChange={handleChange}
                rows={4}
                required
              />
            </div>
          )}

          {/* STEP 3: Business & Logistics terms */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-gray-800 border-b pb-2 mb-4">Step 3: Logistics &amp; Sourcing Rules</h3>
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Target Delivery Date"
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  required
                />
                <Select
                  label="FOB Delivery Rules"
                  name="fob"
                  value={formData.fob}
                  onChange={handleChange}
                  options={[
                    { value: 'ddp', label: 'Delivered Duty Paid (DDP)' },
                    { value: 'exw', label: 'Ex-Works (EXW)' },
                    { value: 'fca', label: 'Free Carrier (FCA)' }
                  ]}
                />
              </div>
              <Select
                label="Preferred Payment Schedule"
                name="payment"
                value={formData.payment}
                onChange={handleChange}
                options={[
                  { value: 'net15', label: 'Net 15 Days' },
                  { value: 'net30', label: 'Net 30 Days' },
                  { value: 'net45', label: 'Net 45 Days' },
                  { value: 'lc', label: 'Letter of Credit (LC)' }
                ]}
              />
              <Textarea
                label="Warehouse Shipping Address"
                name="shippingAddress"
                value={formData.shippingAddress}
                onChange={handleChange}
                required
              />
              <Input
                label="Purchasing Company GSTIN"
                name="gstin"
                value={formData.gstin}
                onChange={handleChange}
                required
              />
            </div>
          )}

          {/* STEP 4: Review RFQ */}
          {step === 4 && (
            <div className="space-y-6">
              <h3 className="text-base font-bold text-gray-800 border-b pb-2">Step 4: Review Sourcing Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-semibold text-gray-600 bg-gray-50 p-6 rounded border border-gray-100">
                <div>
                  <span className="text-gray-400 block mb-1">RFQ Reference</span>
                  <span className="text-sm font-bold text-gray-800">{formData.title}</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-1">Hardware Sourced</span>
                  <span className="text-sm font-bold text-gray-800">{formData.productName}</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-1">Volume Required</span>
                  <span className="text-sm font-bold text-gray-800">{formData.quantity} Units</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-1">Target Price (Unit)</span>
                  <span className="text-sm font-bold text-primary">{formatCurrency(formData.targetPrice)}</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-1">Delivery Target</span>
                  <span className="text-sm font-bold text-gray-800">{formData.deadline}</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-1">FOB Terms / Payment Option</span>
                  <span className="text-sm font-bold text-gray-800">{formData.fob.toUpperCase()} / {formData.payment.toUpperCase()}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-400 block mb-1">Technical Spec Specifications</span>
                  <span className="text-xs font-medium text-gray-700 leading-relaxed block">{formData.specs}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 p-3 rounded border border-emerald-100">
                <ShieldCheck className="h-5 w-5 text-success" />
                <span>GSTIN verified: {formData.gstin}. Platform rules apply to this request.</span>
              </div>
            </div>
          )}

          {/* Stepper controls */}
          <div className="flex justify-between items-center border-t border-gray-100 pt-4 mt-8">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
              className={step === 1 ? 'invisible' : ''}
            >
              Back Step
            </Button>
            
            {step < 4 ? (
              <Button onClick={handleNext} className="flex items-center gap-1 select-none">
                Continue Next <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" variant="success" className="font-bold">
                Submit Sourcing RFQ
              </Button>
            )}
          </div>

        </form>
      </div>
    </div>
  );
};

export default RFQCreate;
