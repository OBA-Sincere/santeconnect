import { ConnexionPro } from '@/components/layouts/ConnexionPro';

export default function ConnexionMedecin() {
  return (
    <ConnexionPro cfg={{
      roleLabel:        'Médecin / Spécialiste',
      rolePillCls:      'pill-green',
      roleIcon:         'pulse',
      emailPlaceholder: 'dr.mabiala@hrd-talangai.cg',
      redirectTo:       '/medecin/agenda',
    }} />
  );
}
