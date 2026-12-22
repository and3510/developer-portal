import { useEffect } from 'react';
import { FieldExtensionComponentProps } from '@backstage/plugin-scaffolder-react';

export const TimerField = ({ onChange, formData }: FieldExtensionComponentProps<number>) => {
  useEffect(() => {
    if (!formData) {
      onChange(Date.now());
    }
  }, [onChange, formData]);

  return null; 
};