
import { NextResponse } from 'next/server';
import blogsData from '@/src/app/data/blog.json';

export async function GET() {
  try {
    const sortedBlogs = [...blogsData].sort((a, b) => {
      const dataA = new Date(a.date).getTime();
      const dataB = new Date(b.date).getTime();
      return dataB - dataA;
    });

    return NextResponse.json({
      success: true,
      count: sortedBlogs.length,
      data: sortedBlogs
    });
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch blogs' 
      },
      { status: 500 }
    );
  }
}