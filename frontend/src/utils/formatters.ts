export function formatDate(dateString: string): string {
  return new Date(dateString + 'T00:00:00').toLocaleDateString('pt-BR');
}

export function formatDateTime(dateTimeString: string): string {
  return new Date(dateTimeString).toLocaleString('pt-BR');
}
