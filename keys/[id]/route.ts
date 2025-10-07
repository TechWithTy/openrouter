import { corsHeaders, proxyTo } from "../../_utils";

export async function OPTIONS(req: Request): Promise<Response> {
	const headers = corsHeaders(req.headers.get("origin") || undefined);
	return new Response(null, { status: 204, headers });
}

export async function GET(
	req: Request,
	{ params }: { params: Promise<{ id: string }> },
): Promise<Response> {
	const { id } = await params;
	return proxyTo(req, `/keys/${id}`);
}

export async function DELETE(
	req: Request,
	{ params }: { params: Promise<{ id: string }> },
): Promise<Response> {
	const { id } = await params;
	return proxyTo(req, `/keys/${id}`);
}

export async function PATCH(
	req: Request,
	{ params }: { params: Promise<{ id: string }> },
): Promise<Response> {
	const { id } = await params;
	return proxyTo(req, `/keys/${id}`);
}
