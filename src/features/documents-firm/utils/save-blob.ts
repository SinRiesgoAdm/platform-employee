const EXTENSIONS: Record<string, string> = {
    'application/pdf': 'pdf',
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
};

// Descarga un Blob con un <a download>: funciona en Android, iOS y escritorio
// sin que el bloqueador de ventanas emergentes lo frene.
export const saveBlob = (blob: Blob, baseName: string) => {
    const extension = EXTENSIONS[blob.type] ?? 'pdf';
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${baseName}.${extension}`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    // Se libera después: Safari necesita la URL viva mientras inicia la descarga
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
};
