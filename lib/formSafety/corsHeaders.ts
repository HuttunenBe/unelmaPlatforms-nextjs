import { NextResponse } from 'next/server';

export function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': 'http://localhost:3000', // Change this 
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods':
      'GET, POST, PUT, PATCH, DELETE',
    'Access-Control-Allow-Headers':
      'X-CSRF-Token, X-Requested-With, Accept, Content-Type',
  };
}

export function corsResponse(
  body: unknown = null,
  status = 200
) {
  return NextResponse.json(body, {
    status,
    headers: corsHeaders(),
  });
}
