import { AsciiParticleText } from './AsciiParticleText';

export function AsciiName() {
  return <h1 className="ascii-name" aria-label="Shyaam P">
    <AsciiParticleText text="SHYAAM P" className="ascii-name-art" />
    <span aria-hidden="true">Software Systems student</span>
  </h1>;
}
