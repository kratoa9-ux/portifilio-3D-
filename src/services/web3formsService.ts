import {
  ContactFormValues,
  buildWeb3FormsFields,
} from '../utils/portfolioMath';

export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY = '0bb9b0ec-e52e-4c19-8352-a8f427c738c0';

export interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

export async function submitToWeb3Forms(
  values: ContactFormValues
): Promise<Web3FormsResponse> {
  const fields = buildWeb3FormsFields(values, WEB3FORMS_ACCESS_KEY);
  const formData = new FormData();

  for (const [key, value] of Object.entries(fields)) {
    formData.append(key, value);
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    body: formData,
  });

  let data: Web3FormsResponse;
  try {
    data = (await response.json()) as Web3FormsResponse;
  } catch {
    throw new Error('Unexpected response from Web3Forms.');
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Web3Forms submission failed.');
  }

  return data;
}
