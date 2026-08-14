import React from 'react';
import { View } from 'react-native';
import { Input } from '@/components/ui/Input';
import { Adresse, AdressePayload } from '@/types/adresse';

export const EMPTY_ADRESSE_FORM = {
  prenom: '',
  nom: '',
  ligne1: '',
  ligne2: '',
  ville: '',
  region: '',
  code_postal: '',
  pays: 'France',
  telephone: '',
};

export type AdresseFormValues = typeof EMPTY_ADRESSE_FORM;

export const adresseToForm = (adresse: Adresse): AdresseFormValues => ({
  prenom: adresse.prenom ?? '',
  nom: adresse.nom ?? '',
  ligne1: adresse.ligne1 ?? '',
  ligne2: adresse.ligne2 ?? '',
  ville: adresse.ville ?? '',
  region: adresse.region ?? '',
  code_postal: adresse.code_postal ?? '',
  pays: adresse.pays ?? '',
  telephone: adresse.telephone ?? '',
});

/** Mêmes règles que AccountController::validateAddressPayload. */
export const validateAdresseForm = (values: AdresseFormValues): string | null => {
  if (!values.ligne1.trim() || !values.ville.trim() || !values.code_postal.trim() || !values.pays.trim()) {
    return 'Adresse, ville, code postal et pays sont obligatoires.';
  }
  const telephone = values.telephone.replace(/\s+/g, '');
  if (telephone !== '' && !/^\+?[0-9]{10,15}$/.test(telephone)) {
    return 'Le téléphone doit contenir entre 10 et 15 chiffres, avec un + facultatif.';
  }
  return null;
};

export const toAdressePayload = (values: AdresseFormValues): AdressePayload => ({
  prenom: values.prenom.trim() || undefined,
  nom: values.nom.trim() || undefined,
  ligne1: values.ligne1.trim(),
  ligne2: values.ligne2.trim() || undefined,
  ville: values.ville.trim(),
  region: values.region.trim() || undefined,
  code_postal: values.code_postal.trim(),
  pays: values.pays.trim(),
  telephone: values.telephone.replace(/\s+/g, '') || undefined,
});

export const formatAdresseLignes = (adresse: Adresse): string[] => {
  const identite = [adresse.prenom, adresse.nom].filter(Boolean).join(' ').trim();
  return [
    identite,
    adresse.ligne1,
    adresse.ligne2 ?? '',
    `${adresse.code_postal} ${adresse.ville}`.trim(),
    [adresse.region, adresse.pays].filter(Boolean).join(', '),
  ].filter((ligne) => ligne !== '');
};

interface AdresseFormProps {
  values: AdresseFormValues;
  onChange: (values: AdresseFormValues) => void;
  errors?: Record<string, string>;
}

export const AdresseForm = ({ values, onChange, errors = {} }: AdresseFormProps) => {
  const setField = (key: keyof AdresseFormValues) => (value: string) =>
    onChange({ ...values, [key]: value });

  return (
    <View>
      <Input label="Prénom" value={values.prenom} onChangeText={setField('prenom')} error={errors.prenom} autoCapitalize="words" />
      <Input label="Nom" value={values.nom} onChangeText={setField('nom')} error={errors.nom} autoCapitalize="words" />
      <Input label="Adresse *" value={values.ligne1} onChangeText={setField('ligne1')} error={errors.ligne1} autoCapitalize="sentences" />
      <Input label="Complément" value={values.ligne2} onChangeText={setField('ligne2')} error={errors.ligne2} autoCapitalize="sentences" />
      <Input label="Ville *" value={values.ville} onChangeText={setField('ville')} error={errors.ville} autoCapitalize="words" />
      <Input label="Région" value={values.region} onChangeText={setField('region')} error={errors.region} autoCapitalize="words" />
      <Input label="Code postal *" value={values.code_postal} onChangeText={setField('code_postal')} error={errors.code_postal} keyboardType="number-pad" />
      <Input label="Pays *" value={values.pays} onChangeText={setField('pays')} error={errors.pays} autoCapitalize="words" />
      <Input label="Téléphone" value={values.telephone} onChangeText={setField('telephone')} error={errors.telephone} keyboardType="phone-pad" />
    </View>
  );
};
