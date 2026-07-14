const steps = ["Revenue", "Services", "Profitability", "Review"];

export function QuestionnaireProgress({ currentStep }: { currentStep: number }) {
  return <nav className="questionnaire-progress" aria-label="Questionnaire progress"><ol>{steps.map((label, index) => <li key={label} className={index === currentStep ? "progress-current" : index < currentStep ? "progress-complete" : ""} aria-current={index === currentStep ? "step" : undefined}><span>{String(index + 1).padStart(2, "0")}</span><strong>{label}</strong></li>)}</ol></nav>;
}
