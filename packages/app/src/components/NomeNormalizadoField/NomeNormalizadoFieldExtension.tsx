import { ReactNode, useState } from 'react';
import TextField from '@material-ui/core/TextField';
import { FieldExtensionComponentProps } from '@backstage/plugin-scaffolder-react';
import { filtrarCaracteres, normalizarNome } from './normalizarNome';

/**
 * Campo de texto para nomes técnicos (repositório, serviço...).
 *
 * - Não aceita espaços, acentos nem símbolos: esses caracteres são recusados
 *   na digitação (e ao colar), com um aviso abaixo do campo.
 * - Aceita maiúsculas e `_`, mas guarda no formulário a versão normalizada
 *   (minúsculas, `_` -> `-`) e mostra logo abaixo como o nome será usado.
 */
export const NomeNormalizadoField = ({
  onChange,
  formData,
  required,
  disabled,
  rawErrors,
  schema,
  uiSchema,
  idSchema,
}: FieldExtensionComponentProps<string>) => {
  // Texto como o usuário digitou (já sem caracteres proibidos);
  // o valor do formulário é sempre o normalizado.
  const [digitado, setDigitado] = useState<string>(formData ?? '');
  const [recusouCaractere, setRecusouCaractere] = useState(false);
  const normalizado = normalizarNome(digitado);
  const foiConvertido = digitado !== normalizado;

  const ajudaPadrao =
    (uiSchema?.['ui:helpText'] as string | undefined) ?? schema.description;

  let ajuda: ReactNode = ajudaPadrao;
  if (recusouCaractere) {
    ajuda = 'Espaços, acentos e símbolos não são permitidos.';
  } else if (foiConvertido) {
    ajuda = (
      <>
        Será usado como: <strong>{normalizado}</strong>
      </>
    );
  }

  return (
    <TextField
      id={idSchema?.$id}
      label={schema.title}
      placeholder={uiSchema?.['ui:placeholder'] as string | undefined}
      // Respeita o `ui:autofocus` definido no template, como o campo padrão faz.
      // eslint-disable-next-line jsx-a11y/no-autofocus
      autoFocus={!!uiSchema?.['ui:autofocus']}
      variant="outlined"
      fullWidth
      margin="normal"
      required={required}
      disabled={disabled}
      error={recusouCaractere || !!rawErrors?.length}
      value={digitado}
      onChange={event => {
        const valor = filtrarCaracteres(event.target.value);
        setRecusouCaractere(valor !== event.target.value);
        setDigitado(valor);
        onChange(valor ? normalizarNome(valor) : undefined);
      }}
      helperText={ajuda}
      FormHelperTextProps={{ style: { fontSize: '0.85rem' } }}
    />
  );
};
