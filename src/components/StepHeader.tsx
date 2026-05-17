type Props = {
  label?: string;
  headline: string;
};

export default function StepHeader({ label, headline }: Props) {
  return (
    <div className="step-header-wrap">
      <div className="step-inner">
        {label && <div className="step-label">{label}</div>}
        <h2 className="step-headline">{headline}</h2>
        <div className="step-divider" />
      </div>
    </div>
  );
}
