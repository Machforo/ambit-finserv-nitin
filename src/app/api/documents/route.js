export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const url = searchParams.get('url');
        const filename = searchParams.get('filename') || 'document.pdf';

        if (!url) {
            return new Response('Missing URL parameter', { status: 400 });
        }

        // Fetch the PDF from S3
        const response = await fetch(url);

        if (!response.ok) {
            return new Response('Failed to fetch document', { status: response.status });
        }

        const blob = await response.blob();

        // Return the PDF with proper headers
        return new Response(blob, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `inline; filename="${filename}"`,
                'Cache-Control': 'public, max-age=31536000, immutable',
            },
        });
    } catch (error) {
        console.error('Error proxying PDF:', error);
        return new Response('Internal Server Error', { status: 500 });
    }
}
