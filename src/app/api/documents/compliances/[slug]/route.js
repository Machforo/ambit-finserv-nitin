export async function GET(request, { params }) {
    try {
        const { slug } = params;

        // Fetch the compliance from backend API using the slug
        const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";
        const backendResponse = await fetch(`${apiBaseUrl}/api/v1/compliances/get-by-slug/${slug}`);

        if (!backendResponse.ok) {
            return new Response('Document not found', { status: 404 });
        }

        const complianceData = await backendResponse.json();
        const s3Url = complianceData?.data?.upload_document;

        if (!s3Url) {
            return new Response('Document URL not found', { status: 404 });
        }

        // Fetch the PDF from S3
        const response = await fetch(s3Url);

        if (!response.ok) {
            return new Response('Failed to fetch document', { status: response.status });
        }

        const blob = await response.blob();

        // Return the PDF with proper headers
        return new Response(blob, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `inline; filename="${slug}"`,
                'Cache-Control': 'public, max-age=31536000, immutable',
            },
        });
    } catch (error) {
        console.error('Error proxying PDF:', error);
        return new Response('Internal Server Error', { status: 500 });
    }
}
