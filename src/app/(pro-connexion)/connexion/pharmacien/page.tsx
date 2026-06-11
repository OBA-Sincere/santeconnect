import { ConnexionPro } from '@/components/layouts/ConnexionPro';

export default function ConnexionPharmacien() {
  return (
    <ConnexionPro cfg={{
      roleLabel:        'Pharmacien',
      rolePillCls:      'pill-or',
      roleIcon:         'package',
      emailPlaceholder: 'a.loemba@hrd-talangai.cg',
      redirectTo:       '/pharmacien/stocks',
    }} />
  );
}
