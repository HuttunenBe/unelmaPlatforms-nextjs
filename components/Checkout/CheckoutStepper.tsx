"use client";

interface CheckoutStepperProps {
  step: number;
  onStepChange: (s: number) => void;
}

export default function CheckoutStepper({ step, onStepChange }: CheckoutStepperProps) {
  const steps = [
    { id: 1, label: "Customer Details" },
    { id: 2, label: "Payment Method" },
    { id: 3, label: "Confirmation" },
  ];

  return (
    <div className="flex justify-between items-center mb-10">
      {steps.map((s, i) => {
        const clickable = s.id <= step;

        return (
          <div
            key={s.id}
            className="flex flex-col items-center flex-1 cursor-pointer"
            onClick={() => clickable && onStepChange(s.id)}
          >
            <div
              className={`
                w-8 h-8 rounded-full flex items-center justify-center
                border-2 mb-2 transition-all
                ${
                  step > s.id
                    ? "bg-primary border-primary text-white"
                    : step === s.id
                      ? "border-primary text-primary"
                      : "border-white-shade-30 text-white-shade-30"
                }
              `}
            >
              {step > s.id ? "✓" : s.id}
            </div>

            <span
              className={`
                text-sm font-medium transition-colors
                ${
                  step === s.id
                    ? "text-primary-shade-70"
                    : step > s.id
                      ? "text-primary"
                      : "text-white-shade-30"
                }
              `}
            >
              {s.label}
            </span>

            {i < steps.length - 1 && (
              <div
                className={`
                  h-0.5 flex-1 mt-3.5
                  ${
                    step > s.id
                      ? "bg-primary"
                      : "bg-white-shade-20"
                  }
                `}
              ></div>
            )}
          </div>
        );
      })}
    </div>
  );
}

