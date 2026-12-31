import Image from 'next/image';
export function Brand() {
  return <header className="brand"><Image src="/assets/lumis-logo.svg" alt="Lumis Dental Laboratory" className="logo" width={720} height={360} priority /></header>;
}
