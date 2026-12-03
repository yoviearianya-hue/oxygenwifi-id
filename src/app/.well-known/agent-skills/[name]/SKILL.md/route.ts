import { NextResponse } from 'next/server';
import { getSkillByName } from '@/lib/agent-skills';

export const dynamic = 'force-dynamic';

const MD_HEADERS = {
  'Content-Type': 'text/markdown; charset=utf-8',
  'Cache-Control': 'public, max-age=300',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const skill = getSkillByName(name);
  if (!skill) {
    return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
  }
  return new NextResponse(skill.markdown, { status: 200, headers: MD_HEADERS });
}

export async function HEAD(
  _request: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const skill = getSkillByName(name);
  if (!skill) {
    return new NextResponse(null, { status: 404 });
  }
  return new NextResponse(null, { status: 200, headers: MD_HEADERS });
}
