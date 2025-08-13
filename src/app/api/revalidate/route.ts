import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { tag } = await request.json();
    
    if (!tag) {
      return NextResponse.json(
        { error: 'Cache tag is required' }, 
        { status: 400 }
      );
    }
    
    // Revalidate the cache tag
    revalidateTag(tag);
    
    return NextResponse.json({ 
      success: true, 
      message: `Cache tag "${tag}" invalidated successfully`,
      timestamp: new Date().toISOString()
    });
  } catch {
    return NextResponse.json(
      { error: 'Failed to revalidate cache' }, 
      { status: 500 }
    );
  }
}