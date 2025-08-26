export async function UploadFile(_: { file: File }): Promise<{ file_url: string }> {
  // Mock upload: return placeholder URL
  return { file_url: 'https://placehold.co/256x256' }
}

export async function InvokeLLM(_: { prompt: string }): Promise<string> {
  // Mock LLM: return canned response
  return 'Эта функция подключена в виде заглушки. Интеграция с LLM будет добавлена позже.'
}


