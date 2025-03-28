import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const startTime = Date.now()

  const largeArray = Array.from({ length: 1000000 }, () => Math.random())
  const sortedArray = largeArray.sort((a, b) => a - b)

  const endTime = Date.now()
  const processingTime = endTime - startTime

  return NextResponse.json({
    message: 'Performance test completed',
    processingTimeMs: processingTime,
    arrayLength: sortedArray.length
  })
}

// test speed api in terminal :
// ab -n 100 -c 10 http://localhost:3000/api/performance