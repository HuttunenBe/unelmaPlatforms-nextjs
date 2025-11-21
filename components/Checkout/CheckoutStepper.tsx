"use client";

interface CheckoutStepperProps {
  step: number;
  onStepChange: (step: number) => void;
}

export default function CheckoutStepper({ step, onStepChange }: CheckoutStepperProps) {
  const steps = [
    { id: 1, label: "Customer Details" },
    { id: 2, label: "Payment Method" },
    { id: 3, label: "Confirmation" },
  ];

  const handleClick = (targetStep: number) => {
    if (targetStep <= step) onStepChange(targetStep);
  };

  return (
    <div className="flex justify-between items-center mb-10">
      {steps.map((s, idx) => {
        const isActive = s.id === step;
        const isCompleted = s.id < step;
        const isFuture = s.id > step;

        return (
          <div
            key={s.id}
            className={`flex flex-col items-center flex-1 ${
              isFuture ? "cursor-default" : "cursor-pointer"
            }`}
            onClick={() => handleClick(s.id)}
          >
            <div
              className={`
                w-8 h-8 rounded-full flex items-center justify-center border-2 mb-2
                transition-all
                ${
                  isCompleted
                    ? "bg-primary border-primary text-white"
                    : isActive
                    ? "border-primary text-primary"
                    : "border-white-shade-30 text-white-shade-30"
                }
              `}
            >
              {isCompleted ? "✓" : s.id}
            </div>

            <span
              className={`
                text-sm font-medium transition-colors
                ${
                  isActive
                    ? "text-primary-shade-70"
                    : isCompleted
                    ? "text-primary"
                    : "text-white-shade-30"
                }
              `}
            >
              {s.label}
            </span>

            {idx < steps.length - 1 && (
              <div
                className={`
                  h-0.5 w-full mt-3.5
                  ${isCompleted ? "bg-primary" : "bg-white-shade-20"}
                `}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

