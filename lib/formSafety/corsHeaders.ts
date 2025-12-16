import { NextResponse } from 'next/server';

export function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*', 
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers':
      'X-CSRF-Token, X-Requested-With, Accept, Content-Type',
  };
}

export function corsResponse(body: unknown = null, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: corsHeaders(),
  });
}
